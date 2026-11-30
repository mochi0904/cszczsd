// Core Game Engine: FPS controller, Valorant equip motion, Prime finisher, Z-ping, 4 agents' skills, Ascent loop
import { GAME_CONFIG, ECONOMY, WEAPONS, AGENTS } from './data.js';
import { MAP_BOXES, MAP_BOUNDS, PLANT_ZONES, SPAWN_POINTS, raycastMap, moveActor, getPlantZoneAt } from './map.js';
import { GameRenderer } from './renderer.js';
import { sound } from './audio.js';
import { BOT_NAMES_ALLY, BOT_NAMES_ENEMY, botBuyEquipment, assignBotPlan, updateBotAI } from './ai.js';

function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

export class ValorantGame {
  constructor(ui) {
    this.ui = ui;
    this.canvas = document.getElementById('game-canvas');
    this.minimapCanvas = document.getElementById('minimap-canvas');
    this.minimapCtx = this.minimapCanvas.getContext('2d');
    this.renderer = new GameRenderer(this.canvas);

    this.selectedAgent = 'jett';
    this.difficulty = 'normal';
    this.playerSideStart = 'attack';
    this.gunSkin = 'prime';
    this.knifeSkin = 'prime_karambit';
    this.soloMode = true; // No ally bots by default ("우리 팀은 없어도 되고")
    this.sensitivity = 0.0022;

    this.crosshair = {
      color: '#00F5D4',
      length: 8,
      thickness: 2,
      gap: 4,
      dot: true,
      dynamic: true,
    };

    this.keys = new Set();
    this.mouseDown = false;
    this.pointerLocked = false;

    this.phase = 'MENU';
    this.phaseTimer = 0;
    this.roundNumber = 0;
    this.scoreAttack = 0;
    this.scoreDefend = 0;
    this.playerSide = 'attack';
    this.lossStreak = { attack: 0, defend: 0 };

    this.actors = [];
    this.player = null;
    this.spectateIndex = 0;

    this.smokes = [];
    this.mollies = [];
    this.walls = [];
    this.projectiles = [];
    this.tracers = [];
    this.particles = [];
    this.finishers = [];
    this.pings = [];
    this.killfeed = [];

    this.spike = {
      state: 'carried',
      carrierId: null,
      x: 0, y: 0, z: 0,
      site: '',
      plantProgress: 0,
      defuseProgress: 0,
      halfDefused: false,
      detonateTimer: 0,
      beepTimer: 0,
      beepRate: 1.0,
    };

    this.buyMenuOpen = false;
    this.pauseMenuOpen = false;
    this.scoreboardOpen = false;

    this.time = 0;
    this.lastFrame = performance.now();
    this.stepTimer = 0;
    this.hitmarkerTimer = 0;
    this.hitmarkerHead = false;
    this.damageFlashTimer = 0;
    this.killBannerTimer = 0;
    this.killBannerText = '';
    this.killBannerPrime = false;

    this.bindEvents();
    requestAnimationFrame((t) => this.loop(t));
  }

  bindEvents() {
    window.addEventListener('keydown', (e) => this.onKeyDown(e));
    window.addEventListener('keyup', (e) => this.onKeyUp(e));
    window.addEventListener('mousemove', (e) => this.onMouseMove(e));
    window.addEventListener('mousedown', (e) => this.onMouseDown(e));
    window.addEventListener('mouseup', (e) => this.onMouseUp(e));
    window.addEventListener('contextmenu', (e) => e.preventDefault());

    document.addEventListener('pointerlockchange', () => {
      this.pointerLocked = document.pointerLockElement === this.canvas;
      this.ui.onPointerLockChange(this.pointerLocked);
    });
  }

  requestPointerLock() {
    if (this.phase === 'MENU' || this.phase === 'MATCH_END') return;
    if (this.buyMenuOpen || this.pauseMenuOpen) return;
    sound.init();
    this.canvas.requestPointerLock?.();
  }

  startMatch(agentId, difficulty, startSide, gunSkin, knifeSkin, soloMode) {
    sound.init();
    this.selectedAgent = agentId;
    this.difficulty = difficulty;
    this.playerSideStart = startSide;
    this.playerSide = startSide;
    this.gunSkin = gunSkin || 'default';
    this.knifeSkin = knifeSkin || 'default';
    this.soloMode = !!soloMode;

    this.roundNumber = 0;
    this.scoreAttack = 0;
    this.scoreDefend = 0;
    this.lossStreak = { attack: 0, defend: 0 };
    this.killfeed = [];

    this.createActors();
    this.startNextRound();
    this.ui.showInGame();
    this.requestPointerLock();
  }

  createActors() {
    this.actors = [];
    const enemySide = this.playerSide === 'attack' ? 'defend' : 'attack';
    const agent = AGENTS[this.selectedAgent];

    this.player = {
      id: 'player',
      idNum: 0,
      name: `YOU (${agent.id.toUpperCase()})`,
      isLocalPlayer: true,
      team: this.playerSide,
      isEnemy: false,
      agentId: this.selectedAgent,
      gunSkin: this.gunSkin,
      knifeSkin: this.knifeSkin,
      slotIndex: 0,
      x: 0, y: 0, z: 0,
      vx: 0, vy: 0, vz: 0,
      yaw: 0, pitch: 0,
      hp: 100, maxHp: 100,
      armor: 0, maxArmor: 0,
      alive: true,
      crouching: false,
      grounded: true,
      wasGrounded: true,
      speed: 0,
      credits: ECONOMY.START_CREDITS,
      kills: 0, deaths: 0,
      roundKills: 0,
      weaponPrimary: null,
      weaponSidearm: 'classic',
      weaponId: 'classic',
      ammo: WEAPONS.classic.magSize,
      reserve: WEAPONS.classic.reserveSize,
      ammoStore: {},
      reloadTimer: 0,
      reloadDuration: 2.0,
      equipTimer: 0,
      equipDuration: 0.35,
      inspectTimer: 0,
      inspectDuration: 1.4,
      abilityCastTimer: 0,
      fireCooldown: 0,
      recoilPitch: 0,
      recoilYaw: 0,
      spreadBloom: 0,
      viewmodelKick: 0,
      muzzleFlash: 0,
      meleeAnim: 0,
      isAds: false,
      adsAlpha: 0,
      currentFov: 78,
      flashedTimer: 0,
      revealedTimer: 0,
      concussTimer: 0,
      suspendedTimer: 0,
      dashTimer: 0,
      dashDirX: 0, dashDirZ: 0,
      ultAnchor: null,
      ultTimer: 0,
      flowAnchor: null,
      flowTimer: 0,
      huntersFuryShots: 0,
      huntersFuryTimer: 0,
      reconRechargeTimer: 0,
      ultPoints: 0,
      maxUltPoints: agent.ultPoints,
      bladestormAmmo: 0,
      abilities: {
        Q: agent.abilities.Q.startCharges,
        E: agent.abilities.E.startCharges,
        C: agent.abilities.C.startCharges,
      },
      hasSpike: false,
    };
    this.actors.push(this.player);

    // Optional Ally Bots (skipped in Solo mode)
    if (!this.soloMode) {
      for (let i = 1; i < GAME_CONFIG.ENEMY_COUNT; i++) {
        this.actors.push(this.makeBot(`ally_${i}`, i, BOT_NAMES_ALLY[i - 1], this.playerSide, false, i));
      }
    }

    // Enemy Bots
    for (let i = 0; i < GAME_CONFIG.ENEMY_COUNT; i++) {
      this.actors.push(this.makeBot(`enemy_${i}`, 10 + i, BOT_NAMES_ENEMY[i], enemySide, true, i));
    }
  }

  makeBot(id, idNum, name, team, isEnemy, slotIndex) {
    return {
      id, idNum, name,
      isLocalPlayer: false,
      team, isEnemy,
      slotIndex,
      x: 0, y: 0, z: 0,
      vx: 0, vy: 0, vz: 0,
      yaw: 0, pitch: 0,
      hp: 100, maxHp: 100,
      armor: 0, maxArmor: 0,
      alive: true,
      crouching: false,
      speed: 0,
      credits: ECONOMY.START_CREDITS,
      kills: 0, deaths: 0,
      weaponPrimary: null,
      weaponSidearm: 'classic',
      weaponId: 'classic',
      ammo: WEAPONS.classic.magSize,
      reserve: WEAPONS.classic.reserveSize,
      reloadTimer: 0,
      fireCooldown: 0,
      flashedTimer: 0,
      revealedTimer: 0,
      concussTimer: 0,
      suspendedTimer: 0,
      hasSpike: false,
      isPlanting: false,
      isDefusing: false,
      path: [],
      pathTimer: 0,
      reactionTimer: 0,
      burstTimer: 0,
    };
  }

  startNextRound() {
    this.roundNumber++;

    if (this.roundNumber === GAME_CONFIG.HALFTIME_ROUND + 1) {
      this.playerSide = this.playerSide === 'attack' ? 'defend' : 'attack';
      for (const a of this.actors) {
        a.team = a.team === 'attack' ? 'defend' : 'attack';
        a.credits = ECONOMY.HALFTIME_CREDITS;
        a.weaponPrimary = null;
        a.weaponSidearm = 'classic';
        a.armor = 0;
        a.maxArmor = 0;
        if (a.isLocalPlayer) {
          a.ultPoints = 0;
          const ag = AGENTS[a.agentId];
          a.abilities = {
            Q: ag.abilities.Q.startCharges,
            E: ag.abilities.E.startCharges,
            C: ag.abilities.C.startCharges,
          };
        }
      }
      this.ui.showBanner('공수 교대 (HALFTIME)', '진영과 크레딧이 초기화되었습니다!', '#00F5D4');
    }

    this.smokes = [];
    this.mollies = [];
    this.walls = [];
    this.projectiles = [];
    this.tracers = [];
    this.particles = [];
    this.finishers = [];
    this.pings = [];

    const roundSite = Math.random() < 0.5 ? 'A' : 'B';
    let atkIdx = 0, defIdx = 0;
    const attackers = [];

    for (const a of this.actors) {
      const spList = SPAWN_POINTS[a.team];
      const idx = a.team === 'attack' ? atkIdx++ : defIdx++;
      const sp = spList[idx % spList.length];

      a.x = sp.x; a.y = 0; a.z = sp.z;
      a.vx = a.vy = a.vz = 0;
      a.yaw = a.team === 'attack' ? 0 : Math.PI;
      a.pitch = 0;
      a.hp = 100;
      a.alive = true;
      a.crouching = false;
      a.reloadTimer = 0;
      a.fireCooldown = 0;
      a.flashedTimer = 0;
      a.revealedTimer = 0;
      a.concussTimer = 0;
      a.suspendedTimer = 0;
      a.hasSpike = false;
      a.roundKills = 0;

      if (a.isLocalPlayer) {
        a.ammoStore = {};
        a.recoilPitch = 0;
        a.recoilYaw = 0;
        a.spreadBloom = 0;
        a.dashTimer = 0;
        a.ultAnchor = null;
        a.ultTimer = 0;
        a.flowAnchor = null;
        a.flowTimer = 0;
        a.huntersFuryShots = 0;
        a.huntersFuryTimer = 0;
        a.reconRechargeTimer = 0;
        a.bladestormAmmo = 0;
        a.weaponId = a.weaponPrimary || a.weaponSidearm;
        const w = WEAPONS[a.weaponId];
        a.ammo = w.magSize;
        a.reserve = w.reserveSize;
        a.equipDuration = w.equipTime;
        a.equipTimer = w.equipTime;
        const ag = AGENTS[a.agentId];
        if (ag.abilities.E.cost === 0 && a.abilities.E < ag.abilities.E.maxCharges) {
          a.abilities.E = ag.abilities.E.maxCharges;
        }
      } else {
        botBuyEquipment(a);
        assignBotPlan(a, roundSite);
      }

      if (a.team === 'attack') attackers.push(a);
    }

    const spikeCarrier = attackers.find((a) => a.isLocalPlayer) || attackers[0];
    if (spikeCarrier) {
      spikeCarrier.hasSpike = true;
      this.spike = {
        state: 'carried',
        carrierId: spikeCarrier.id,
        x: spikeCarrier.x, y: spikeCarrier.y, z: spikeCarrier.z,
        site: '',
        plantProgress: 0,
        defuseProgress: 0,
        halfDefused: false,
        detonateTimer: GAME_CONFIG.SPIKE_DETONATE_TIME,
        beepTimer: 0,
        beepRate: 1.0,
      };
    }

    this.phase = 'BUY';
    this.phaseTimer = GAME_CONFIG.BUY_PHASE_TIME;
    this.buyMenuOpen = false;
    this.ui.showBanner(`ROUND ${this.roundNumber}`, this.player.team === 'attack' ? '공격 진영 — B키 상점 / P키 즉시 시작' : '수비 진영 — B키 상점 / P키 즉시 시작', '#FFFFFF');
    this.ui.updateBuyMenu();
  }

  skipBuyPhase() {
    if (this.phase !== 'BUY') return;
    this.phaseTimer = 0.05;
    this.closeBuyMenu();
  }

  beginCombatPhase() {
    this.phase = 'COMBAT';
    this.phaseTimer = GAME_CONFIG.ROUND_TIME;
    this.closeBuyMenu();
    sound.playSpikePlant();
    this.ui.showBanner('전투 시작!', '장벽이 해제되었습니다', '#FF4655');
  }

  buyWeapon(weaponId) {
    if (this.phase !== 'BUY' || !this.player.alive) return;
    const w = WEAPONS[weaponId];
    if (!w) return;

    if (w.cost === 0) {
      this.player.weaponSidearm = weaponId;
      this.equipSlot(w.slot, true);
      sound.playUiClick();
      this.ui.updateBuyMenu();
      return;
    }

    if (this.player.credits < w.cost) return;
    this.player.credits -= w.cost;
    if (!this.player.ammoStore) this.player.ammoStore = {};
    this.player.ammoStore[weaponId] = { ammo: w.magSize, reserve: w.reserveSize };
    if (w.slot === 1) this.player.weaponPrimary = weaponId;
    else this.player.weaponSidearm = weaponId;
    this.equipSlot(w.slot, true);
    sound.playUiClick();
    this.ui.updateBuyMenu();
  }

  buyArmor(type) {
    if (this.phase !== 'BUY' || !this.player.alive) return;
    const targetArmor = type === 'heavy' ? 50 : 25;
    const cost = type === 'heavy' ? ECONOMY.HEAVY_SHIELD_COST : ECONOMY.LIGHT_SHIELD_COST;
    if (this.player.armor >= targetArmor) return;
    const actualCost = (type === 'heavy' && this.player.armor === 25) ? (cost - ECONOMY.LIGHT_SHIELD_COST) : cost;
    if (this.player.credits < actualCost) return;
    this.player.credits -= actualCost;
    this.player.armor = targetArmor;
    this.player.maxArmor = targetArmor;
    sound.playUiClick();
    this.ui.updateBuyMenu();
  }

  buyAbility(key) {
    if (this.phase !== 'BUY' || !this.player.alive) return;
    const ag = AGENTS[this.player.agentId];
    const ab = ag.abilities[key];
    if (!ab || ab.cost <= 0) return;
    if (this.player.abilities[key] >= ab.maxCharges) return;
    if (this.player.credits < ab.cost) return;
    this.player.credits -= ab.cost;
    this.player.abilities[key]++;
    sound.playUiClick();
    this.ui.updateBuyMenu();
  }

  equipSlot(slot, forceRefresh = false) {
    const p = this.player;
    if (!p.alive) return;
    let nextId = null;
    if (slot === 1 && p.weaponPrimary) nextId = p.weaponPrimary;
    else if (slot === 2) nextId = p.weaponSidearm;
    else if (slot === 3) nextId = 'knife';
    else if (slot === 4 && p.bladestormAmmo > 0) nextId = 'bladestorm';
    if (!nextId || (nextId === p.weaponId && !forceRefresh)) return;

    if (!p.ammoStore) p.ammoStore = {};
    if (p.weaponId !== 'knife' && p.weaponId !== 'bladestorm') {
      p.ammoStore[p.weaponId] = { ammo: p.ammo, reserve: p.reserve };
    }

    p.weaponId = nextId;
    p.reloadTimer = 0;
    p.inspectTimer = 0;
    p.isAds = false;
    p.adsAlpha = 0;
    const w = WEAPONS[nextId];

    // Trigger Valorant Equip / Draw Animation!
    p.equipDuration = w.equipTime || 0.35;
    p.equipTimer = p.equipDuration;
    sound.playEquip(nextId, nextId === 'knife' ? this.knifeSkin !== 'default' : this.gunSkin === 'prime');

    if (nextId === 'bladestorm') {
      p.ammo = p.bladestormAmmo;
      p.reserve = 0;
    } else if (p.ammoStore[nextId]) {
      p.ammo = p.ammoStore[nextId].ammo;
      p.reserve = p.ammoStore[nextId].reserve;
    } else {
      p.ammo = w.magSize;
      p.reserve = w.reserveSize;
    }
  }

  // --- Input ---
  onKeyDown(e) {
    if (this.phase === 'MENU' || this.phase === 'MATCH_END') return;
    const code = e.code;

    if (code === 'Tab') {
      e.preventDefault();
      this.scoreboardOpen = true;
      this.ui.updateScoreboard(this);
      return;
    }

    if (code === 'ControlLeft' || code === 'ControlRight' || code === 'Space') {
      if (this.pointerLocked) e.preventDefault();
    }

    if (code === 'KeyB') {
      if (this.phase === 'BUY' && !this.pauseMenuOpen) {
        if (this.buyMenuOpen) this.closeBuyMenu();
        else this.openBuyMenu();
      }
      return;
    }

    if (code === 'KeyP' || code === 'F1') {
      if (this.phase === 'BUY') this.skipBuyPhase();
      return;
    }

    if (code === 'Escape') {
      if (this.buyMenuOpen) {
        this.closeBuyMenu();
      } else {
        this.pauseMenuOpen = !this.pauseMenuOpen;
        this.ui.setPauseMenu(this.pauseMenuOpen);
        if (this.pauseMenuOpen) document.exitPointerLock?.();
      }
      return;
    }

    this.keys.add(code);

    if (this.buyMenuOpen || this.pauseMenuOpen) return;

    if (!this.player.alive) {
      if (code === 'Space') this.cycleSpectate();
      return;
    }

    if (code === 'Digit1') this.equipSlot(1);
    if (code === 'Digit2') this.equipSlot(2);
    if (code === 'Digit3') this.equipSlot(3);
    if (code === 'KeyR') this.startReload(this.player);
    if (code === 'KeyY') {
      if (this.player.equipTimer <= 0 && this.player.reloadTimer <= 0 && !this.player.isAds) {
        this.player.inspectDuration = 1.35;
        this.player.inspectTimer = 1.35;
      }
    }

    // Z = Ping!
    if (code === 'KeyZ') {
      this.placePing();
      return;
    }

    if (this.phase === 'COMBAT') {
      if (code === 'KeyC') this.castAbility('C');
      if (code === 'KeyQ') this.castAbility('Q');
      if (code === 'KeyE') this.castAbility('E');
      if (code === 'KeyX') this.castAbility('X');
    }

    if (code === 'KeyG') this.dropSpikePlayer();
  }

  onKeyUp(e) {
    if (e.code === 'Tab') {
      this.scoreboardOpen = false;
      this.ui.updateScoreboard(this);
    }
    this.keys.delete(e.code);
  }

  onMouseMove(e) {
    if (!this.pointerLocked || !this.player || !this.player.alive) return;
    if (this.buyMenuOpen || this.pauseMenuOpen) return;
    const zoomFactor = this.player.isAds ? (1 / (WEAPONS[this.player.weaponId].adsZoom || 1)) : 1;
    const sens = this.sensitivity * zoomFactor;
    this.player.yaw -= e.movementX * sens;
    this.player.pitch = clamp(this.player.pitch - e.movementY * sens, -1.48, 1.48);
  }

  onMouseDown(e) {
    if (this.phase === 'MENU' || this.phase === 'MATCH_END') return;
    if (this.buyMenuOpen || this.pauseMenuOpen) return;
    if (!this.pointerLocked) {
      this.requestPointerLock();
      return;
    }
    if (!this.player.alive) {
      if (e.button === 0) this.cycleSpectate();
      return;
    }

    if (e.button === 0) {
      this.mouseDown = true;
      this.tryPlayerShoot(false);
    } else if (e.button === 2) {
      this.handleRightClick();
    }
  }

  onMouseUp(e) {
    if (e.button === 0) this.mouseDown = false;
  }

  handleRightClick() {
    const p = this.player;
    if (p.equipTimer > 0) return;
    const w = WEAPONS[p.weaponId];
    if (w.hasAds || w.hasScope) {
      p.isAds = !p.isAds;
      sound.playUiClick();
    } else if (w.hasBurst && p.fireCooldown <= 0 && p.reloadTimer <= 0) {
      this.tryPlayerShoot(true);
    }
  }

  placePing() {
    const p = this.player;
    const eyeY = p.y + (p.crouching ? GAME_CONFIG.CROUCH_EYE_OFFSET : GAME_CONFIG.EYE_OFFSET);
    const fx = -Math.sin(p.yaw) * Math.cos(p.pitch);
    const fy = Math.sin(p.pitch);
    const fz = -Math.cos(p.yaw) * Math.cos(p.pitch);
    const hit = raycastMap(p.x, eyeY, p.z, fx, fy, fz, 75, { includeBuyBarriers: this.phase === 'BUY' });
    const px = hit ? hit.x : p.x + fx * 30;
    const py = hit ? hit.y : Math.max(0, eyeY + fy * 30);
    const pz = hit ? hit.z : p.z + fz * 30;

    this.pings.push({ x: px, y: py, z: pz, life: 6.5 });
    if (this.pings.length > 4) this.pings.shift();
    sound.playPing();
  }

  openBuyMenu() {
    this.buyMenuOpen = true;
    this.mouseDown = false;
    document.exitPointerLock?.();
    this.ui.setBuyMenu(true);
    this.ui.updateBuyMenu();
  }

  closeBuyMenu() {
    if (!this.buyMenuOpen) return;
    this.buyMenuOpen = false;
    this.ui.setBuyMenu(false);
    this.requestPointerLock();
  }

  cycleSpectate() {
    const aliveAllies = this.actors.filter((a) => a.alive && a.team === this.player.team && !a.isLocalPlayer);
    if (aliveAllies.length > 0) this.spectateIndex = (this.spectateIndex + 1) % aliveAllies.length;
  }

  startReload(actor) {
    const w = WEAPONS[actor.weaponId];
    if (w.magSize <= 0 || actor.reloadTimer > 0) return;
    if (actor.ammo >= w.magSize || actor.reserve <= 0) return;
    actor.reloadTimer = w.reloadTime;
    actor.isAds = false;
    if (actor.isLocalPlayer) sound.playReload();
  }

  dropSpikePlayer() {
    if (!this.player.hasSpike || this.spike.state !== 'carried') return;
    this.player.hasSpike = false;
    this.spike.state = 'dropped';
    this.spike.carrierId = null;
    const fx = -Math.sin(this.player.yaw);
    const fz = -Math.cos(this.player.yaw);
    this.spike.x = this.player.x + fx * 1.1;
    this.spike.y = 0;
    this.spike.z = this.player.z + fz * 1.1;
  }

  // --- Shooting ---
  tryPlayerShoot(isAltBurst = false) {
    const p = this.player;
    if (this.phase === 'BUY') return;
    if (p.equipTimer > 0 || p.fireCooldown > 0 || p.reloadTimer > 0) return;

    const w = WEAPONS[p.weaponId];
    if (w.type === 'melee') {
      p.fireCooldown = 1 / w.fireRate;
      p.meleeAnim = 0.25;
      sound.playGunshot('knife', 0, this.knifeSkin !== 'default');
      this.performMeleeHit(p, w);
      return;
    }

    if (p.ammo <= 0) {
      this.startReload(p);
      return;
    }

    if (isAltBurst && p.weaponId === 'classic') {
      const shots = Math.min(3, p.ammo);
      for (let i = 0; i < shots; i++) this.fireSingleShot(p, w, p.grounded ? 0.028 : w.jumpSpread);
      p.fireCooldown = 0.42;
    } else if (isAltBurst && p.weaponId === 'bladestorm') {
      const shots = p.ammo;
      for (let i = 0; i < shots; i++) this.fireSingleShot(p, w, 0.014);
      p.bladestormAmmo = 0;
      p.fireCooldown = 0.5;
      this.equipSlot(p.weaponPrimary ? 1 : 2);
    } else {
      const spread = this.computePlayerSpread(p, w);
      this.fireSingleShot(p, w, spread);
      p.fireCooldown = 1 / w.fireRate;
      if (p.weaponId === 'operator') p.isAds = false;
      if (p.weaponId === 'bladestorm') {
        p.bladestormAmmo = p.ammo;
        if (p.ammo <= 0) this.equipSlot(p.weaponPrimary ? 1 : 2);
      }
    }

    if (p.ammo <= 0 && w.reserveSize > 0) this.startReload(p);
  }

  computePlayerSpread(p, w) {
    if (!p.grounded) {
      // Jumping makes even the first shot miss wide (except Blade Storm)
      return w.jumpSpread + (w.id === 'bladestorm' ? 0 : 0.04);
    }
    let spread = (w.hasScope && p.isAds) ? w.scopedSpread : w.baseSpread;
    if (p.speed > 2.2) {
      const ratio = clamp((p.speed - 2.0) / 3.5, 0, 1);
      spread += w.moveSpread * ratio;
    } else if (p.crouching) {
      spread *= 0.70;
    }
    spread += p.spreadBloom;
    return spread;
  }

  performMeleeHit(attacker, w) {
    const eyeY = attacker.y + GAME_CONFIG.EYE_OFFSET;
    const fx = -Math.sin(attacker.yaw) * Math.cos(attacker.pitch);
    const fy = Math.sin(attacker.pitch);
    const fz = -Math.cos(attacker.yaw) * Math.cos(attacker.pitch);
    const hit = this.raycastActorsAndMap(attacker, attacker.x, eyeY, attacker.z, fx, fy, fz, w.range);
    if (hit && hit.actor) this.applyDamage(attacker, hit.actor, w.damage.body, false, 'knife');
  }

  fireSingleShot(attacker, w, spread) {
    attacker.ammo = Math.max(0, attacker.ammo - 1);

    const isLocal = attacker.isLocalPlayer;
    const isPrime = isLocal && attacker.gunSkin === 'prime' && w.id !== 'bladestorm';
    const eyeY = attacker.y + (attacker.crouching ? GAME_CONFIG.CROUCH_EYE_OFFSET : GAME_CONFIG.EYE_OFFSET);
    const pitch = attacker.pitch + (isLocal ? attacker.recoilPitch : 0);
    const yaw = attacker.yaw + (isLocal ? attacker.recoilYaw : 0);

    // Ensure jumping shot visibly deviates off-center
    let rx = (Math.random() - 0.5) * 2 * spread;
    let ry = (Math.random() - 0.5) * 2 * spread;
    if (isLocal && !attacker.grounded && w.id !== 'bladestorm') {
      const angle = Math.random() * Math.PI * 2;
      const mag = spread * (0.65 + 0.35 * Math.random());
      rx = Math.cos(angle) * mag;
      ry = Math.sin(angle) * mag;
    }

    const cp = Math.cos(pitch + ry), sp = Math.sin(pitch + ry);
    const cy = Math.cos(yaw + rx), sy = Math.sin(yaw + rx);
    const dx = -sy * cp, dy = sp, dz = -cy * cp;

    const distToPlayer = isLocal ? 0 : Math.hypot(attacker.x - this.player.x, attacker.z - this.player.z);
    sound.playGunshot(w.id, distToPlayer, isPrime);

    if (isLocal) {
      attacker.recoilPitch = clamp(attacker.recoilPitch + w.recoilPitch, 0, 0.22);
      attacker.recoilYaw = clamp(attacker.recoilYaw + (Math.random() - 0.5) * 2 * w.recoilYaw, -0.1, 0.1);
      attacker.spreadBloom = clamp(attacker.spreadBloom + w.recoilPitch * 0.6, 0, 0.09);
      attacker.viewmodelKick = 1.0;
      attacker.muzzleFlash = 0.05;
    }

    const hit = this.raycastActorsAndMap(attacker, attacker.x, eyeY, attacker.z, dx, dy, dz, w.range);
    const endX = hit ? hit.x : attacker.x + dx * 80;
    const endY = hit ? hit.y : eyeY + dy * 80;
    const endZ = hit ? hit.z : attacker.z + dz * 80;

    const startX = isLocal ? attacker.x + Math.cos(yaw) * 0.16 + dx * 0.45 : attacker.x + dx * 0.45;
    const startY = isLocal ? eyeY - 0.08 + dy * 0.45 : eyeY - 0.12 + dy * 0.45;
    const startZ = isLocal ? attacker.z - Math.sin(yaw) * 0.16 + dz * 0.45 : attacker.z + dz * 0.45;

    this.tracers.push({
      x1: startX, y1: startY, z1: startZ,
      x2: endX, y2: endY, z2: endZ,
      life: 0.09, maxLife: 0.09,
      rgb: isPrime ? [0.15, 0.95, 1.0] : (w.id === 'bladestorm' ? [0.22, 0.78, 1.0] : [1.0, 0.88, 0.45]),
      thick: isPrime ? 0.036 : 0.026,
    });

    if (hit) {
      if (hit.actor) {
        const zone = hit.zone;
        let dmg = w.damage[zone];
        if (w.falloffDist && hit.dist > w.falloffDist) dmg = Math.round(dmg * (w.falloffMult || 1));
        this.applyDamage(attacker, hit.actor, dmg, zone === 'head', w.id);
        this.spawnParticles(hit.x, hit.y, hit.z, isPrime ? [0.15, 0.95, 1.0] : (zone === 'head' ? [1.0, 0.3, 0.35] : [1.0, 0.65, 0.25]), zone === 'head' ? 10 : 6);
      } else {
        this.spawnParticles(hit.x, hit.y, hit.z, isPrime ? [0.15, 0.95, 1.0] : [0.95, 0.85, 0.55], 4);
      }
    }
  }

  raycastActorsAndMap(shooter, ox, oy, oz, dx, dy, dz, maxDist) {
    const mapHit = raycastMap(ox, oy, oz, dx, dy, dz, maxDist, {
      includeBuyBarriers: this.phase === 'BUY',
      opaqueWalls: [],
    });
    let bestDist = mapHit ? mapHit.dist : maxDist;
    let bestHit = mapHit ? { ...mapHit, actor: null } : null;

    for (const a of this.actors) {
      if (!a.alive || a.id === shooter.id || a.team === shooter.team) continue;
      const scale = a.crouching ? 0.72 : 1.0;
      const boxes = [
        { zone: 'head', minX: a.x - 0.19, maxX: a.x + 0.19, minY: a.y + 1.36 * scale, maxY: a.y + 1.66 * scale, minZ: a.z - 0.19, maxZ: a.z + 0.19 },
        { zone: 'body', minX: a.x - 0.28, maxX: a.x + 0.28, minY: a.y + 0.68 * scale, maxY: a.y + 1.36 * scale, minZ: a.z - 0.24, maxZ: a.z + 0.24 },
        { zone: 'leg',  minX: a.x - 0.25, maxX: a.x + 0.25, minY: a.y,                maxY: a.y + 0.68 * scale, minZ: a.z - 0.22, maxZ: a.z + 0.22 },
      ];
      for (const hb of boxes) {
        const res = this.intersectAABB(ox, oy, oz, dx, dy, dz, hb, bestDist);
        if (res !== null && res < bestDist) {
          bestDist = res;
          bestHit = { dist: res, x: ox + dx * res, y: oy + dy * res, z: oz + dz * res, actor: a, zone: hb.zone };
        }
      }
    }
    return bestHit;
  }

  intersectAABB(ox, oy, oz, dx, dy, dz, b, maxDist) {
    let tmin = 0, tmax = maxDist;
    const axes = [[ox, dx, b.minX, b.maxX], [oy, dy, b.minY, b.maxY], [oz, dz, b.minZ, b.maxZ]];
    for (const [o, d, minB, maxB] of axes) {
      if (Math.abs(d) < 1e-8) {
        if (o < minB || o > maxB) return null;
      } else {
        const inv = 1 / d;
        let t1 = (minB - o) * inv, t2 = (maxB - o) * inv;
        if (t1 > t2) [t1, t2] = [t2, t1];
        if (t1 > tmin) tmin = t1;
        if (t2 < tmax) tmax = t2;
        if (tmin > tmax) return null;
      }
    }
    return tmin >= 0 && tmin <= maxDist ? tmin : null;
  }

  applyDamage(attacker, victim, rawDamage, isHeadshot, weaponId) {
    if (!victim.alive) return;
    let hpDmg = rawDamage;
    if (victim.armor > 0) {
      const absorb = Math.min(victim.armor, Math.floor(rawDamage * 0.66));
      victim.armor -= absorb;
      hpDmg = rawDamage - absorb;
    }
    victim.hp = Math.max(0, victim.hp - hpDmg);

    if (attacker && attacker.isLocalPlayer) {
      sound.playHit(isHeadshot);
      this.hitmarkerTimer = 0.18;
      this.hitmarkerHead = isHeadshot;
    }
    if (victim.isLocalPlayer) this.damageFlashTimer = 0.28;
    if (victim.hp <= 0) this.handleKill(attacker, victim, isHeadshot, weaponId);
  }

  handleKill(attacker, victim, isHeadshot, weaponId) {
    // Phoenix Run It Back revival
    if (victim.ultAnchor && victim.ultTimer > 0) {
      victim.hp = 100;
      victim.x = victim.ultAnchor.x; victim.y = victim.ultAnchor.y; victim.z = victim.ultAnchor.z;
      victim.ultAnchor = null; victim.ultTimer = 0;
      sound.playAbility('ult');
      this.spawnParticles(victim.x, victim.y + 1, victim.z, [1.0, 0.45, 0.1], 16);
      if (victim.isLocalPlayer) this.ui.showBanner('역습 발동!', '표식 위치로 체력 100으로 복귀했습니다', '#FB923C');
      return;
    }

    victim.alive = false;
    victim.deaths++;

    if (victim.hasSpike && this.spike.state === 'carried') {
      victim.hasSpike = false;
      this.spike.state = 'dropped';
      this.spike.carrierId = null;
      this.spike.x = victim.x; this.spike.y = 0; this.spike.z = victim.z;
    }

    if (attacker) {
      attacker.kills++;
      attacker.roundKills = (attacker.roundKills || 0) + 1;
      attacker.credits = Math.min(ECONOMY.MAX_CREDITS, attacker.credits + ECONOMY.KILL_REWARD);

      if (attacker.isLocalPlayer) {
        attacker.ultPoints = Math.min(attacker.maxUltPoints, attacker.ultPoints + 1);
        const isPrimeKill = (weaponId === 'knife' ? this.knifeSkin !== 'default' : this.gunSkin === 'prime');
        sound.playKill(attacker.roundKills, isPrimeKill);

        if (isPrimeKill) {
          // Spawn Prime Gold/Cyan Wolf Crystal Finisher at victim's position!
          this.finishers.push({ x: victim.x, y: victim.y, z: victim.z, life: 3.6, maxLife: 3.6 });
          this.spawnParticles(victim.x, victim.y + 1.0, victim.z, [0.15, 0.95, 1.0], 18);
          this.spawnParticles(victim.x, victim.y + 1.2, victim.z, [1.0, 0.80, 0.22], 14);
        }

        const multiLabels = ['', 'KILL', 'DOUBLE KILL', 'TRIPLE KILL', 'QUADRA KILL', 'ACE!'];
        this.killBannerText = `${isPrimeKill ? '⚡ PRIME // ' : ''}${multiLabels[Math.min(5, attacker.roundKills)]}${isHeadshot ? ' // HEADSHOT' : ''}`;
        this.killBannerPrime = isPrimeKill;
        this.killBannerTimer = 2.2;

        if (attacker.agentId === 'jett' && attacker.weaponId === 'bladestorm') {
          attacker.bladestormAmmo = 5;
          attacker.ammo = 5;
        }
        const ag = AGENTS[attacker.agentId];
        if (ag.abilities.E.rechargeKills && attacker.roundKills % ag.abilities.E.rechargeKills === 0) {
          attacker.abilities.E = Math.min(ag.abilities.E.maxCharges, attacker.abilities.E + 1);
        }
      }
    }

    this.killfeed.unshift({
      killer: attacker ? attacker.name : 'ZONE',
      killerTeam: attacker ? attacker.team : 'neutral',
      victim: victim.name,
      victimTeam: victim.team,
      weapon: WEAPONS[weaponId]?.enName || weaponId.toUpperCase(),
      headshot: isHeadshot,
      timer: 5.5,
    });
    if (this.killfeed.length > 5) this.killfeed.pop();

    this.checkRoundWinCondition();
  }

  // --- Agent Abilities (Jett, Phoenix, Sova, Hush) ---
  castAbility(key) {
    const p = this.player;
    const ag = AGENTS[p.agentId];
    const ab = ag.abilities[key];
    if (!ab) return;

    // Special recast handling: Hush Flow (C) second press teleports back to anchor!
    if (ab.id === 'flow' && p.flowAnchor && p.flowTimer > 0) {
      p.x = p.flowAnchor.x;
      p.y = p.flowAnchor.y;
      p.z = p.flowAnchor.z;
      p.vy = 0;
      p.flowAnchor = null;
      p.flowTimer = 0;
      sound.playAbility('telekinesis');
      this.spawnParticles(p.x, p.y + 1, p.z, [0.75, 0.45, 1.0], 14);
      return;
    }

    // Special recast handling: Sova Hunter's Fury (X) up to 3 beams!
    if (ab.id === 'hunters_fury' && p.huntersFuryShots > 0 && p.huntersFuryTimer > 0) {
      p.huntersFuryShots--;
      this.fireHuntersFuryBeam(p);
      return;
    }

    if (key === 'X') {
      if (p.ultPoints < p.maxUltPoints) return;
      p.ultPoints = 0;
      this.executeAbility(ab.id, p);
      return;
    }

    if (p.abilities[key] <= 0) return;
    p.abilities[key]--;
    this.executeAbility(ab.id, p);
  }

  executeAbility(abId, p) {
    const eyeY = p.y + GAME_CONFIG.EYE_OFFSET;
    const fx = -Math.sin(p.yaw) * Math.cos(p.pitch);
    const fy = Math.sin(p.pitch);
    const fz = -Math.cos(p.yaw) * Math.cos(p.pitch);

    // JETT
    if (abId === 'updraft') {
      p.vy = 10.6;
      p.grounded = false;
      sound.playAbility('updraft');
      return;
    }
    if (abId === 'tailwind') {
      let mx = 0, mz = 0;
      const forwardX = -Math.sin(p.yaw), forwardZ = -Math.cos(p.yaw);
      const rightX = Math.cos(p.yaw), rightZ = -Math.sin(p.yaw);
      if (this.keys.has('KeyW')) { mx += forwardX; mz += forwardZ; }
      if (this.keys.has('KeyS')) { mx -= forwardX; mz -= forwardZ; }
      if (this.keys.has('KeyD')) { mx += rightX; mz += rightZ; }
      if (this.keys.has('KeyA')) { mx -= rightX; mz -= rightZ; }
      const len = Math.hypot(mx, mz);
      if (len > 0.1) { mx /= len; mz /= len; } else { mx = forwardX; mz = forwardZ; }
      p.dashDirX = mx; p.dashDirZ = mz;
      p.dashTimer = 0.22;
      sound.playAbility('dash');
      return;
    }
    if (abId === 'bladestorm') {
      p.bladestormAmmo = 5;
      this.equipSlot(4, true);
      sound.playAbility('ult');
      return;
    }

    // PHOENIX
    if (abId === 'run_it_back') {
      p.ultAnchor = { x: p.x, y: p.y, z: p.z };
      p.ultTimer = 10.0;
      sound.playAbility('ult');
      this.ui.showBanner('역습 (RUN IT BACK)', '10초 내 사망 또는 종료 시 표식으로 복귀합니다', '#FB923C');
      return;
    }
    if (abId === 'blaze_wall') {
      const hit = raycastMap(p.x, eyeY, p.z, fx, fy, fz, 18);
      const dist = hit ? Math.max(2, hit.dist - 0.5) : 12;
      const cx = p.x + fx * (dist * 0.5 + 1.5), cz = p.z + fz * (dist * 0.5 + 1.5);
      const alongZ = Math.abs(fz) >= Math.abs(fx);
      const wall = alongZ
        ? { minX: cx - 0.25, maxX: cx + 0.25, minY: 0, maxY: 3.4, minZ: cz - 5.5, maxZ: cz + 5.5, life: 7.5, ownerId: p.id, ownerTeam: p.team }
        : { minX: cx - 5.5, maxX: cx + 5.5, minY: 0, maxY: 3.4, minZ: cz - 0.25, maxZ: cz + 0.25, life: 7.5, ownerId: p.id, ownerTeam: p.team };
      this.walls.push(wall);
      sound.playAbility('smoke');
      return;
    }

    // SOVA
    if (abId === 'hunters_fury') {
      p.huntersFuryShots = 2; // 1st fires now, 2 more available with X
      p.huntersFuryTimer = 7.5;
      this.fireHuntersFuryBeam(p);
      return;
    }

    // HUSH
    if (abId === 'flow') {
      p.flowAnchor = { x: p.x, y: p.y, z: p.z };
      p.flowTimer = 12.0;
      sound.playAbility('telekinesis');
      this.ui.showBanner('흐름 닻 설치', '[C]를 다시 누르면 닻 위치로 돌진 복귀합니다', '#C084FC');
      return;
    }

    // Projectile Skills
    const speedMap = {
      cloudburst: 22,
      curveball: 18,
      hothands: 19,
      owl_drone: 14,
      shock_bolt: 30,
      recon_bolt: 30,
      flashbulb: 16,
      displacement: 24,
      suspension: 22,
    };
    const speed = speedMap[abId] || 20;
    const gravity = (abId === 'owl_drone' || abId === 'flashbulb' || abId === 'curveball' || abId === 'displacement' || abId === 'suspension') ? 0.5 : (abId === 'shock_bolt' || abId === 'recon_bolt' ? 5.5 : 13.5);

    this.projectiles.push({
      type: abId,
      owner: p,
      x: p.x + fx * 0.55,
      y: eyeY - 0.08,
      z: p.z + fz * 0.55,
      vx: fx * speed,
      vy: fy * speed + (gravity > 8 ? 2.5 : 0),
      vz: fz * speed,
      speed,
      life: abId === 'curveball' ? 0.55 : abId === 'flashbulb' ? 0.95 : abId === 'owl_drone' ? 3.4 : 2.8,
      gravity,
      color: abId === 'curveball' || abId === 'hothands' ? '#FB923C' : (abId === 'flashbulb' || abId === 'displacement' || abId === 'suspension') ? '#C084FC' : '#38BDF8',
      radius: abId === 'suspension' ? 0.24 : 0.14,
    });
    sound.playAbility(abId === 'curveball' || abId === 'flashbulb' ? 'flash' : abId === 'displacement' || abId === 'suspension' ? 'telekinesis' : 'smoke');
  }

  fireHuntersFuryBeam(p) {
    const eyeY = p.y + GAME_CONFIG.EYE_OFFSET;
    const fx = -Math.sin(p.yaw) * Math.cos(p.pitch);
    const fy = Math.sin(p.pitch);
    const fz = -Math.cos(p.yaw) * Math.cos(p.pitch);
    const len = 95;
    sound.playAbility('ult');
    this.tracers.push({
      x1: p.x + fx * 0.6, y1: eyeY - 0.1, z1: p.z + fz * 0.6,
      x2: p.x + fx * len, y2: eyeY + fy * len, z2: p.z + fz * len,
      life: 0.45, maxLife: 0.45,
      rgb: [0.25, 0.78, 1.0],
      thick: 0.34,
    });

    // Wall-piercing cylinder distance check against all enemies!
    for (const a of this.actors) {
      if (!a.alive || a.team === p.team) continue;
      const cx = a.x - p.x, cy = (a.y + 0.9) - eyeY, cz = a.z - p.z;
      const proj = cx * fx + cy * fy + cz * fz;
      if (proj < 0 || proj > len) continue;
      const perpSq = (cx - fx * proj) ** 2 + (cy - fy * proj) ** 2 + (cz - fz * proj) ** 2;
      if (perpSq <= 1.35 * 1.35) {
        a.revealedTimer = 3.5;
        this.applyDamage(p, a, 80, false, 'hunters_fury');
      }
    }
    if (p.huntersFuryShots > 0) {
      this.ui.showBanner(`사냥꾼의 분노 (${p.huntersFuryShots}발 남음)`, '[X] 재사용으로 추가 발사', '#38BDF8');
    }
  }

  detonateProjectile(pr) {
    if (pr.type === 'curveball' || pr.type === 'flashbulb') {
      sound.playAbility('flash');
      this.spawnParticles(pr.x, pr.y, pr.z, [1.0, 0.96, 0.75], 14);
      for (const a of this.actors) {
        if (!a.alive) continue;
        const eyeY = a.y + GAME_CONFIG.EYE_OFFSET;
        const dx = pr.x - a.x, dy = pr.y - eyeY, dz = pr.z - a.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 25) continue;
        const los = raycastMap(a.x, eyeY, a.z, dx / dist, dy / dist, dz / dist, dist);
        if (los && los.dist < dist - 0.3) continue;
        const fx = -Math.sin(a.yaw) * Math.cos(a.pitch), fy = Math.sin(a.pitch), fz = -Math.cos(a.yaw) * Math.cos(a.pitch);
        const dot = (dx * fx + dy * fy + dz * fz) / dist;
        if (dot > 0.22) a.flashedTimer = Math.max(a.flashedTimer, 1.9 * Math.min(1, dot + 0.25));
      }
    } else if (pr.type === 'cloudburst') {
      this.smokes.push({ x: pr.x, y: Math.max(1.5, pr.y), z: pr.z, radius: 2.6, life: 5.5, maxLife: 5.5, rgb: [0.75, 0.85, 0.95] });
      sound.playAbility('smoke');
    } else if (pr.type === 'hothands') {
      this.mollies.push({ type: 'fire', x: pr.x, z: pr.z, radius: 3.1, life: 4.5, maxLife: 4.5, dps: 42, owner: pr.owner });
    } else if (pr.type === 'shock_bolt') {
      sound.playAbility('shock');
      this.spawnParticles(pr.x, pr.y, pr.z, [0.3, 0.8, 1.0], 18);
      for (const a of this.actors) {
        if (!a.alive || a.team === pr.owner.team) continue;
        const d = Math.hypot(a.x - pr.x, (a.y + 0.9) - pr.y, a.z - pr.z);
        if (d < 4.5) {
          const dmg = Math.round(75 * (1 - d / 5.2));
          this.applyDamage(pr.owner, a, Math.max(15, dmg), false, 'shock_bolt');
        }
      }
    } else if (pr.type === 'recon_bolt') {
      sound.playAbility('ult');
      let count = 0;
      for (const a of this.actors) {
        if (!a.alive || a.team === pr.owner.team) continue;
        const dx = a.x - pr.x, dy = (a.y + 1.1) - pr.y, dz = a.z - pr.z;
        const dist = Math.hypot(dx, dy, dz);
        if (dist > 28) continue;
        const los = raycastMap(pr.x, pr.y, pr.z, dx / dist, dy / dist, dz / dist, dist);
        if (!los || los.dist >= dist - 0.4) { a.revealedTimer = 4.5; count++; }
      }
      if (pr.owner.isLocalPlayer) this.ui.showBanner('정찰 파동', count > 0 ? `${count}명의 적이 탐지되었습니다!` : '탐지된 적 없음', '#38BDF8');
    } else if (pr.type === 'displacement') {
      sound.playAbility('telekinesis');
      this.spawnParticles(pr.x, pr.y, pr.z, [0.75, 0.45, 1.0], 18);
      for (const a of this.actors) {
        if (!a.alive || a.team === pr.owner.team) continue;
        const dx = pr.x - a.x, dz = pr.z - a.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 6.0) {
          // Pull toward vortex center & concuss
          a.x += dx * 0.55;
          a.z += dz * 0.55;
          a.concussTimer = 3.0;
        }
      }
    } else if (pr.type === 'suspension') {
      sound.playAbility('telekinesis');
      this.mollies.push({ type: 'suspension', x: pr.x, z: pr.z, radius: 5.2, life: 3.4, maxLife: 3.4, owner: pr.owner });
      for (const a of this.actors) {
        if (!a.alive || a.team === pr.owner.team) continue;
        if (Math.hypot(a.x - pr.x, a.z - pr.z) <= 5.2) {
          a.suspendedTimer = 3.2;
        }
      }
    }
  }

  spawnParticles(x, y, z, rgb, count) {
    for (let i = 0; i < count; i++) {
      this.particles.push({
        x, y, z,
        vx: (Math.random() - 0.5) * 5,
        vy: Math.random() * 4 + 1,
        vz: (Math.random() - 0.5) * 5,
        r: rgb[0], g: rgb[1], b: rgb[2],
        size: 0.06 + Math.random() * 0.06,
        life: 0.25 + Math.random() * 0.22,
        maxLife: 0.47,
      });
    }
  }

  completeSpikePlant(planter) {
    const zone = getPlantZoneAt(planter.x, planter.z);
    planter.hasSpike = false;
    this.spike.state = 'planted';
    this.spike.carrierId = null;
    this.spike.x = planter.x; this.spike.y = 0; this.spike.z = planter.z;
    this.spike.site = zone ? zone.id : 'SITE';
    this.spike.detonateTimer = GAME_CONFIG.SPIKE_DETONATE_TIME;
    this.spike.beepTimer = 0;
    this.spike.defuseProgress = 0;
    this.spike.halfDefused = false;
    planter.credits = Math.min(ECONOMY.MAX_CREDITS, planter.credits + ECONOMY.PLANT_REWARD);
    if (planter.isLocalPlayer) planter.ultPoints = Math.min(planter.maxUltPoints, planter.ultPoints + 1);
    sound.playSpikePlant();
    this.ui.showBanner(`스파이크 설치됨 (${this.spike.site} SITE)`, '40초 후 폭발합니다!', '#FF4655');
  }

  completeSpikeDefuse(defuser) {
    if (defuser.isLocalPlayer) defuser.ultPoints = Math.min(defuser.maxUltPoints, defuser.ultPoints + 1);
    this.endRound('defend', '스파이크 해체 완료!');
  }

  checkRoundWinCondition() {
    if (this.phase !== 'COMBAT') return;
    const aliveAtk = this.actors.some((a) => a.alive && a.team === 'attack');
    const aliveDef = this.actors.some((a) => a.alive && a.team === 'defend');
    if (!aliveDef) this.endRound('attack', '적 섬멸 완료');
    else if (!aliveAtk && this.spike.state !== 'planted') this.endRound('defend', '공격팀 전멸');
  }

  endRound(winningTeam, reason) {
    if (this.phase === 'ROUND_END' || this.phase === 'MATCH_END') return;
    this.phase = 'ROUND_END';
    this.phaseTimer = GAME_CONFIG.ROUND_END_TIME;

    if (winningTeam === 'attack') {
      this.scoreAttack++;
      this.lossStreak.attack = 0;
      this.lossStreak.defend = Math.min(3, this.lossStreak.defend + 1);
    } else {
      this.scoreDefend++;
      this.lossStreak.defend = 0;
      this.lossStreak.attack = Math.min(3, this.lossStreak.attack + 1);
    }

    for (const a of this.actors) {
      if (a.team === winningTeam) {
        a.credits = Math.min(ECONOMY.MAX_CREDITS, a.credits + ECONOMY.WIN_REWARD);
      } else {
        const bonus = ECONOMY.LOSS_BASE + this.lossStreak[a.team] * ECONOMY.LOSS_STREAK_BONUS;
        a.credits = Math.min(ECONOMY.MAX_CREDITS, a.credits + bonus);
      }
      if (!a.alive) { a.weaponPrimary = null; a.armor = 0; a.maxArmor = 0; }
    }

    const playerWon = winningTeam === this.player.team;
    this.ui.showBanner(playerWon ? '라운드 승리!' : '라운드 패배', reason, playerWon ? '#00F5D4' : '#FF4655');

    if (this.scoreAttack >= GAME_CONFIG.ROUND_WIN_TARGET || this.scoreDefend >= GAME_CONFIG.ROUND_WIN_TARGET) {
      this.phase = 'MATCH_END';
      this.phaseTimer = 999;
      document.exitPointerLock?.();
      const matchWinner = this.scoreAttack >= GAME_CONFIG.ROUND_WIN_TARGET ? 'attack' : 'defend';
      this.ui.showMatchEnd(this, matchWinner === this.player.team);
    }
  }

  loop(now) {
    const dt = Math.min(0.05, (now - this.lastFrame) / 1000);
    this.lastFrame = now;
    this.time += dt;
    if (this.phase !== 'MENU' && this.phase !== 'MATCH_END') this.update(dt);
    this.renderFrame();
    requestAnimationFrame((t) => this.loop(t));
  }

  update(dt) {
    if (this.phase === 'BUY') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) this.beginCombatPhase();
    } else if (this.phase === 'COMBAT') {
      if (this.spike.state === 'planted') {
        this.spike.detonateTimer -= dt;
        const progress = 1 - clamp(this.spike.detonateTimer / GAME_CONFIG.SPIKE_DETONATE_TIME, 0, 1);
        this.spike.beepRate = 1.0 + progress * 6.5;
        this.spike.beepTimer -= dt;
        if (this.spike.beepTimer <= 0) {
          this.spike.beepTimer = 1 / this.spike.beepRate;
          sound.playSpikeBeep(this.spike.detonateTimer < 10);
        }
        if (this.spike.detonateTimer <= 0) {
          this.spawnParticles(this.spike.x, 1.0, this.spike.z, [1.0, 0.3, 0.1], 30);
          this.endRound('attack', '스파이크 폭발!');
        }
      } else {
        this.phaseTimer -= dt;
        if (this.phaseTimer <= 0) this.endRound('defend', '제한 시간 종료');
      }
    } else if (this.phase === 'ROUND_END') {
      this.phaseTimer -= dt;
      if (this.phaseTimer <= 0) this.startNextRound();
    }

    this.updatePlayer(dt);

    for (const a of this.actors) {
      if (a.isLocalPlayer) continue;
      updateBotAI(a, dt, this, (bot, aimErr) => {
        const w = WEAPONS[bot.weaponId];
        bot.fireCooldown = 1 / w.fireRate;
        this.fireSingleShot(bot, w, aimErr);
      });
    }

    // Spike pickup (Hush telekinesis picks up from 12m!)
    if (this.spike.state === 'dropped') {
      for (const a of this.actors) {
        if (!a.alive || a.team !== 'attack') continue;
        const pickupRange = (a.isLocalPlayer && a.agentId === 'hush') ? 12.0 : 1.35;
        if (Math.hypot(a.x - this.spike.x, a.z - this.spike.z) < pickupRange) {
          a.hasSpike = true;
          this.spike.state = 'carried';
          this.spike.carrierId = a.id;
          if (a.isLocalPlayer && a.agentId === 'hush' && Math.hypot(a.x - this.spike.x, a.z - this.spike.z) > 2.0) {
            sound.playAbility('telekinesis');
          }
          break;
        }
      }
    } else if (this.spike.state === 'carried') {
      const carrier = this.actors.find((a) => a.id === this.spike.carrierId);
      if (carrier) { this.spike.x = carrier.x; this.spike.y = carrier.y; this.spike.z = carrier.z; }
    }

    // Projectiles update (including Curveball lateral curve, Hush Flashbulb crosshair homing, Sova Owl Drone scan!)
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const pr = this.projectiles[i];
      pr.life -= dt;

      if (pr.type === 'curveball') {
        // Gentle lateral curve like Phoenix Curveball
        const rx = Math.cos(pr.owner.yaw), rz = -Math.sin(pr.owner.yaw);
        pr.vx += rx * 28 * dt;
        pr.vz += rz * 28 * dt;
      } else if (pr.type === 'flashbulb' && pr.owner.isLocalPlayer) {
        // Steer toward Hush's live crosshair direction!
        const fx = -Math.sin(pr.owner.yaw) * Math.cos(pr.owner.pitch);
        const fy = Math.sin(pr.owner.pitch);
        const fz = -Math.cos(pr.owner.yaw) * Math.cos(pr.owner.pitch);
        pr.vx += (fx * pr.speed - pr.vx) * Math.min(1, 7 * dt);
        pr.vy += (fy * pr.speed - pr.vy) * Math.min(1, 7 * dt);
        pr.vz += (fz * pr.speed - pr.vz) * Math.min(1, 7 * dt);
      } else if (pr.type === 'owl_drone') {
        // Sova Owl Drone scans enemies within 16m along flight
        for (const a of this.actors) {
          if (!a.alive || a.team === pr.owner.team) continue;
          const dist = Math.hypot(a.x - pr.x, (a.y + 1.1) - pr.y, a.z - pr.z);
          if (dist < 16) a.revealedTimer = Math.max(a.revealedTimer, 2.5);
        }
      }

      pr.vy -= pr.gravity * dt;
      const speed = Math.hypot(pr.vx, pr.vy, pr.vz);
      const stepDist = speed * dt;
      if (stepDist > 1e-4) {
        const hit = raycastMap(pr.x, pr.y, pr.z, pr.vx / speed, pr.vy / speed, pr.vz / speed, stepDist);
        if (hit) {
          pr.x = hit.x + hit.nx * 0.12;
          pr.y = hit.y + hit.ny * 0.12;
          pr.z = hit.z + hit.nz * 0.12;
          if (pr.type === 'curveball' || pr.type === 'flashbulb' || pr.type === 'owl_drone') {
            const dot = pr.vx * hit.nx + pr.vy * hit.ny + pr.vz * hit.nz;
            pr.vx = (pr.vx - 2 * dot * hit.nx) * 0.65;
            pr.vy = (pr.vy - 2 * dot * hit.ny) * 0.65;
            pr.vz = (pr.vz - 2 * dot * hit.nz) * 0.65;
          } else {
            this.detonateProjectile(pr);
            this.projectiles.splice(i, 1);
            continue;
          }
        }
      }
      pr.x += pr.vx * dt; pr.y += pr.vy * dt; pr.z += pr.vz * dt;
      if (pr.life <= 0) {
        if (pr.type !== 'owl_drone') this.detonateProjectile(pr);
        this.projectiles.splice(i, 1);
      }
    }

    this.smokes = this.smokes.filter((s) => (s.life -= dt) > 0);
    this.walls = this.walls.filter((w) => (w.life -= dt) > 0);
    this.tracers = this.tracers.filter((t) => (t.life -= dt) > 0);
    this.finishers = this.finishers.filter((f) => (f.life -= dt) > 0);
    this.pings = this.pings.filter((pg) => (pg.life -= dt) > 0);
    this.killfeed = this.killfeed.filter((k) => (k.timer -= dt) > 0);

    for (let i = this.mollies.length - 1; i >= 0; i--) {
      const m = this.mollies[i];
      m.life -= dt;
      for (const a of this.actors) {
        if (!a.alive) continue;
        if (m.type === 'fire' && a.y <= 1.5 && Math.hypot(a.x - m.x, a.z - m.z) <= m.radius) {
          if (a.id === m.owner.id && m.owner.agentId === 'phoenix') {
            a.hp = Math.min(a.maxHp, a.hp + 20 * dt);
          } else if (a.team !== m.owner.team) {
            this.applyContinuousDamage(m.owner, a, m.dps * dt, 'hothands');
          }
        }
      }
      if (m.life <= 0) this.mollies.splice(i, 1);
    }

    for (const w of this.walls) {
      for (const a of this.actors) {
        if (!a.alive || a.y >= w.maxY) continue;
        if (a.x >= w.minX - 0.4 && a.x <= w.maxX + 0.4 && a.z >= w.minZ - 0.4 && a.z <= w.maxZ + 0.4) {
          if (a.id === w.ownerId && this.player.agentId === 'phoenix') {
            a.hp = Math.min(a.maxHp, a.hp + 15 * dt);
          } else if (a.team !== w.ownerTeam) {
            const owner = this.actors.find((o) => o.id === w.ownerId);
            this.applyContinuousDamage(owner, a, 35 * dt, 'blaze');
          }
        }
      }
    }

    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      pt.vy -= 12 * dt;
      pt.x += pt.vx * dt;
      pt.y = Math.max(0.02, pt.y + pt.vy * dt);
      pt.z += pt.vz * dt;
      if (pt.life <= 0) this.particles.splice(i, 1);
    }

    if (this.hitmarkerTimer > 0) this.hitmarkerTimer -= dt;
    if (this.damageFlashTimer > 0) this.damageFlashTimer -= dt;
    if (this.killBannerTimer > 0) this.killBannerTimer -= dt;

    this.ui.updateHud(this);
    this.drawMinimap();
  }

  applyContinuousDamage(owner, victim, dmg, srcId) {
    victim._dotBuffer = (victim._dotBuffer || 0) + dmg;
    if (victim._dotBuffer >= 4) {
      const whole = Math.floor(victim._dotBuffer);
      victim._dotBuffer -= whole;
      this.applyDamage(owner, victim, whole, false, srcId);
    }
  }

  updatePlayer(dt) {
    const p = this.player;
    if (!p.alive) return;

    const w = WEAPONS[p.weaponId];

    if (p.equipTimer > 0) p.equipTimer = Math.max(0, p.equipTimer - dt);
    if (p.fireCooldown > 0) p.fireCooldown -= dt;
    if (p.flashedTimer > 0) p.flashedTimer = Math.max(0, p.flashedTimer - dt);
    if (p.flowTimer > 0) {
      p.flowTimer -= dt;
      if (p.flowTimer <= 0) p.flowAnchor = null;
    }
    if (p.huntersFuryTimer > 0) {
      p.huntersFuryTimer -= dt;
      if (p.huntersFuryTimer <= 0) p.huntersFuryShots = 0;
    }
    if (p.agentId === 'sova' && p.abilities.E <= 0 && this.phase === 'COMBAT') {
      p.reconRechargeTimer += dt;
      if (p.reconRechargeTimer >= 22) { p.abilities.E = 1; p.reconRechargeTimer = 0; }
    }
    if (p.ultTimer > 0) {
      p.ultTimer -= dt;
      if (p.ultTimer <= 0 && p.ultAnchor) {
        p.x = p.ultAnchor.x; p.y = p.ultAnchor.y; p.z = p.ultAnchor.z;
        p.hp = 100;
        p.ultAnchor = null;
        sound.playAbility('ult');
      }
    }
    if (p.viewmodelKick > 0) p.viewmodelKick = Math.max(0, p.viewmodelKick - dt * 8);
    if (p.muzzleFlash > 0) p.muzzleFlash = Math.max(0, p.muzzleFlash - dt);
    if (p.meleeAnim > 0) p.meleeAnim = Math.max(0, p.meleeAnim - dt);

    const rec = w.recoilRecovery || 8;
    p.recoilPitch = Math.max(0, p.recoilPitch - rec * 0.025 * dt);
    p.recoilYaw *= Math.max(0, 1 - rec * dt);
    p.spreadBloom = Math.max(0, p.spreadBloom - rec * 0.015 * dt);

    if (p.reloadTimer > 0) {
      p.reloadTimer -= dt;
      if (p.reloadTimer <= 0) {
        const need = w.magSize - p.ammo;
        const take = Math.min(need, p.reserve);
        p.ammo += take;
        p.reserve -= take;
      }
    }

    if (this.mouseDown && w.auto && !this.buyMenuOpen && !this.pauseMenuOpen) {
      this.tryPlayerShoot(false);
    }

    const holdingAction = this.keys.has('Digit4') || this.keys.has('KeyF');
    let busyWithSpike = false;
    if (this.phase === 'COMBAT' && holdingAction && !this.buyMenuOpen) {
      if (p.team === 'attack' && p.hasSpike && this.spike.state === 'carried' && getPlantZoneAt(p.x, p.z)) {
        busyWithSpike = true;
        this.spike.plantProgress += dt;
        if (this.spike.plantProgress >= GAME_CONFIG.SPIKE_PLANT_TIME) this.completeSpikePlant(p);
      } else if (p.team === 'defend' && this.spike.state === 'planted' && Math.hypot(p.x - this.spike.x, p.z - this.spike.z) < 2.2) {
        busyWithSpike = true;
        this.spike.defuseProgress += dt;
        if (this.spike.defuseProgress >= GAME_CONFIG.SPIKE_DEFUSE_TIME * 0.5 && !this.spike.halfDefused) this.spike.halfDefused = true;
        if (this.spike.defuseProgress >= GAME_CONFIG.SPIKE_DEFUSE_TIME) this.completeSpikeDefuse(p);
      }
    }
    if (!busyWithSpike) {
      if (this.spike.state === 'carried') this.spike.plantProgress = 0;
      if (this.spike.state === 'planted' && !this.actors.some((a) => a.isDefusing)) {
        this.spike.defuseProgress = this.spike.halfDefused ? GAME_CONFIG.SPIKE_DEFUSE_TIME * 0.5 : 0;
      }
    }

    // Crouch = Ctrl (primary) or V (secondary)
    p.crouching = this.keys.has('ControlLeft') || this.keys.has('ControlRight') || this.keys.has('KeyV');
    // Slow Walk = Shift
    const walking = this.keys.has('ShiftLeft') || this.keys.has('ShiftRight');

    if (p.dashTimer > 0) {
      p.dashTimer -= dt;
      p.vx = p.dashDirX * 19.5;
      p.vz = p.dashDirZ * 19.5;
    } else if (busyWithSpike || this.buyMenuOpen || this.pauseMenuOpen) {
      p.vx = 0; p.vz = 0;
    } else {
      let mx = 0, mz = 0;
      const fx = -Math.sin(p.yaw), fz = -Math.cos(p.yaw);
      const rx = Math.cos(p.yaw), rz = -Math.sin(p.yaw);
      if (this.keys.has('KeyW')) { mx += fx; mz += fz; }
      if (this.keys.has('KeyS')) { mx -= fx; mz -= fz; }
      if (this.keys.has('KeyD')) { mx += rx; mz += rz; }
      if (this.keys.has('KeyA')) { mx -= rx; mz -= rz; }
      const len = Math.hypot(mx, mz);
      if (len > 0) { mx /= len; mz /= len; }

      let spd = GAME_CONFIG.BASE_MOVE_SPEED * (w.moveMult || 1.0);
      if (p.crouching) spd *= GAME_CONFIG.CROUCH_SPEED_MULT;
      else if (walking) spd *= GAME_CONFIG.WALK_SPEED_MULT;
      if (p.isAds) spd *= 0.76;

      p.vx = mx * spd;
      p.vz = mz * spd;

      if (this.keys.has('Space') && p.grounded) {
        p.vy = GAME_CONFIG.JUMP_VELOCITY;
        p.grounded = false;
        sound.playJump();
      }
    }

    p.vy -= GAME_CONFIG.GRAVITY * dt;
    // Jett passive glide when holding Space mid-air
    if (p.agentId === 'jett' && !p.grounded && this.keys.has('Space') && p.vy < -1.8) {
      p.vy = -1.8;
    }

    p.wasGrounded = p.grounded;
    const pos = { x: p.x, y: p.y, z: p.z };
    const vel = { x: p.vx, y: p.vy, z: p.vz };
    const h = p.crouching ? GAME_CONFIG.CROUCH_HEIGHT : GAME_CONFIG.PLAYER_HEIGHT;
    p.grounded = moveActor(pos, vel, GAME_CONFIG.PLAYER_RADIUS, h, dt, this.phase === 'BUY');
    p.x = pos.x; p.y = pos.y; p.z = pos.z; p.vy = vel.y;
    p.speed = Math.hypot(p.vx, p.vz);

    if (!p.wasGrounded && p.grounded) sound.playLand();

    if (p.grounded && p.speed > 3.6 && !walking && !p.crouching) {
      this.stepTimer -= dt;
      if (this.stepTimer <= 0) {
        this.stepTimer = 0.36;
        sound.playStep();
      }
    }
  }

  renderFrame() {
    let camActor = this.player;
    if (this.player && !this.player.alive) {
      const aliveAllies = this.actors.filter((a) => a.alive && a.team === this.player.team && !a.isLocalPlayer);
      if (aliveAllies.length > 0) camActor = aliveAllies[this.spectateIndex % aliveAllies.length];
    }

    const active = camActor || { x: 0, y: 0, z: 25, yaw: 0, pitch: 0, crouching: false };
    const eyeOff = active.crouching ? GAME_CONFIG.CROUCH_EYE_OFFSET : GAME_CONFIG.EYE_OFFSET;
    const w = this.player ? WEAPONS[this.player.weaponId] : null;
    const isScoped = !!(this.player && this.player.alive && this.player.isAds && w && w.hasScope);
    const zoom = (this.player && this.player.alive && this.player.isAds && w && w.adsZoom) ? w.adsZoom : 1;

    this.renderer.render({
      cam: {
        x: active.x,
        y: active.y + eyeOff,
        z: active.z,
        yaw: active.yaw + (active.isLocalPlayer ? active.recoilYaw * 0.5 : 0),
        pitch: active.pitch + (active.isLocalPlayer ? active.recoilPitch * 0.85 : 0),
        fov: 78 / zoom,
      },
      actors: this.actors,
      player: this.player,
      isScoped,
      phase: this.phase,
      smokes: this.smokes,
      mollies: this.mollies,
      walls: this.walls,
      projectiles: this.projectiles,
      tracers: this.tracers,
      particles: this.particles,
      finishers: this.finishers,
      pings: this.pings,
      spike: this.spike,
      time: this.time,
    });
  }

  drawMinimap() {
    const ctx = this.minimapCtx;
    const size = this.minimapCanvas.width;
    ctx.clearRect(0, 0, size, size);

    const toMX = (x) => ((x - MAP_BOUNDS.minX) / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX)) * size;
    const toMZ = (z) => ((z - MAP_BOUNDS.minZ) / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ)) * size;
    const scaleX = size / (MAP_BOUNDS.maxX - MAP_BOUNDS.minX);
    const scaleZ = size / (MAP_BOUNDS.maxZ - MAP_BOUNDS.minZ);

    ctx.fillStyle = 'rgba(15, 22, 32, 0.88)';
    ctx.fillRect(0, 0, size, size);

    for (const pz of PLANT_ZONES) {
      ctx.fillStyle = pz.id === 'A' ? 'rgba(0, 245, 212, 0.22)' : 'rgba(251, 146, 60, 0.22)';
      ctx.fillRect(toMX(pz.minX), toMZ(pz.minZ), (pz.maxX - pz.minX) * scaleX, (pz.maxZ - pz.minZ) * scaleZ);
      ctx.fillStyle = pz.id === 'A' ? '#00F5D4' : '#FB923C';
      ctx.font = 'bold 13px sans-serif';
      ctx.fillText(pz.id, toMX(pz.cx) - 4, toMZ(pz.cz) + 5);
    }

    for (const b of MAP_BOXES) {
      ctx.fillStyle = b.tag === 'platform' || b.tag === 'ramp' ? '#64748B' : (b.tag === 'crate' || b.tag === 'radianite' ? '#2A7B67' : '#475569');
      ctx.fillRect(toMX(b.minX), toMZ(b.minZ), (b.maxX - b.minX) * scaleX, (b.maxZ - b.minZ) * scaleZ);
    }

    for (const sm of this.smokes) {
      ctx.beginPath();
      ctx.arc(toMX(sm.x), toMZ(sm.z), sm.radius * scaleX, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(180, 200, 225, 0.55)';
      ctx.fill();
    }

    // Pings on minimap
    for (const pg of this.pings) {
      ctx.fillStyle = '#FACC15';
      ctx.beginPath();
      ctx.arc(toMX(pg.x), toMZ(pg.z), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (this.spike.state === 'dropped' || this.spike.state === 'planted') {
      ctx.fillStyle = this.spike.state === 'planted' ? '#FF4655' : '#FACC15';
      ctx.beginPath();
      ctx.arc(toMX(this.spike.x), toMZ(this.spike.z), 4.5, 0, Math.PI * 2);
      ctx.fill();
    }

    if (!this.player) return;

    if (this.player.alive) {
      const px = toMX(this.player.x), pz = toMZ(this.player.z);
      const ang = -this.player.yaw - Math.PI * 0.5;
      ctx.fillStyle = 'rgba(0, 245, 212, 0.16)';
      ctx.beginPath();
      ctx.moveTo(px, pz);
      ctx.arc(px, pz, 28, ang - 0.55, ang + 0.55);
      ctx.closePath();
      ctx.fill();
    }

    for (const a of this.actors) {
      if (!a.alive) continue;
      if (a.isEnemy) {
        let visible = a.revealedTimer > 0;
        if (!visible) {
          for (const ally of this.actors) {
            if (!ally.alive || ally.team !== this.player.team) continue;
            const dx = a.x - ally.x, dz = a.z - ally.z;
            const dist = Math.hypot(dx, dz);
            if (dist < 42) {
              const los = raycastMap(ally.x, ally.y + 1.4, ally.z, dx / dist, 0, dz / dist, dist, { smokes: this.smokes, opaqueWalls: this.walls });
              if (!los || los.dist >= dist - 0.4) { visible = true; break; }
            }
          }
        }
        if (!visible) continue;
      }

      const ax = toMX(a.x), az = toMZ(a.z);
      ctx.beginPath();
      ctx.arc(ax, az, a.isLocalPlayer ? 4.5 : 3.5, 0, Math.PI * 2);
      ctx.fillStyle = a.isLocalPlayer ? '#FACC15' : (a.isEnemy ? '#FF4655' : '#00F5D4');
      ctx.fill();
      ctx.strokeStyle = '#0F172A';
      ctx.lineWidth = 1.2;
      ctx.stroke();
    }
  }
}
