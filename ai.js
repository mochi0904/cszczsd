// Tactical AI Controller for ally and enemy agents
import { WEAPONS, ECONOMY, GAME_CONFIG } from './data.js';
import { findNavPath, raycastMap, moveActor, PLANT_ZONES, getPlantZoneAt } from './map.js';

export const BOT_NAMES_ALLY = ['JETT-AI', 'SOVA-AI', 'OMEN-AI', 'SAGE-AI'];
export const BOT_NAMES_ENEMY = ['PHOENIX', 'REYNA', 'VIPER', 'CYPHER', 'KILLJOY'];

export const DIFFICULTY_PRESETS = {
  easy:   { reaction: 0.45, aimError: 0.085, burstLen: 0.35, label: '쉬움 (EASY)' },
  normal: { reaction: 0.27, aimError: 0.048, burstLen: 0.45, label: '보통 (NORMAL)' },
  hard:   { reaction: 0.16, aimError: 0.025, burstLen: 0.55, label: '어려움 (HARD)' },
};

export function botBuyEquipment(bot) {
  // Bots buy armor and best affordable weapon
  if (bot.credits >= 2900 + ECONOMY.HEAVY_SHIELD_COST) {
    bot.weaponPrimary = Math.random() < 0.5 ? 'vandal' : 'phantom';
    bot.credits -= WEAPONS[bot.weaponPrimary].cost;
    bot.armor = 50;
    bot.maxArmor = 50;
    bot.credits -= ECONOMY.HEAVY_SHIELD_COST;
  } else if (bot.credits >= 2900) {
    bot.weaponPrimary = Math.random() < 0.5 ? 'vandal' : 'phantom';
    bot.credits -= WEAPONS[bot.weaponPrimary].cost;
    if (bot.credits >= ECONOMY.LIGHT_SHIELD_COST) {
      bot.armor = 25;
      bot.maxArmor = 25;
      bot.credits -= ECONOMY.LIGHT_SHIELD_COST;
    }
  } else if (bot.credits >= 1600 + ECONOMY.LIGHT_SHIELD_COST) {
    bot.weaponPrimary = 'spectre';
    bot.credits -= WEAPONS.spectre.cost;
    bot.armor = 25;
    bot.maxArmor = 25;
    bot.credits -= ECONOMY.LIGHT_SHIELD_COST;
  } else if (bot.credits >= 800) {
    bot.weaponSidearm = 'sheriff';
    bot.credits -= WEAPONS.sheriff.cost;
  }

  // Equip primary if owned, else sidearm
  bot.weaponId = bot.weaponPrimary || bot.weaponSidearm;
  const w = WEAPONS[bot.weaponId];
  bot.ammo = w.magSize;
  bot.reserve = w.reserveSize;
}

export function assignBotPlan(bot, roundTargetSite) {
  bot.path = [];
  bot.pathTimer = 0;
  bot.reactionTimer = 0;
  bot.burstTimer = 0;
  bot.strafeDir = Math.random() < 0.5 ? 1 : -1;
  bot.strafeTimer = 1 + Math.random() * 1.5;

  if (bot.team === 'attack') {
    bot.assignedSite = roundTargetSite; // 'A' or 'B'
    bot.role = Math.random() < 0.25 ? 'mid_lurk' : 'site_exec';
  } else {
    // Defenders distribute across A, Mid, B
    const idx = bot.slotIndex % 4;
    if (idx === 0 || idx === 3) bot.assignedSite = 'A';
    else if (idx === 1) bot.assignedSite = 'B';
    else bot.assignedSite = 'MID';
  }
}

function getTargetPosForBot(bot, gameState) {
  const { spike } = gameState;

  if (bot.team === 'attack') {
    // If spike is dropped and nobody carries it, go pick it up
    if (spike.state === 'dropped' && !bot.hasSpike) {
      return { x: spike.x, z: spike.z };
    }
    if (spike.state === 'planted') {
      // Guard planted spike from a slight offset
      const angle = (bot.slotIndex * 1.7);
      return {
        x: spike.x + Math.cos(angle) * 3.5,
        z: spike.z + Math.sin(angle) * 3.5,
      };
    }
    const pz = PLANT_ZONES.find((p) => p.id === (bot.assignedSite || 'A')) || PLANT_ZONES[0];
    if (bot.hasSpike) {
      return { x: pz.cx, z: pz.cz };
    }
    if (bot.role === 'mid_lurk') {
      return { x: bot.assignedSite === 'A' ? -11 : 11, z: -4 };
    }
    return { x: pz.cx + (bot.slotIndex - 1.5) * 1.6, z: pz.cz + 1.8 };
  } else {
    // Defender
    if (spike.state === 'planted') {
      return { x: spike.x, z: spike.z };
    }
    if (bot.assignedSite === 'A') {
      return { x: -21.5 + (bot.slotIndex % 2) * 3.5, z: -12.5 };
    }
    if (bot.assignedSite === 'B') {
      return { x: 21.5 - (bot.slotIndex % 2) * 3.5, z: -12.5 };
    }
    return { x: 0.5, z: -12.0 };
  }
}

export function updateBotAI(bot, dt, gameState, fireCallback) {
  if (!bot.alive) return;

  const diff = DIFFICULTY_PRESETS[gameState.difficulty] || DIFFICULTY_PRESETS.normal;
  const eyeY = bot.y + GAME_CONFIG.EYE_OFFSET;

  // Reloading
  if (bot.reloadTimer > 0) {
    bot.reloadTimer -= dt;
    if (bot.reloadTimer <= 0) {
      const w = WEAPONS[bot.weaponId];
      const need = w.magSize - bot.ammo;
      const take = Math.min(need, bot.reserve);
      bot.ammo += take;
      bot.reserve -= take;
    }
  }

  if (bot.fireCooldown > 0) bot.fireCooldown -= dt;
  if (bot.flashedTimer > 0) bot.flashedTimer = Math.max(0, bot.flashedTimer - dt);
  if (bot.revealedTimer > 0) bot.revealedTimer = Math.max(0, bot.revealedTimer - dt);
  if (bot.concussTimer > 0) bot.concussTimer = Math.max(0, bot.concussTimer - dt);

  if (bot.suspendedTimer > 0) {
    bot.suspendedTimer = Math.max(0, bot.suspendedTimer - dt);
    bot.y += (1.95 - bot.y) * Math.min(1, 6 * dt);
    bot.vy = 0;
    bot.speed = 0;
    return;
  }

  // During BUY phase, bots hold near spawn / barrier
  if (gameState.phase === 'BUY') {
    bot.speed = 0;
    return;
  }

  // Find closest visible enemy
  let targetEnemy = null;
  let targetDist = Infinity;

  if (bot.flashedTimer <= 0.1) {
    for (const other of gameState.actors) {
      if (!other.alive || other.team === bot.team) continue;
      const ox = other.x;
      const oy = other.y + 1.25;
      const oz = other.z;
      const dx = ox - bot.x;
      const dy = oy - eyeY;
      const dz = oz - bot.z;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > 60 || dist >= targetDist) continue;

      const hit = raycastMap(
        bot.x, eyeY, bot.z,
        dx / dist, dy / dist, dz / dist,
        dist,
        { smokes: gameState.smokes, opaqueWalls: gameState.walls }
      );
      if (!hit || hit.dist >= dist - 0.35) {
        targetDist = dist;
        targetEnemy = other;
      }
    }
  }

  // Spike Plant / Defuse Actions
  const { spike } = gameState;
  if (bot.team === 'attack' && bot.hasSpike && spike.state === 'carried' && !targetEnemy) {
    const zone = getPlantZoneAt(bot.x, bot.z);
    if (zone) {
      bot.isPlanting = true;
      bot.speed = 0;
      spike.plantProgress += dt;
      if (spike.plantProgress >= GAME_CONFIG.SPIKE_PLANT_TIME) {
        gameState.completeSpikePlant(bot);
      }
      return;
    }
  }
  bot.isPlanting = false;

  if (bot.team === 'defend' && spike.state === 'planted' && !targetEnemy) {
    const dSpike = Math.hypot(bot.x - spike.x, bot.z - spike.z);
    if (dSpike < 2.2) {
      bot.isDefusing = true;
      bot.speed = 0;
      spike.defuseProgress += dt;
      if (spike.defuseProgress >= GAME_CONFIG.SPIKE_DEFUSE_TIME * 0.5 && !spike.halfDefused) {
        spike.halfDefused = true;
      }
      if (spike.defuseProgress >= GAME_CONFIG.SPIKE_DEFUSE_TIME) {
        gameState.completeSpikeDefuse(bot);
      }
      return;
    }
  }
  bot.isDefusing = false;

  // Combat vs Navigation
  let moveX = 0;
  let moveZ = 0;
  let desiredYaw = bot.yaw;
  let desiredPitch = 0;

  if (targetEnemy) {
    // Face target
    const dx = targetEnemy.x - bot.x;
    const dz = targetEnemy.z - bot.z;
    const targetHeadY = targetEnemy.y + (targetEnemy.crouching ? 0.98 : 1.44);
    const dy = targetHeadY - eyeY;
    const horiz = Math.hypot(dx, dz);

    desiredYaw = Math.atan2(-dx, -dz);
    desiredPitch = Math.atan2(dy, horiz);

    // Smooth turn
    const turnSpeed = 9.0 * dt;
    let diffYaw = desiredYaw - bot.yaw;
    while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
    while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
    bot.yaw += Math.max(-turnSpeed, Math.min(turnSpeed, diffYaw));
    bot.pitch += (desiredPitch - bot.pitch) * Math.min(1, 10 * dt);

    // Reaction & burst-stop pattern (counter-strafe like Valorant!)
    bot.reactionTimer += dt;
    bot.burstTimer += dt;

    if (bot.reactionTimer >= diff.reaction) {
      const cycle = bot.burstTimer % (diff.burstLen + 0.35);
      const isBursting = cycle < diff.burstLen;

      if (isBursting) {
        // Stop moving to shoot accurately
        moveX = 0;
        moveZ = 0;
        if (bot.fireCooldown <= 0 && bot.reloadTimer <= 0) {
          if (bot.ammo <= 0) {
            bot.reloadTimer = WEAPONS[bot.weaponId].reloadTime;
          } else {
            const concussMult = bot.concussTimer > 0 ? 2.4 : 1.0;
            fireCallback(bot, diff.aimError * concussMult);
          }
        }
      } else {
        // Strafe while resetting recoil
        bot.strafeTimer -= dt;
        if (bot.strafeTimer <= 0) {
          bot.strafeDir *= -1;
          bot.strafeTimer = 0.6 + Math.random() * 0.8;
        }
        const rx = Math.cos(bot.yaw) * bot.strafeDir;
        const rz = -Math.sin(bot.yaw) * bot.strafeDir;
        moveX = rx;
        moveZ = rz;
      }
    }
  } else {
    bot.reactionTimer = 0;
    bot.burstTimer = 0;

    // Follow nav path toward objective
    bot.pathTimer -= dt;
    const goal = getTargetPosForBot(bot, gameState);
    const distToGoal = Math.hypot(goal.x - bot.x, goal.z - bot.z);

    if (bot.pathTimer <= 0 || bot.path.length === 0) {
      bot.pathTimer = 1.1 + Math.random() * 0.4;
      bot.path = findNavPath(bot.x, bot.z, goal.x, goal.z);
    }

    if (distToGoal > 1.2 && bot.path.length > 0) {
      const wp = bot.path[0];
      const wx = wp.x - bot.x;
      const wz = wp.z - bot.z;
      const wd = Math.hypot(wx, wz);
      if (wd < 1.3 && bot.path.length > 1) {
        bot.path.shift();
      } else if (wd > 0.1) {
        moveX = wx / wd;
        moveZ = wz / wd;
        desiredYaw = Math.atan2(-moveX, -moveZ);
        let diffYaw = desiredYaw - bot.yaw;
        while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
        while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
        bot.yaw += Math.max(-7 * dt, Math.min(7 * dt, diffYaw));
        bot.pitch *= Math.max(0, 1 - 6 * dt);
      }
    } else if (bot.team === 'defend') {
      // Hold angle facing toward attacker side (+Z)
      const holdYaw = Math.PI;
      let diffYaw = holdYaw - bot.yaw;
      while (diffYaw > Math.PI) diffYaw -= Math.PI * 2;
      while (diffYaw < -Math.PI) diffYaw += Math.PI * 2;
      bot.yaw += diffYaw * Math.min(1, 3 * dt);
    }

    // Reload when idle and low on ammo
    if (bot.reloadTimer <= 0 && bot.ammo < WEAPONS[bot.weaponId].magSize * 0.4 && bot.reserve > 0) {
      bot.reloadTimer = WEAPONS[bot.weaponId].reloadTime;
    }
  }

  // Apply movement
  const moveMult = WEAPONS[bot.weaponId].moveMult * 0.85 * (bot.concussTimer > 0 ? 0.5 : 1.0);
  const spd = GAME_CONFIG.BASE_MOVE_SPEED * moveMult;
  bot.vx = moveX * spd;
  bot.vz = moveZ * spd;
  bot.vy -= GAME_CONFIG.GRAVITY * dt;

  const pos = { x: bot.x, y: bot.y, z: bot.z };
  const vel = { x: bot.vx, y: bot.vy, z: bot.vz };
  moveActor(pos, vel, GAME_CONFIG.PLAYER_RADIUS, GAME_CONFIG.PLAYER_HEIGHT, dt, false);
  bot.x = pos.x;
  bot.y = pos.y;
  bot.z = pos.z;
  bot.vy = vel.y;
  bot.speed = Math.hypot(bot.vx, bot.vz);
}
