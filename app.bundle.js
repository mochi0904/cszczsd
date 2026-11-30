// Auto-bundled classic script for file:// and http:// compatibility
(function() {
'use strict';

// === data.js ===
// Core game data: weapons, skins, 4 authentic agents (Jett/Phoenix/Sova/Hush), economy, and constants

const GAME_CONFIG = {
  ROUND_WIN_TARGET: 5,
  HALFTIME_ROUND: 4,
  BUY_PHASE_TIME: 15,
  ROUND_TIME: 100,
  SPIKE_PLANT_TIME: 3.5,
  SPIKE_DEFUSE_TIME: 6.0,
  SPIKE_DETONATE_TIME: 40.0,
  ROUND_END_TIME: 4.5,
  ENEMY_COUNT: 4,
  PLAYER_HEIGHT: 1.72,
  CROUCH_HEIGHT: 1.15,
  EYE_OFFSET: 1.56,
  CROUCH_EYE_OFFSET: 1.02,
  PLAYER_RADIUS: 0.36,
  GRAVITY: 22.0,
  JUMP_VELOCITY: 7.4,
  BASE_MOVE_SPEED: 5.5,
  WALK_SPEED_MULT: 0.56,
  CROUCH_SPEED_MULT: 0.52,
};

const ECONOMY = {
  START_CREDITS: 800,
  HALFTIME_CREDITS: 800,
  MAX_CREDITS: 9000,
  WIN_REWARD: 3000,
  LOSS_BASE: 1900,
  LOSS_STREAK_BONUS: 500,
  KILL_REWARD: 200,
  PLANT_REWARD: 300,
  LIGHT_SHIELD_COST: 400,
  HEAVY_SHIELD_COST: 1000,
};

const GUN_SKINS = {
  default: {
    id: 'default',
    name: '기본 (Default)',
    desc: '표준 전술 도색 무기',
    cost: 0,
    badge: 'FREE',
  },
  prime: {
    id: 'prime',
    name: '프라임 (Prime)',
    desc: '골드·화이트·퍼플 메탈릭 + 시안 에너지 코어 + 프라임 피니셔 & 사운드',
    cost: 0,
    badge: 'FREE // EXCLUSIVE',
  },
};

const KNIFE_SKINS = {
  default: {
    id: 'default',
    name: '기본 전술 단검',
    desc: '표준 전술 근접 단검',
    cost: 0,
  },
  prime_karambit: {
    id: 'prime_karambit',
    name: '프라임 카람빗',
    desc: '시안 에너지 곡선 날과 골드 링이 장착된 프라임 2.0 카람빗',
    cost: 0,
  },
  prime_axe: {
    id: 'prime_axe',
    name: '프라임 액스',
    desc: '골드/퍼플 바디와 빛나는 에너지 날을 지닌 프라임 도끼',
    cost: 0,
  },
};

const WEAPONS = {
  knife: {
    id: 'knife',
    name: '근접 무기',
    enName: 'MELEE',
    slot: 3,
    cost: 0,
    type: 'melee',
    auto: false,
    equipTime: 0.32,
    fireRate: 1.8,
    damage: { head: 75, body: 50, leg: 50 },
    range: 2.35,
    moveMult: 1.16,
    magSize: 0,
    reserveSize: 0,
    reloadTime: 0,
    baseSpread: 0,
    moveSpread: 0,
    jumpSpread: 0,
    recoilPitch: 0,
    recoilYaw: 0,
    color: '#00F5D4',
  },
  classic: {
    id: 'classic',
    name: '클래식',
    enName: 'CLASSIC',
    slot: 2,
    cost: 0,
    type: 'sidearm',
    auto: false,
    hasBurst: true,
    equipTime: 0.35,
    fireRate: 6.75,
    damage: { head: 78, body: 26, leg: 22 },
    falloffDist: 30,
    falloffMult: 0.85,
    range: 120,
    moveMult: 1.0,
    magSize: 12,
    reserveSize: 36,
    reloadTime: 1.75,
    baseSpread: 0.004,
    moveSpread: 0.032,
    jumpSpread: 0.16,
    recoilPitch: 0.018,
    recoilYaw: 0.006,
    recoilRecovery: 9.0,
    color: '#94A3B8',
  },
  sheriff: {
    id: 'sheriff',
    name: '셰리프',
    enName: 'SHERIFF',
    slot: 2,
    cost: 800,
    type: 'sidearm',
    auto: false,
    equipTime: 0.42,
    fireRate: 4.0,
    damage: { head: 159, body: 55, leg: 47 },
    falloffDist: 30,
    falloffMult: 0.9,
    range: 140,
    moveMult: 0.96,
    magSize: 6,
    reserveSize: 24,
    reloadTime: 2.25,
    baseSpread: 0.002,
    moveSpread: 0.042,
    jumpSpread: 0.19,
    recoilPitch: 0.042,
    recoilYaw: 0.012,
    recoilRecovery: 6.5,
    color: '#F59E0B',
  },
  spectre: {
    id: 'spectre',
    name: '스펙터',
    enName: 'SPECTRE',
    slot: 1,
    cost: 1600,
    type: 'smg',
    auto: true,
    silenced: true,
    equipTime: 0.38,
    fireRate: 13.3,
    damage: { head: 78, body: 26, leg: 22 },
    falloffDist: 22,
    falloffMult: 0.8,
    range: 110,
    moveMult: 0.97,
    magSize: 30,
    reserveSize: 90,
    reloadTime: 2.25,
    baseSpread: 0.006,
    moveSpread: 0.022,
    jumpSpread: 0.14,
    recoilPitch: 0.013,
    recoilYaw: 0.014,
    recoilRecovery: 10.0,
    color: '#38BDF8',
  },
  vandal: {
    id: 'vandal',
    name: '밴달',
    enName: 'VANDAL',
    slot: 1,
    cost: 2900,
    type: 'rifle',
    auto: true,
    hasAds: true,
    adsZoom: 1.25,
    equipTime: 0.44,
    fireRate: 9.75,
    damage: { head: 160, body: 40, leg: 34 },
    falloffDist: 999,
    falloffMult: 1.0,
    range: 180,
    moveMult: 0.92,
    magSize: 25,
    reserveSize: 75,
    reloadTime: 2.5,
    baseSpread: 0.0022,
    moveSpread: 0.055,
    jumpSpread: 0.21,
    recoilPitch: 0.021,
    recoilYaw: 0.018,
    recoilRecovery: 8.2,
    color: '#FF4655',
  },
  phantom: {
    id: 'phantom',
    name: '팬텀',
    enName: 'PHANTOM',
    slot: 1,
    cost: 2900,
    type: 'rifle',
    auto: true,
    silenced: true,
    hasAds: true,
    adsZoom: 1.25,
    equipTime: 0.44,
    fireRate: 11.0,
    damage: { head: 156, body: 39, leg: 33 },
    falloffDist: 22,
    falloffMult: 0.88,
    range: 180,
    moveMult: 0.92,
    magSize: 30,
    reserveSize: 90,
    reloadTime: 2.5,
    baseSpread: 0.0018,
    moveSpread: 0.048,
    jumpSpread: 0.20,
    recoilPitch: 0.017,
    recoilYaw: 0.013,
    recoilRecovery: 9.2,
    color: '#A855F7',
  },
  operator: {
    id: 'operator',
    name: '오퍼레이터',
    enName: 'OPERATOR',
    slot: 1,
    cost: 4700,
    type: 'sniper',
    auto: false,
    hasScope: true,
    adsZoom: 2.6,
    equipTime: 0.58,
    fireRate: 0.72,
    damage: { head: 255, body: 150, leg: 120 },
    falloffDist: 999,
    falloffMult: 1.0,
    range: 250,
    moveMult: 0.84,
    magSize: 5,
    reserveSize: 10,
    reloadTime: 3.7,
    baseSpread: 0.045,
    scopedSpread: 0.0004,
    moveSpread: 0.095,
    jumpSpread: 0.28,
    recoilPitch: 0.065,
    recoilYaw: 0.01,
    recoilRecovery: 5.0,
    color: '#EC4899',
  },
  bladestorm: {
    id: 'bladestorm',
    name: '칼날 폭풍',
    enName: 'BLADE STORM',
    slot: 4,
    cost: 0,
    type: 'ult',
    auto: false,
    hasBurst: true,
    equipTime: 0.30,
    fireRate: 5.5,
    damage: { head: 150, body: 50, leg: 42 },
    falloffDist: 999,
    falloffMult: 1.0,
    range: 150,
    moveMult: 1.08,
    magSize: 5,
    reserveSize: 0,
    reloadTime: 0,
    baseSpread: 0.0004,
    moveSpread: 0.0004,
    jumpSpread: 0.0008, // Accurate even mid-air!
    recoilPitch: 0.004,
    recoilYaw: 0.002,
    recoilRecovery: 15.0,
    color: '#38BDF8',
  },
};

const AGENTS = {
  jett: {
    id: 'jett',
    name: '제트 (JETT)',
    role: '타격대 / DUELIST',
    color: '#38BDF8',
    accent: '#E0F2FE',
    ultPoints: 6,
    desc: '민첩한 기동성과 공중 장악력을 지닌 한국인 타격대. 연막과 상승 기류, 순풍 대시로 각을 부수고 칼날 폭풍으로 정확한 일격을 가합니다.',
    abilities: {
      C: {
        id: 'cloudburst',
        name: '연막 폭발',
        key: 'C',
        cost: 200,
        maxCharges: 2,
        startCharges: 1,
        desc: '조준 지점에 시야를 즉시 가리는 연막 구체를 투척합니다.',
      },
      Q: {
        id: 'updraft',
        name: '상승 기류',
        key: 'Q',
        cost: 150,
        maxCharges: 1,
        startCharges: 1,
        desc: '제트를 공중으로 높이 솟구치게 합니다. (체공 중 스페이스바로 활강 가능)',
      },
      E: {
        id: 'tailwind',
        name: '순풍',
        key: 'E',
        cost: 0,
        maxCharges: 1,
        startCharges: 1,
        rechargeKills: 2,
        desc: '이동 방향으로 순식간에 고속 대시합니다. 2킬 달성 시 재충전됩니다.',
      },
      X: {
        id: 'bladestorm',
        name: '칼날 폭풍',
        key: 'X',
        cost: 0,
        desc: '점프/이동 중에도 100% 정확한 투척용 단검 5개를 장착합니다. 우클릭으로 일제 투척, 킬 달성 시 초기화.',
      },
    },
  },
  phoenix: {
    id: 'phoenix',
    name: '피닉스 (PHOENIX)',
    role: '타격대 / DUELIST',
    color: '#FB923C',
    accent: '#FF4655',
    ultPoints: 6,
    desc: '화염으로 시야를 가리고 자가 치유까지 가능한 타격대. 커브볼 섬광으로 진입하고 역습으로 부담 없이 교전을 엽니다.',
    abilities: {
      C: {
        id: 'blaze_wall',
        name: '불길',
        key: 'C',
        cost: 150,
        maxCharges: 1,
        startCharges: 1,
        desc: '전방에 불꽃 장벽을 세워 시야를 차단하고 통과하는 적에게 화염 피해를 입힙니다.',
      },
      Q: {
        id: 'curveball',
        name: '커브볼',
        key: 'Q',
        cost: 250,
        maxCharges: 2,
        startCharges: 1,
        desc: '전방으로 휘어지며 빠르게 폭발하는 화염 섬광구를 던집니다. (좌클릭/우클릭 커브)',
      },
      E: {
        id: 'hothands',
        name: '뜨거운 손',
        key: 'E',
        cost: 0,
        maxCharges: 1,
        startCharges: 1,
        rechargeKills: 2,
        desc: '화염 구체를 던져 바닥에 불길을 만듭니다. 적은 피해를 입고 피닉스는 치유됩니다.',
      },
      X: {
        id: 'run_it_back',
        name: '역습',
        key: 'X',
        cost: 0,
        desc: '현재 위치에 표식을 남깁니다. 지속시간 내 사망하거나 종료 시 표식 위치로 체력 100으로 복귀합니다.',
      },
    },
  },
  sova: {
    id: 'sova',
    name: '소바 (SOVA)',
    role: '척후대 / INITIATOR',
    color: '#60A5FA',
    accent: '#38BDF8',
    ultPoints: 6,
    desc: '정교한 정찰과 원거리 압박에 특화된 척후대. 올빼미 드론과 정찰 화살로 적 위치를 파악하고 사냥꾼의 분노로 벽 너머를 관통합니다.',
    abilities: {
      C: {
        id: 'owl_drone',
        name: '올빼미 드론',
        key: 'C',
        cost: 300,
        maxCharges: 1,
        startCharges: 1,
        desc: '전방으로 정찰 드론을 날려 경로상의 적들을 실시간 탐지하고 위치 표식을 남깁니다.',
      },
      Q: {
        id: 'shock_bolt',
        name: '충격 화살',
        key: 'Q',
        cost: 150,
        maxCharges: 2,
        startCharges: 1,
        desc: '충돌 시 폭발적인 전기 충격을 방출해 범위 내 적에게 큰 피해(최대 75)를 입힙니다.',
      },
      E: {
        id: 'recon_bolt',
        name: '정찰 화살',
        key: 'E',
        cost: 0,
        maxCharges: 1,
        startCharges: 1,
        rechargeTimer: 22,
        desc: '벽에 꽂히면 소나 파동을 방출해 시야 내 적들의 위치를 벽 너머로 드러냅니다.',
      },
      X: {
        id: 'hunters_fury',
        name: '사냥꾼의 분노',
        key: 'X',
        cost: 0,
        desc: '모든 벽을 관통하는 거대한 에너지 빔을 발사해 경로상의 적을 드러내고 80의 피해를 입힙니다 (최대 3발).',
      },
    },
  },
  hush: {
    id: 'hush',
    name: '허쉬 (HUSH)',
    role: '타격대 / TELEKINESIS',
    color: '#C084FC',
    accent: '#00F5D4',
    ultPoints: 6,
    desc: '염동력으로 전장을 조작하는 타격대. 조준선 유도 섬광, 이동 닻 복귀, 적을 끌어당기는 변위와 공중 속박 궁극기로 진형을 붕괴시킵니다.',
    abilities: {
      C: {
        id: 'flow',
        name: '흐름 (Flow)',
        key: 'C',
        cost: 200,
        maxCharges: 1,
        startCharges: 1,
        desc: '1회 사용 시 현재 위치에 염동력 닻을 설치하고, 다시 C를 누르면 닻 위치로 빠르게 돌진 복귀합니다.',
      },
      Q: {
        id: 'flashbulb',
        name: '섬광탄 (Flashbulb)',
        key: 'Q',
        cost: 250,
        maxCharges: 2,
        startCharges: 1,
        desc: '조준선 방향으로 실시간 유도되는 염동력 섬광구를 발사해 적을 실명시킵니다.',
      },
      E: {
        id: 'displacement',
        name: '변위 (Displacement)',
        key: 'E',
        cost: 0,
        maxCharges: 1,
        startCharges: 1,
        rechargeKills: 2,
        desc: '조준 지점으로 염동력 파동을 쏴 주변 적들을 중심으로 끌어당기고 뇌진탕(둔화)을 유발합니다.',
      },
      X: {
        id: 'suspension',
        name: '정지 (Suspension)',
        key: 'X',
        cost: 0,
        desc: '거대한 염동력 구체를 발사해 범위 내 적들을 3.2초간 공중으로 들어 올려 무방비 상태로 속박합니다.',
      },
    },
  },
};

const BUY_MENU_ITEMS = ['classic', 'sheriff', 'spectre', 'vandal', 'phantom', 'operator'];


// === map.js ===
// Valorant ASCENT-inspired 3D Tactical Map: geometry, ramps, collisions, raycasting, navgraph

const MAP_BOUNDS = { minX: -32, maxX: 32, minZ: -34, maxZ: 34 };

// Ascent Warm Italian Courtyard + Radianite Slate Palette
const C_PERIMETER   = '#464C59';
const C_WALL_STONE  = '#B89B7A'; // Warm Ascent sandstone
const C_WALL_PLASTER= '#D1BFA7'; // Light plaster walls
const C_WALL_BRICK  = '#8E4E41'; // Terracotta trim
const C_WALL_SLATE  = '#374151'; // Dark stone / Market
const C_WOOD        = '#8B5E3C'; // B Main / Boathouse wood
const C_RADIANITE   = '#1E705C'; // Iconic green Radianite crates
const C_STONE_FLOOR = '#6E737D'; // Raised walkways / Heaven / Catwalk

function box(x1, z1, x2, z2, y1, y2, color, tag = 'wall') {
  return {
    minX: Math.min(x1, x2),
    maxX: Math.max(x1, x2),
    minY: Math.min(y1, y2),
    maxY: Math.max(y1, y2),
    minZ: Math.min(z1, z2),
    maxZ: Math.max(z1, z2),
    color,
    tag,
  };
}

// Helper to build smooth walkable ramp along Z or X using 0.25m steps (easily stepped by moveActor)
function rampZ(x1, x2, zStart, zEnd, yStart, yEnd, steps, color) {
  const arr = [];
  for (let i = 0; i < steps; i++) {
    const t0 = i / steps;
    const t1 = (i + 1) / steps;
    const za = zStart + (zEnd - zStart) * t0;
    const zb = zStart + (zEnd - zStart) * t1;
    const yh = yStart + (yEnd - yStart) * t1;
    arr.push(box(x1, za, x2, zb, 0, yh, color, 'ramp'));
  }
  return arr;
}

const MAP_BOXES = [
  // === OUTER PERIMETER ===
  box(-33, -35, 33, -34, 0, 6.5, C_PERIMETER),
  box(-33, 34, 33, 35, 0, 6.5, C_PERIMETER),
  box(-33, -34, -32, 34, 0, 6.5, C_PERIMETER),
  box(32, -34, 33, 34, 0, 6.5, C_PERIMETER),

  // === ATTACKER SPAWN (Z: 22..34) ===
  box(-32, 21, -24, 23, 0, 4.8, C_WALL_PLASTER),
  box(-14, 21, -5, 23, 0, 4.8, C_WALL_STONE),
  box(5, 21, 14, 23, 0, 4.8, C_WALL_STONE),
  box(24, 21, 32, 23, 0, 4.8, C_WALL_PLASTER),
  box(-3, 27.5, 3, 29.5, 0, 1.4, C_WOOD, 'crate'),

  // === DEFENDER SPAWN (Z: -34..-23) ===
  box(-32, -23, -25, -21, 0, 4.8, C_WALL_PLASTER),
  box(-12, -23, -5, -21, 0, 4.8, C_WALL_SLATE),
  box(5, -23, 14, -21, 0, 4.8, C_WALL_SLATE),
  box(25, -23, 32, -21, 0, 4.8, C_WALL_PLASTER),
  box(-2.5, -29.5, 2.5, -27.5, 0, 1.4, C_WOOD, 'crate'),

  // === A SITE & A MAIN & A WINE & A HEAVEN (WEST) ===
  // Divider between A Main and Mid
  box(-12, 5, -10, 21, 0, 4.8, C_WALL_STONE),
  // A Tree / Garden walls (gap Z: -12..-4 connects Mid Catwalk to A Site)
  box(-12, -4, -10, 5, 0, 4.8, C_WALL_PLASTER),
  box(-12, -21, -10, -12, 0, 4.8, C_WALL_SLATE),
  // A Wine cubby (west of A Main)
  box(-32, 3, -26, 12, 0, 4.6, C_WALL_BRICK),
  // A Main choke framing
  box(-16, 4.5, -12, 7.5, 0, 4.8, C_WALL_STONE),
  box(-26, 4.5, -24, 7.5, 0, 4.8, C_WALL_STONE),
  // A Lobby cover box
  box(-21.5, 13.5, -18.5, 16, 0, 1.5, C_WOOD, 'crate'),

  // A HEAVEN (Elevated platform overlooking A Site, Y = 2.1m) & Ramp from Defender side
  box(-21, -21, -12, -16.5, 0, 2.1, C_STONE_FLOOR, 'platform'),
  ...rampZ(-16.5, -12.5, -26, -21, 0, 2.1, 8, C_STONE_FLOOR),
  // Heaven low parapet wall (waist height above platform so you can peek over!)
  box(-21, -17.0, -12, -16.5, 2.1, 3.05, C_WALL_BRICK, 'wall'),

  // A Site Cover (Generator, Dice, Green Double-Stack)
  box(-16.5, -12.5, -13.5, -9.5, 0, 1.65, C_WALL_SLATE, 'crate'),     // A Generator
  box(-25.5, -10.5, -23.0, -8.0, 0, 1.45, C_WALL_PLASTER, 'crate'),   // A Dice
  box(-21.2, -5.8, -18.2, -3.0, 0, 2.5, C_RADIANITE, 'radianite'),    // A Green Double Crate
  box(-18.2, -5.8, -16.6, -4.2, 0, 1.25, C_RADIANITE, 'crate'),       // Step crate onto Green
  box(-29.5, -16, -26.5, -13.5, 0, 1.4, C_WOOD, 'crate'),             // A Hell/Back corner box

  // === B SITE & B MAIN & B MARKET & B BOATHOUSE (EAST) ===
  // Divider between B Main and Mid
  box(10, 4, 12, 21, 0, 4.8, C_WALL_STONE),
  // B Market wall (gap Z: -13..-5 connects Mid to B Site)
  box(10, -5, 12, 4, 0, 4.8, C_WALL_SLATE),
  box(10, -21, 12, -13, 0, 4.8, C_WALL_SLATE),
  // B Main wooden corridor walls
  box(25.5, 4.5, 32, 12, 0, 4.6, C_WOOD),
  box(12, 4.5, 16, 7.5, 0, 4.8, C_WALL_STONE),
  // B Lobby cover
  box(18.5, 13.5, 21.5, 16, 0, 1.5, C_WOOD, 'crate'),

  // B Boathouse (Back B Site)
  box(17, -20.5, 27, -18.5, 0, 3.8, C_WOOD),
  box(17, -18.5, 18.5, -15.5, 0, 3.2, C_WOOD),
  box(25.5, -18.5, 27, -15.5, 0, 3.2, C_WOOD),

  // B Site Cover (Double Radianite, Switch, Logs)
  box(18.5, -10.0, 21.5, -7.0, 0, 2.45, C_RADIANITE, 'radianite'),    // B Double Radianite
  box(16.8, -9.2, 18.5, -7.5, 0, 1.25, C_RADIANITE, 'crate'),         // Step crate
  box(24.5, -3.8, 27.5, -1.2, 0, 1.4, C_WOOD, 'crate'),               // B Switch/Logs cover
  box(13.5, -15.5, 16.0, -13.0, 0, 1.45, C_WOOD, 'crate'),            // B Market exit cover
  box(27.5, -12.0, 30.0, -9.5, 0, 2.0, C_WALL_BRICK, 'crate'),        // B Lane pillar

  // === MID COURTYARD, GELATO, CATWALK ===
  // Mid Catwalk (elevated walkway on west side of Mid, Y = 1.1m)
  box(-9.5, -10.5, -6.2, 2.5, 0, 1.1, C_STONE_FLOOR, 'platform'),
  ...rampZ(-9.5, -6.2, 2.5, 6.0, 0, 1.1, 5, C_STONE_FLOOR),
  ...rampZ(-9.5, -6.2, -14.0, -10.5, 0, 1.1, 5, C_STONE_FLOOR),

  // Mid Center Boxes (Gelato / Tiles)
  box(-2.8, 1.2, 1.2, 4.4, 0, 1.55, C_WALL_PLASTER, 'crate'),
  box(1.2, 2.2, 2.8, 4.4, 0, 0.85, C_WOOD, 'crate'),
  // Mid Top / Market approach cover
  box(2.0, -11.5, 5.2, -8.5, 0, 1.45, C_WALL_BRICK, 'crate'),
  // Mid Bottom cubby box
  box(5.0, 8.0, 7.5, 10.5, 0, 1.4, C_WOOD, 'crate'),
];

const BUY_BARRIERS = [
  { minX: -24, maxX: -16, minY: 0, maxY: 4.5, minZ: 9.8, maxZ: 10.2, team: 'attack' },
  { minX: -10, maxX: 10, minY: 0, maxY: 4.5, minZ: 11.8, maxZ: 12.2, team: 'attack' },
  { minX: 16, maxX: 25.5, minY: 0, maxY: 4.5, minZ: 9.8, maxZ: 10.2, team: 'attack' },
  { minX: -32, maxX: -12, minY: 0, maxY: 4.5, minZ: -16.2, maxZ: -15.8, team: 'defend' },
  { minX: -10, maxX: 10, minY: 0, maxY: 4.5, minZ: -12.2, maxZ: -11.8, team: 'defend' },
  { minX: 12, maxX: 32, minY: 0, maxY: 4.5, minZ: -16.2, maxZ: -15.8, team: 'defend' },
];

const PLANT_ZONES = [
  { id: 'A', label: 'A SITE', minX: -26.5, maxX: -14.0, minZ: -14.5, maxZ: -2.0, cx: -20.2, cz: -8.2 },
  { id: 'B', label: 'B SITE', minX: 14.0, maxX: 26.5, minZ: -14.5, maxZ: -2.0, cx: 20.2, cz: -8.2 },
];

const SPAWN_POINTS = {
  attack: [
    { x: -3.5, z: 27.5 },
    { x: -1.0, z: 30.2 },
    { x: 1.5, z: 30.2 },
    { x: 4.0, z: 27.5 },
    { x: 0, z: 25.5 },
  ],
  defend: [
    { x: -3.5, z: -27.5 },
    { x: -1.0, z: -30.2 },
    { x: 1.5, z: -30.2 },
    { x: 4.0, z: -27.5 },
    { x: 0, z: -25.5 },
  ],
};

// AI Navigation Graph
const NAV_NODES = [
  { id: 'atk_spawn', x: 0, z: 26, links: ['atk_a_lobby', 'atk_mid', 'atk_b_lobby'] },
  { id: 'atk_a_lobby', x: -20, z: 18, links: ['atk_spawn', 'a_main', 'atk_mid'] },
  { id: 'a_main', x: -20, z: 6, links: ['atk_a_lobby', 'a_site_front'] },
  { id: 'a_site_front', x: -21, z: -1, links: ['a_main', 'a_plant', 'a_garden'] },
  { id: 'a_plant', x: -20.2, z: -8.2, links: ['a_site_front', 'a_back', 'a_garden'] },
  { id: 'a_back', x: -23.5, z: -18, links: ['a_plant', 'def_spawn'] },
  { id: 'a_garden', x: -11, z: -8, links: ['a_site_front', 'a_plant', 'mid_catwalk'] },

  { id: 'atk_mid', x: 0, z: 16, links: ['atk_spawn', 'atk_a_lobby', 'atk_b_lobby', 'mid_south'] },
  { id: 'mid_south', x: -4.2, z: 7, links: ['atk_mid', 'mid_catwalk', 'mid_east'] },
  { id: 'mid_east', x: 4.2, z: 2, links: ['atk_mid', 'mid_south', 'mid_north'] },
  { id: 'mid_catwalk', x: -7.8, z: -3, links: ['mid_south', 'a_garden', 'mid_north'] },
  { id: 'mid_north', x: 0, z: -15, links: ['mid_catwalk', 'mid_east', 'b_market', 'def_spawn'] },

  { id: 'atk_b_lobby', x: 20, z: 18, links: ['atk_spawn', 'b_main', 'atk_mid'] },
  { id: 'b_main', x: 20.5, z: 6, links: ['atk_b_lobby', 'b_site_front'] },
  { id: 'b_site_front', x: 21.5, z: -1, links: ['b_main', 'b_plant', 'b_market'] },
  { id: 'b_plant', x: 20.2, z: -8.2, links: ['b_site_front', 'b_back', 'b_market'] },
  { id: 'b_back', x: 21.5, z: -15, links: ['b_plant', 'def_spawn'] },
  { id: 'b_market', x: 11, z: -9, links: ['b_site_front', 'b_plant', 'mid_north'] },

  { id: 'def_spawn', x: 0, z: -26, links: ['a_back', 'mid_north', 'b_back'] },
];

const NAV_BY_ID = new Map(NAV_NODES.map((n) => [n.id, n]));

function findNearestNavNode(x, z) {
  let best = NAV_NODES[0];
  let bestDist = Infinity;
  for (const n of NAV_NODES) {
    const d = (n.x - x) ** 2 + (n.z - z) ** 2;
    if (d < bestDist) {
      bestDist = d;
      best = n;
    }
  }
  return best;
}

function findNavPath(fromX, fromZ, toX, toZ) {
  const start = findNearestNavNode(fromX, fromZ);
  const goal = findNearestNavNode(toX, toZ);
  if (start.id === goal.id) return [{ x: toX, z: toZ }];

  const dist = new Map([[start.id, 0]]);
  const prev = new Map();
  const unvisited = new Set(NAV_NODES.map((n) => n.id));

  while (unvisited.size > 0) {
    let currId = null;
    let bestD = Infinity;
    for (const id of unvisited) {
      const d = dist.get(id) ?? Infinity;
      if (d < bestD) { bestD = d; currId = id; }
    }
    if (!currId || currId === goal.id || bestD === Infinity) break;
    unvisited.delete(currId);
    const curr = NAV_BY_ID.get(currId);
    for (const nbId of curr.links) {
      if (!unvisited.has(nbId)) continue;
      const nb = NAV_BY_ID.get(nbId);
      const alt = bestD + Math.hypot(nb.x - curr.x, nb.z - curr.z);
      if (alt < (dist.get(nbId) ?? Infinity)) {
        dist.set(nbId, alt);
        prev.set(nbId, currId);
      }
    }
  }

  const path = [];
  let cur = goal.id;
  while (cur) {
    const node = NAV_BY_ID.get(cur);
    path.unshift({ x: node.x, z: node.z });
    cur = prev.get(cur);
  }
  path.push({ x: toX, z: toZ });
  return path;
}

function intersectRayBox(ox, oy, oz, dx, dy, dz, b, maxDist) {
  let tmin = 0, tmax = maxDist;
  let nx = 0, ny = 0, nz = 0;

  if (Math.abs(dx) < 1e-8) {
    if (ox < b.minX || ox > b.maxX) return null;
  } else {
    const inv = 1 / dx;
    let t1 = (b.minX - ox) * inv, t2 = (b.maxX - ox) * inv, s = -1;
    if (t1 > t2) { [t1, t2] = [t2, t1]; s = 1; }
    if (t1 > tmin) { tmin = t1; nx = s; ny = 0; nz = 0; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  if (Math.abs(dy) < 1e-8) {
    if (oy < b.minY || oy > b.maxY) return null;
  } else {
    const inv = 1 / dy;
    let t1 = (b.minY - oy) * inv, t2 = (b.maxY - oy) * inv, s = -1;
    if (t1 > t2) { [t1, t2] = [t2, t1]; s = 1; }
    if (t1 > tmin) { tmin = t1; nx = 0; ny = s; nz = 0; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  if (Math.abs(dz) < 1e-8) {
    if (oz < b.minZ || oz > b.maxZ) return null;
  } else {
    const inv = 1 / dz;
    let t1 = (b.minZ - oz) * inv, t2 = (b.maxZ - oz) * inv, s = -1;
    if (t1 > t2) { [t1, t2] = [t2, t1]; s = 1; }
    if (t1 > tmin) { tmin = t1; nx = 0; ny = 0; nz = s; }
    if (t2 < tmax) tmax = t2;
    if (tmin > tmax) return null;
  }

  if (tmin < 0 || tmin > maxDist) return null;
  return { dist: tmin, nx, ny, nz, box: b };
}

function intersectRaySphere(ox, oy, oz, dx, dy, dz, sx, sy, sz, r, maxDist) {
  const fx = ox - sx, fy = oy - sy, fz = oz - sz;
  const b = 2 * (fx * dx + fy * dy + fz * dz);
  const c = fx * fx + fy * fy + fz * fz - r * r;
  const disc = b * b - 4 * c;
  if (disc < 0) return null;
  const sq = Math.sqrt(disc);
  const t = (-b - sq) * 0.5;
  if (t >= 0 && t <= maxDist) return t;
  const t2 = (-b + sq) * 0.5;
  if (c <= 0 && t2 >= 0) return 0.01;
  return null;
}

function raycastMap(ox, oy, oz, dx, dy, dz, maxDist, options = {}) {
  let closest = maxDist;
  let hit = null;

  if (dy < -1e-6 && oy > 0) {
    const tFloor = -oy / dy;
    if (tFloor > 0 && tFloor < closest) {
      const hx = ox + dx * tFloor, hz = oz + dz * tFloor;
      if (hx >= MAP_BOUNDS.minX && hx <= MAP_BOUNDS.maxX && hz >= MAP_BOUNDS.minZ && hz <= MAP_BOUNDS.maxZ) {
        closest = tFloor;
        hit = { dist: tFloor, x: hx, y: 0, z: hz, nx: 0, ny: 1, nz: 0, tag: 'floor' };
      }
    }
  }

  for (const b of MAP_BOXES) {
    const res = intersectRayBox(ox, oy, oz, dx, dy, dz, b, closest);
    if (res && res.dist < closest) {
      closest = res.dist;
      hit = {
        dist: res.dist, x: ox + dx * res.dist, y: oy + dy * res.dist, z: oz + dz * res.dist,
        nx: res.nx, ny: res.ny, nz: res.nz, tag: b.tag,
      };
    }
  }

  if (options.includeBuyBarriers) {
    for (const b of BUY_BARRIERS) {
      const res = intersectRayBox(ox, oy, oz, dx, dy, dz, b, closest);
      if (res && res.dist < closest) {
        closest = res.dist;
        hit = {
          dist: res.dist, x: ox + dx * res.dist, y: oy + dy * res.dist, z: oz + dz * res.dist,
          nx: res.nx, ny: res.ny, nz: res.nz, tag: 'barrier',
        };
      }
    }
  }

  if (options.opaqueWalls) {
    for (const w of options.opaqueWalls) {
      const res = intersectRayBox(ox, oy, oz, dx, dy, dz, w, closest);
      if (res && res.dist < closest) {
        closest = res.dist;
        hit = {
          dist: res.dist, x: ox + dx * res.dist, y: oy + dy * res.dist, z: oz + dz * res.dist,
          nx: res.nx, ny: res.ny, nz: res.nz, tag: 'ability_wall',
        };
      }
    }
  }

  if (options.smokes) {
    for (const s of options.smokes) {
      const t = intersectRaySphere(ox, oy, oz, dx, dy, dz, s.x, s.y, s.z, s.radius, closest);
      if (t !== null && t < closest) {
        closest = t;
        hit = { dist: t, x: ox + dx * t, y: oy + dy * t, z: oz + dz * t, nx: 0, ny: 1, nz: 0, tag: 'smoke' };
      }
    }
  }

  return hit;
}

function moveActor(pos, vel, radius, height, dt, includeBuyBarriers) {
  const colliders = includeBuyBarriers ? [...MAP_BOXES, ...BUY_BARRIERS] : MAP_BOXES;

  const tryAxis = (axis, delta) => {
    pos[axis] += delta;
    for (const b of colliders) {
      if (pos.y + height <= b.minY + 0.01 || pos.y >= b.maxY - 0.05) continue;
      const closestX = Math.max(b.minX, Math.min(pos.x, b.maxX));
      const closestZ = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
      const dx = pos.x - closestX;
      const dz = pos.z - closestZ;
      const distSq = dx * dx + dz * dz;
      if (distSq < radius * radius) {
        // Auto step-up onto stairs/ramps/low ledges up to 0.38m
        if (b.maxY - pos.y <= 0.38 && pos.y >= b.minY) {
          pos.y = b.maxY;
          continue;
        }
        const dist = Math.sqrt(distSq);
        if (dist > 1e-6) {
          const push = radius - dist;
          pos.x += (dx / dist) * push;
          pos.z += (dz / dist) * push;
        } else {
          if (axis === 'x') pos.x = delta > 0 ? b.minX - radius : b.maxX + radius;
          else pos.z = delta > 0 ? b.minZ - radius : b.maxZ + radius;
        }
      }
    }
  };

  tryAxis('x', vel.x * dt);
  tryAxis('z', vel.z * dt);

  pos.x = Math.max(MAP_BOUNDS.minX + radius, Math.min(MAP_BOUNDS.maxX - radius, pos.x));
  pos.z = Math.max(MAP_BOUNDS.minZ + radius, Math.min(MAP_BOUNDS.maxZ - radius, pos.z));

  pos.y += vel.y * dt;
  let grounded = false;
  if (pos.y <= 0) {
    pos.y = 0;
    vel.y = 0;
    grounded = true;
  }

  for (const b of colliders) {
    const closestX = Math.max(b.minX, Math.min(pos.x, b.maxX));
    const closestZ = Math.max(b.minZ, Math.min(pos.z, b.maxZ));
    const dx = pos.x - closestX;
    const dz = pos.z - closestZ;
    if (dx * dx + dz * dz < (radius - 0.02) ** 2) {
      if (vel.y <= 0 && pos.y <= b.maxY && pos.y >= b.maxY - 0.65) {
        pos.y = b.maxY;
        vel.y = 0;
        grounded = true;
      } else if (vel.y > 0 && pos.y + height >= b.minY && pos.y + height <= b.minY + 0.5) {
        pos.y = b.minY - height;
        vel.y = 0;
      }
    }
  }

  return grounded;
}

function getPlantZoneAt(x, z) {
  for (const pz of PLANT_ZONES) {
    if (x >= pz.minX && x <= pz.maxX && z >= pz.minZ && z <= pz.maxZ) return pz;
  }
  return null;
}


// === audio.js ===
// Procedural Web Audio Synthesizer: Prime laser shots, Prime finisher chime, equip sounds, ping, abilities

class SoundEngine {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.volume = 0.45;
    this.noiseBuffer = null;
  }

  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      const sr = this.ctx.sampleRate;
      const buf = this.ctx.createBuffer(1, sr, sr);
      const data = buf.getChannelData(0);
      for (let i = 0; i < sr; i++) data[i] = Math.random() * 2 - 1;
      this.noiseBuffer = buf;
    }
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
  }

  playGunshot(weaponId, dist = 0, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const atten = Math.max(0.05, 1 / (1 + dist * 0.09));
    const now = this.ctx.currentTime;

    if (weaponId === 'knife') {
      this.noiseBurst(now, 0.09, 1400, 'bandpass', 0.20 * atten);
      if (isPrime) this.tone(now, 950, 420, 0.09, 'sine', 0.14 * atten);
      return;
    }
    if (weaponId === 'bladestorm') {
      this.tone(now, 1400, 520, 0.09, 'triangle', 0.25 * atten);
      this.noiseBurst(now, 0.06, 2800, 'highpass', 0.14 * atten);
      return;
    }

    const isSilenced = weaponId === 'phantom' || weaponId === 'spectre';
    const isSniper = weaponId === 'operator';
    const isHeavy = weaponId === 'vandal' || weaponId === 'sheriff';

    const dur = isSniper ? 0.34 : isHeavy ? 0.16 : isSilenced ? 0.09 : 0.12;
    const freq = isSniper ? 380 : isSilenced ? 950 : isHeavy ? 620 : 800;
    const vol = (isSniper ? 0.55 : isSilenced ? 0.26 : 0.40) * this.volume * atten;

    this.noiseBurst(now, dur, freq, isSilenced ? 'bandpass' : 'lowpass', vol);
    this.tone(now, isSniper ? 160 : isHeavy ? 210 : 280, 48, dur * 0.8, 'sawtooth', vol * 0.65);

    if (isPrime) {
      // Signature Prime crystalline laser-pew layer
      this.tone(now, isSniper ? 1400 : 2100, isSniper ? 260 : 520, dur * 0.85, 'sine', vol * 0.6);
      this.tone(now, 1180, 380, dur * 0.55, 'triangle', vol * 0.35);
    }
  }

  playEquip(weaponId, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (weaponId === 'knife') {
      this.noiseBurst(now, 0.09, 1900, 'bandpass', 0.18 * this.volume);
      if (isPrime) {
        this.tone(now + 0.03, 1200, 1800, 0.10, 'sine', 0.12 * this.volume);
      }
      return;
    }
    // Mechanical weapon draw + bolt/slide click
    this.noiseBurst(now, 0.06, 700, 'bandpass', 0.14 * this.volume);
    this.tone(now + 0.09, 440, 620, 0.05, 'square', 0.10 * this.volume);
    this.tone(now + 0.16, 680, 920, 0.05, 'triangle', 0.12 * this.volume);
    if (isPrime) {
      this.tone(now + 0.14, 1480, 1760, 0.09, 'sine', 0.10 * this.volume);
    }
  }

  playHit(isHeadshot) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (isHeadshot) {
      this.tone(now, 1550, 1950, 0.07, 'triangle', 0.38 * this.volume);
      this.noiseBurst(now, 0.06, 3200, 'highpass', 0.28 * this.volume);
    } else {
      this.tone(now, 260, 110, 0.05, 'sine', 0.22 * this.volume);
    }
  }

  playKill(streak = 1, isPrime = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const baseNotes = [523.25, 587.33, 659.25, 783.99, 987.77];
    const f = baseNotes[Math.min(streak - 1, baseNotes.length - 1)];
    this.tone(now, f, f * 1.02, 0.24, 'sine', 0.35 * this.volume);
    this.tone(now + 0.05, f * 1.5, f * 1.5, 0.26, 'triangle', 0.24 * this.volume);

    if (isPrime) {
      // Prime Finisher shimmering chord + resonant bass drop
      this.tone(now, 180, 55, 0.55, 'sine', 0.32 * this.volume);
      this.tone(now + 0.06, f * 2.0, f * 2.02, 0.45, 'sine', 0.22 * this.volume);
      this.tone(now + 0.12, f * 2.5, f * 2.5, 0.48, 'triangle', 0.18 * this.volume);
    }
  }

  playPing() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 1320, 1760, 0.09, 'sine', 0.22 * this.volume);
    this.tone(now + 0.05, 1760, 1760, 0.12, 'triangle', 0.15 * this.volume);
  }

  playJump() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.06, 360, 'lowpass', 0.11 * this.volume);
  }

  playLand() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.07, 190, 'lowpass', 0.16 * this.volume);
  }

  playReload() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 620, 420, 0.05, 'square', 0.14 * this.volume);
    this.tone(now + 0.12, 780, 960, 0.05, 'square', 0.12 * this.volume);
  }

  playStep() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.noiseBurst(now, 0.045, 240, 'lowpass', 0.09 * this.volume);
  }

  playAbility(type) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    if (type === 'dash') {
      this.noiseBurst(now, 0.22, 1600, 'bandpass', 0.32 * this.volume);
      this.tone(now, 480, 180, 0.18, 'sine', 0.22 * this.volume);
    } else if (type === 'updraft') {
      this.noiseBurst(now, 0.25, 1100, 'bandpass', 0.28 * this.volume);
      this.tone(now, 280, 760, 0.24, 'sine', 0.24 * this.volume);
    } else if (type === 'flash') {
      this.tone(now, 900, 1750, 0.25, 'sine', 0.30 * this.volume);
    } else if (type === 'smoke') {
      this.noiseBurst(now, 0.35, 520, 'lowpass', 0.25 * this.volume);
    } else if (type === 'shock') {
      this.tone(now, 320, 90, 0.35, 'sawtooth', 0.32 * this.volume);
      this.noiseBurst(now, 0.25, 1800, 'bandpass', 0.28 * this.volume);
    } else if (type === 'telekinesis') {
      this.tone(now, 520, 260, 0.35, 'sine', 0.26 * this.volume);
      this.tone(now + 0.05, 880, 620, 0.30, 'triangle', 0.20 * this.volume);
    } else if (type === 'ult') {
      this.tone(now, 220, 660, 0.4, 'sawtooth', 0.28 * this.volume);
      this.tone(now + 0.08, 440, 880, 0.45, 'triangle', 0.25 * this.volume);
    } else {
      this.tone(now, 520, 740, 0.12, 'triangle', 0.20 * this.volume);
    }
  }

  playSpikeBeep(urgent = false) {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    const freq = urgent ? 1320 : 980;
    this.tone(now, freq, freq, 0.08, 'sine', 0.26 * this.volume);
  }

  playSpikePlant() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 440, 880, 0.18, 'triangle', 0.30 * this.volume);
    this.tone(now + 0.14, 660, 1100, 0.22, 'triangle', 0.28 * this.volume);
  }

  playUiClick() {
    if (this.muted || !this.ctx) return;
    const now = this.ctx.currentTime;
    this.tone(now, 950, 1150, 0.035, 'sine', 0.12 * this.volume);
  }

  tone(startTime, f1, f2, dur, type, vol) {
    const osc = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(f1, startTime);
    osc.frequency.exponentialRampToValueAtTime(Math.max(20, f2), startTime + dur);
    g.gain.setValueAtTime(Math.max(0.001, vol), startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    osc.connect(g);
    g.connect(this.ctx.destination);
    osc.start(startTime);
    osc.stop(startTime + dur + 0.01);
  }

  noiseBurst(startTime, dur, filterFreq, filterType, vol) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const filter = this.ctx.createBiquadFilter();
    filter.type = filterType;
    filter.frequency.setValueAtTime(filterFreq, startTime);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(Math.max(0.001, vol), startTime);
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur);
    src.connect(filter);
    filter.connect(g);
    g.connect(this.ctx.destination);
    src.start(startTime);
    src.stop(startTime + dur + 0.01);
  }
}

const sound = new SoundEngine();


// === renderer.js ===
// Custom WebGL2 3D Renderer: Ascent lighting, detailed characters, Prime skins, Valorant equip motion, finishers, pings
function mat4Identity(out = new Float32Array(16)) {
  out.fill(0);
  out[0] = out[5] = out[10] = out[15] = 1;
  return out;
}

function mat4Perspective(fovRad, aspect, near, far) {
  const f = 1.0 / Math.tan(fovRad * 0.5);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function mat4TRS(tx, ty, tz, rx, ry, rz, sx, sy, sz) {
  const cx = Math.cos(rx), sxr = Math.sin(rx);
  const cy = Math.cos(ry), syr = Math.sin(ry);
  const cz = Math.cos(rz), szr = Math.sin(rz);

  const m = new Float32Array(16);
  m[0] = (cy * cz + syr * sxr * szr) * sx;
  m[1] = (cx * szr) * sx;
  m[2] = (-syr * cz + cy * sxr * szr) * sx;
  m[3] = 0;

  m[4] = (-cy * szr + syr * sxr * cz) * sy;
  m[5] = (cx * cz) * sy;
  m[6] = (syr * szr + cy * sxr * cz) * sy;
  m[7] = 0;

  m[8] = (syr * cx) * sz;
  m[9] = (-sxr) * sz;
  m[10] = (cy * cx) * sz;
  m[11] = 0;

  m[12] = tx;
  m[13] = ty;
  m[14] = tz;
  m[15] = 1;
  return m;
}

function mat4ViewFPS(x, y, z, yaw, pitch) {
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const cp = Math.cos(pitch), sp = Math.sin(pitch);

  const fx = -sy * cp;
  const fy = sp;
  const fz = -cy * cp;

  const rx = cy, ry = 0, rz = -sy;
  const ux = ry * fz - rz * fy;
  const uy = rz * fx - rx * fz;
  const uz = rx * fy - ry * fx;

  const out = new Float32Array(16);
  out[0] = rx; out[4] = ry; out[8]  = rz; out[12] = -(rx * x + ry * y + rz * z);
  out[1] = ux; out[5] = uy; out[9]  = uz; out[13] = -(ux * x + uy * y + uz * z);
  out[2] = -fx; out[6] = -fy; out[10] = -fz; out[14] = (fx * x + fy * y + fz * z);
  out[3] = 0; out[7] = 0; out[11] = 0; out[15] = 1;
  return out;
}

function hexToRgb(hex) {
  const v = parseInt(hex.replace('#', ''), 16);
  return [((v >> 16) & 255) / 255, ((v >> 8) & 255) / 255, (v & 255) / 255];
}

const SOLID_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNormal;

uniform mat4 uProj;
uniform mat4 uView;
uniform mat4 uModel;

out vec3 vNormal;
out vec3 vWorldPos;
out vec3 vLocalPos;

void main() {
  vec4 wp = uModel * vec4(aPos, 1.0);
  vWorldPos = wp.xyz;
  vLocalPos = aPos;
  vNormal = mat3(uModel) * aNormal;
  gl_Position = uProj * uView * wp;
}`;

const SOLID_FS = `#version 300 es
precision highp float;

in vec3 vNormal;
in vec3 vWorldPos;
in vec3 vLocalPos;

uniform vec4 uColor;
uniform vec3 uCamPos;
uniform float uEmissive;
uniform int uSurfaceType;

out vec4 fragColor;

void main() {
  vec3 n = normalize(vNormal);
  vec3 lightDir = normalize(vec3(0.48, 0.86, 0.32));
  float ndotl = max(dot(n, lightDir), 0.0);
  float hemi = 0.5 + 0.5 * n.y;
  vec3 ambient = mix(vec3(0.22, 0.24, 0.30), vec3(0.50, 0.54, 0.62), hemi);
  vec3 lit = uColor.rgb * (ambient + vec3(0.72, 0.69, 0.63) * ndotl);

  if (uSurfaceType == 1) {
    // Ascent Italian Courtyard cobblestone grid
    vec2 gx = abs(fract(vWorldPos.xz * 0.35) - 0.5);
    float line = step(0.47, max(gx.x, gx.y));
    lit = mix(lit, lit * 0.78, line * 0.55);
    vec2 cell = floor(vWorldPos.xz * 0.35);
    float chk = mod(cell.x + cell.y, 2.0);
    lit *= (0.95 + 0.05 * chk);
  } else if (uSurfaceType == 2) {
    vec3 ap = abs(vLocalPos);
    float edge = step(0.44, max(max(min(ap.x, ap.y), min(ap.y, ap.z)), min(ap.x, ap.z)));
    lit = mix(lit, lit * 0.72, edge * 0.55);
  } else if (uSurfaceType == 3) {
    float band = step(vWorldPos.y, 0.25) + step(4.3, vWorldPos.y);
    lit = mix(lit, vec3(0.18, 0.20, 0.26), min(band, 1.0) * 0.42);
  } else if (uSurfaceType == 4) {
    vec2 lp = abs(vLocalPos.xz);
    float border = step(0.46, max(lp.x, lp.y));
    lit = mix(lit * 0.35, uColor.rgb * 1.4, border);
  }

  lit += uColor.rgb * uEmissive;

  float dist = length(vWorldPos - uCamPos);
  float fogFactor = clamp((dist - 26.0) / 72.0, 0.0, 0.65);
  vec3 fogColor = vec3(0.44, 0.54, 0.66);
  vec3 finalCol = mix(lit, fogColor, fogFactor * (1.0 - min(uEmissive, 1.0)));

  fragColor = vec4(finalCol, uColor.a);
}`;

function createBoxGeometry(gl) {
  const p = [
    -0.5,-0.5, 0.5,  0.5,-0.5, 0.5,  0.5, 0.5, 0.5, -0.5, 0.5, 0.5,
     0.5,-0.5,-0.5, -0.5,-0.5,-0.5, -0.5, 0.5,-0.5,  0.5, 0.5,-0.5,
     0.5,-0.5, 0.5,  0.5,-0.5,-0.5,  0.5, 0.5,-0.5,  0.5, 0.5, 0.5,
    -0.5,-0.5,-0.5, -0.5,-0.5, 0.5, -0.5, 0.5, 0.5, -0.5, 0.5,-0.5,
    -0.5, 0.5, 0.5,  0.5, 0.5, 0.5,  0.5, 0.5,-0.5, -0.5, 0.5,-0.5,
    -0.5,-0.5,-0.5,  0.5,-0.5,-0.5,  0.5,-0.5, 0.5, -0.5,-0.5, 0.5,
  ];
  const n = [
    0,0,1, 0,0,1, 0,0,1, 0,0,1,
    0,0,-1, 0,0,-1, 0,0,-1, 0,0,-1,
    1,0,0, 1,0,0, 1,0,0, 1,0,0,
    -1,0,0, -1,0,0, -1,0,0, -1,0,0,
    0,1,0, 0,1,0, 0,1,0, 0,1,0,
    0,-1,0, 0,-1,0, 0,-1,0, 0,-1,0,
  ];
  const idx = [];
  for (let i = 0; i < 6; i++) {
    const o = i * 4;
    idx.push(o, o + 1, o + 2, o, o + 2, o + 3);
  }
  return createMesh(gl, p, n, idx);
}

function createSphereGeometry(gl, stacks = 12, slices = 16) {
  const p = [], n = [], idx = [];
  for (let i = 0; i <= stacks; i++) {
    const phi = (i / stacks) * Math.PI;
    const sp = Math.sin(phi), cp = Math.cos(phi);
    for (let j = 0; j <= slices; j++) {
      const th = (j / slices) * Math.PI * 2;
      const x = Math.cos(th) * sp, y = cp, z = Math.sin(th) * sp;
      p.push(x, y, z);
      n.push(x, y, z);
    }
  }
  for (let i = 0; i < stacks; i++) {
    for (let j = 0; j < slices; j++) {
      const a = i * (slices + 1) + j, b = a + slices + 1;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
  }
  return createMesh(gl, p, n, idx);
}

function createMesh(gl, positions, normals, indices) {
  const vao = gl.createVertexArray();
  gl.bindVertexArray(vao);

  const pb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, pb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);

  const nb = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, nb);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(normals), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(1);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

  const ib = gl.createBuffer();
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
  gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

  gl.bindVertexArray(null);
  return { vao, count: indices.length };
}

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

class GameRenderer {
  constructor(canvas) {
    this.canvas = canvas;
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl) throw new Error('WebGL2 is not supported in this browser.');
    this.gl = gl;

    const vs = compileShader(gl, gl.VERTEX_SHADER, SOLID_VS);
    const fs = compileShader(gl, gl.FRAGMENT_SHADER, SOLID_FS);
    const prog = gl.createProgram();
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(prog));
    this.prog = prog;

    this.uProj = gl.getUniformLocation(prog, 'uProj');
    this.uView = gl.getUniformLocation(prog, 'uView');
    this.uModel = gl.getUniformLocation(prog, 'uModel');
    this.uColor = gl.getUniformLocation(prog, 'uColor');
    this.uCamPos = gl.getUniformLocation(prog, 'uCamPos');
    this.uEmissive = gl.getUniformLocation(prog, 'uEmissive');
    this.uSurfaceType = gl.getUniformLocation(prog, 'uSurfaceType');

    this.boxMesh = createBoxGeometry(gl);
    this.sphereMesh = createSphereGeometry(gl, 10, 14);

    this.staticBoxes = MAP_BOXES.map((b) => {
      const cx = (b.minX + b.maxX) * 0.5;
      const cy = (b.minY + b.maxY) * 0.5;
      const cz = (b.minZ + b.maxZ) * 0.5;
      const sx = b.maxX - b.minX;
      const sy = b.maxY - b.minY;
      const sz = b.maxZ - b.minZ;
      const surfaceType = (b.tag === 'crate' || b.tag === 'radianite') ? 2 : (b.tag === 'platform' || b.tag === 'ramp') ? 1 : 3;
      return {
        model: mat4TRS(cx, cy, cz, 0, 0, 0, sx, sy, sz),
        rgb: hexToRgb(b.color),
        surfaceType,
      };
    });

    this.floorModel = mat4TRS(0, -0.05, 0, 0, 0, 0, 70, 0.1, 74);
    this.plantZoneModels = PLANT_ZONES.map((pz) => ({
      id: pz.id,
      model: mat4TRS(pz.cx, 0.015, pz.cz, 0, 0, 0, pz.maxX - pz.minX, 0.02, pz.maxZ - pz.minZ),
      rgb: pz.id === 'A' ? [0.15, 0.85, 0.72] : [0.95, 0.55, 0.15],
    }));

    this.resize();
  }

  resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(window.innerWidth * dpr);
    const h = Math.floor(window.innerHeight * dpr);
    if (this.canvas.width !== w || this.canvas.height !== h) {
      this.canvas.width = w;
      this.canvas.height = h;
    }
    this.gl.viewport(0, 0, w, h);
    this.aspect = w / Math.max(1, h);
  }

  drawMesh(mesh, model, r, g, b, a = 1, emissive = 0, surfaceType = 0) {
    const gl = this.gl;
    gl.bindVertexArray(mesh.vao);
    gl.uniformMatrix4fv(this.uModel, false, model);
    gl.uniform4f(this.uColor, r, g, b, a);
    gl.uniform1f(this.uEmissive, emissive);
    gl.uniform1i(this.uSurfaceType, surfaceType);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, 0);
  }

  render(state) {
    const gl = this.gl;
    this.resize();

    const { cam, actors, player, phase, smokes, mollies, walls, projectiles, tracers, particles, finishers, pings, spike, time } = state;

    gl.enable(gl.DEPTH_TEST);
    gl.depthMask(true);
    gl.enable(gl.CULL_FACE);
    gl.cullFace(gl.BACK);
    gl.disable(gl.BLEND);

    // Bright Ascent daylight sky
    gl.clearColor(0.42, 0.55, 0.72, 1.0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    gl.useProgram(this.prog);

    const fovRad = (cam.fov || 78) * (Math.PI / 180);
    const proj = mat4Perspective(fovRad, this.aspect, 0.08, 220);
    const view = mat4ViewFPS(cam.x, cam.y, cam.z, cam.yaw, cam.pitch);

    gl.uniformMatrix4fv(this.uProj, false, proj);
    gl.uniformMatrix4fv(this.uView, false, view);
    gl.uniform3f(this.uCamPos, cam.x, cam.y, cam.z);

    // 1. Ascent Cobblestone Floor & Plant Zones
    this.drawMesh(this.boxMesh, this.floorModel, 0.44, 0.43, 0.41, 1.0, 0.0, 1);
    for (const pz of this.plantZoneModels) {
      this.drawMesh(this.boxMesh, pz.model, pz.rgb[0], pz.rgb[1], pz.rgb[2], 1.0, 0.14, 4);
    }

    // 2. Map Architecture
    for (const b of this.staticBoxes) {
      this.drawMesh(this.boxMesh, b.model, b.rgb[0], b.rgb[1], b.rgb[2], 1.0, 0.0, b.surfaceType);
    }

    // 3. Spike
    if (spike && (spike.state === 'dropped' || spike.state === 'planted')) {
      const pulse = spike.state === 'planted' ? (0.4 + 0.6 * Math.abs(Math.sin(time * (spike.beepRate || 6)))) : 0.2;
      const sx = spike.x, sy = spike.y + 0.28, sz = spike.z;
      this.drawMesh(this.boxMesh, mat4TRS(sx, sy, sz, 0, time * 1.5, 0, 0.28, 0.52, 0.28), 0.14, 0.16, 0.22, 1, 0.05);
      this.drawMesh(this.sphereMesh, mat4TRS(sx, sy + 0.18, sz, 0, 0, 0, 0.16, 0.16, 0.16), 1.0, 0.25, 0.32, 1, pulse * 0.9);
      if (spike.state === 'planted') {
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        gl.depthMask(false);
        this.drawMesh(this.boxMesh, mat4TRS(sx, 0.03, sz, 0, 0, 0, 2.2, 0.04, 2.2), 1.0, 0.2, 0.28, 0.22 + pulse * 0.2, 0.4);
        gl.depthMask(true);
        gl.disable(gl.BLEND);
      }
    }

    // 4. Anchor Markers (Phoenix Ult / Hush Flow)
    if (player && player.ultAnchor) {
      this.drawMesh(this.sphereMesh, mat4TRS(player.ultAnchor.x, player.ultAnchor.y + 0.8, player.ultAnchor.z, 0, time * 2, 0, 0.24, 0.6, 0.24), 1.0, 0.45, 0.12, 1, 0.85);
    }
    if (player && player.flowAnchor) {
      this.drawMesh(this.sphereMesh, mat4TRS(player.flowAnchor.x, player.flowAnchor.y + 0.7, player.flowAnchor.z, 0, time * 3, 0, 0.22, 0.5, 0.22), 0.75, 0.45, 1.0, 1, 0.9);
    }

    // 5. Detailed Characters
    for (const a of actors) {
      if (!a.alive || a.isLocalPlayer) continue;
      this.drawActor(a, time);
    }

    // 6. Projectiles (Orbs, Bolts, Owl Drone, Suspension Sphere)
    for (const pr of projectiles) {
      const rgb = hexToRgb(pr.color || '#38BDF8');
      if (pr.type === 'owl_drone') {
        this.drawMesh(this.boxMesh, mat4TRS(pr.x, pr.y, pr.z, 0, time * 3, 0, 0.36, 0.14, 0.28), 0.25, 0.68, 0.95, 1.0, 0.4);
        this.drawMesh(this.boxMesh, mat4TRS(pr.x, pr.y + 0.08, pr.z, 0, time * 14, 0, 0.52, 0.03, 0.08), 0.85, 0.95, 1.0, 1.0, 0.7);
      } else {
        this.drawMesh(this.sphereMesh, mat4TRS(pr.x, pr.y, pr.z, 0, 0, 0, pr.radius || 0.13, pr.radius || 0.13, pr.radius || 0.13), rgb[0], rgb[1], rgb[2], 1.0, 0.95);
      }
    }

    // 7. Translucent Effects (Barriers, Mollies, Walls, Finishers, Pings, Tracers, Particles, Smokes)
    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.depthMask(false);

    if (phase === 'BUY') {
      const pulse = 0.22 + 0.08 * Math.sin(time * 4.5);
      for (const bar of BUY_BARRIERS) {
        const cx = (bar.minX + bar.maxX) * 0.5, cy = (bar.minY + bar.maxY) * 0.5, cz = (bar.minZ + bar.maxZ) * 0.5;
        const sx = bar.maxX - bar.minX, sy = bar.maxY - bar.minY, sz = bar.maxZ - bar.minZ;
        const isEnemyBarrier = bar.team !== (player ? player.team : 'attack');
        if (isEnemyBarrier) {
          this.drawMesh(this.boxMesh, mat4TRS(cx, cy, cz, 0, 0, 0, sx, sy, sz), 1.0, 0.27, 0.33, pulse, 0.5);
        } else {
          this.drawMesh(this.boxMesh, mat4TRS(cx, cy, cz, 0, 0, 0, sx, sy, sz), 0.0, 0.96, 0.83, pulse, 0.5);
        }
      }
    }

    // Mollies / Hush Suspension Field
    for (const m of mollies) {
      if (m.type === 'suspension') {
        this.drawMesh(this.sphereMesh, mat4TRS(m.x, 1.8, m.z, 0, time * 2, 0, m.radius, m.radius * 0.85, m.radius), 0.65, 0.35, 1.0, 0.28, 0.85);
      } else {
        const flicker = 0.85 + 0.15 * Math.sin(time * 18 + m.x);
        this.drawMesh(this.sphereMesh, mat4TRS(m.x, 0.06, m.z, 0, 0, 0, m.radius * flicker, 0.15, m.radius * flicker), 1.0, 0.38, 0.08, 0.58, 0.9);
      }
    }

    // Blaze Walls
    for (const w of walls) {
      const cx = (w.minX + w.maxX) * 0.5, cy = (w.minY + w.maxY) * 0.5, cz = (w.minZ + w.maxZ) * 0.5;
      this.drawMesh(this.boxMesh, mat4TRS(cx, cy, cz, 0, 0, 0, w.maxX - w.minX, w.maxY - w.minY, w.maxZ - w.minZ), 1.0, 0.35, 0.1, 0.90, 0.8);
    }

    // Prime Kill Finishers (Gold + Cyan Wolf/Crystal Spire & Shockwave Ring)
    if (finishers) {
      for (const fn of finishers) {
        const t = 1 - fn.life / fn.maxLife;
        const alpha = Math.min(1, fn.life * 1.4);
        const h = 3.8 * Math.min(1, t * 4.5);
        // Inner cyan energy beam
        this.drawMesh(this.boxMesh, mat4TRS(fn.x, h * 0.5, fn.z, 0, time * 3.5, 0, 0.35, h, 0.35), 0.12, 0.95, 1.0, alpha * 0.85, 1.0);
        // Rotating gold crystalline prism
        this.drawMesh(this.boxMesh, mat4TRS(fn.x, 1.3 + Math.sin(time * 5) * 0.15, fn.z, 0.55, time * 2.8, 0.55, 0.58, 0.58, 0.58), 1.0, 0.80, 0.22, alpha * 0.95, 0.95);
        // Expanding floor pulse ring
        const ringR = 0.6 + t * 3.4;
        this.drawMesh(this.boxMesh, mat4TRS(fn.x, 0.05, fn.z, 0, time * 2, 0, ringR, 0.06, ringR), 0.25, 0.90, 1.0, alpha * 0.45, 0.9);
      }
    }

    // 3D Tactical Pings (Z key)
    if (pings) {
      for (const pg of pings) {
        const alpha = Math.min(1, pg.life);
        const bob = Math.sin(time * 6) * 0.14;
        this.drawMesh(this.boxMesh, mat4TRS(pg.x, pg.y + 1.4, pg.z, 0, 0, 0, 0.06, 2.8, 0.06), 0.1, 0.95, 0.85, alpha * 0.5, 1.0);
        this.drawMesh(this.boxMesh, mat4TRS(pg.x, pg.y + 0.65 + bob, pg.z, 0.78, time * 2.5, 0.78, 0.26, 0.26, 0.26), 1.0, 0.82, 0.18, alpha * 0.95, 1.0);
      }
    }

    // Tracers (including Sova Hunter's Fury massive beams)
    for (const tr of tracers) {
      const dx = tr.x2 - tr.x1, dy = tr.y2 - tr.y1, dz = tr.z2 - tr.z1;
      const len = Math.hypot(dx, dy, dz);
      if (len > 0.05) {
        const mx = (tr.x1 + tr.x2) * 0.5, my = (tr.y1 + tr.y2) * 0.5, mz = (tr.z1 + tr.z2) * 0.5;
        const yaw = Math.atan2(-dx, -dz);
        const pitch = Math.atan2(dy, Math.hypot(dx, dz));
        const alpha = Math.max(0, tr.life / tr.maxLife);
        const rgb = tr.rgb || [1.0, 0.88, 0.45];
        const thick = tr.thick || 0.028;
        this.drawMesh(this.boxMesh, mat4TRS(mx, my, mz, pitch, yaw, 0, thick, thick, len), rgb[0], rgb[1], rgb[2], alpha * 0.9, 1.0);
      }
    }

    // Particles
    for (const pt of particles) {
      const alpha = Math.max(0, pt.life / pt.maxLife);
      const s = pt.size * (0.5 + 0.5 * alpha);
      this.drawMesh(this.boxMesh, mat4TRS(pt.x, pt.y, pt.z, time * 5, time * 4, 0, s, s, s), pt.r, pt.g, pt.b, alpha, 0.95);
    }

    // Smokes
    for (const sm of smokes) {
      const fade = sm.life < 1.0 ? sm.life : 1.0;
      const r = sm.radius * (sm.life > sm.maxLife - 0.3 ? (sm.maxLife - sm.life) / 0.3 : 1.0);
      const rgb = sm.rgb || [0.55, 0.62, 0.72];
      gl.depthMask(true);
      this.drawMesh(this.sphereMesh, mat4TRS(sm.x, sm.y, sm.z, 0, 0, 0, r * 0.88, r * 0.88, r * 0.88), rgb[0] * 0.8, rgb[1] * 0.8, rgb[2] * 0.8, 0.96 * fade, 0.05);
      gl.depthMask(false);
      this.drawMesh(this.sphereMesh, mat4TRS(sm.x, sm.y, sm.z, 0, 0, 0, r, r, r), rgb[0], rgb[1], rgb[2], 0.55 * fade, 0.15);
    }

    gl.depthMask(true);
    gl.disable(gl.BLEND);

    // 8. Recon-Revealed Outlines through walls
    for (const a of actors) {
      if (!a.alive || a.isLocalPlayer || (player && a.team === player.team)) continue;
      if (a.revealedTimer > 0) {
        gl.disable(gl.DEPTH_TEST);
        gl.enable(gl.BLEND);
        gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
        this.drawMesh(this.boxMesh, mat4TRS(a.x, a.y + 0.9, a.z, 0, a.yaw, 0, 0.52, 1.65, 0.36), 1.0, 0.25, 0.3, 0.45, 1.0);
        gl.disable(gl.BLEND);
        gl.enable(gl.DEPTH_TEST);
      }
    }

    // 9. First-Person Viewmodel with Valorant Draw/Equip Animation & Prime Skins
    if (player && player.alive && !state.isScoped) {
      this.drawViewmodel(player, time);
    }
  }

  // Detailed Tactical Agent Character Model
  drawActor(a, time) {
    const isEnemy = a.isEnemy;
    const primary = isEnemy ? [0.88, 0.20, 0.26] : [0.12, 0.72, 0.78];
    const armorDark = isEnemy ? [0.18, 0.14, 0.20] : [0.14, 0.22, 0.28];
    const clothCol = isEnemy ? [0.28, 0.22, 0.26] : [0.20, 0.28, 0.34];
    const skinCol = [0.86, 0.71, 0.59];
    const visorCol = isEnemy ? [1.0, 0.32, 0.38] : [0.0, 0.96, 0.83];

    const crouchScale = a.crouching ? 0.72 : 1.0;
    const walkAmp = Math.min(1, a.speed / 4.5) * 0.46;
    const swing = Math.sin(time * 11 + a.idNum * 1.7) * walkAmp;

    const cosY = Math.cos(a.yaw), sinY = Math.sin(a.yaw);
    const rx = cosY, rz = -sinY;   // actor right vector
    const fx = -sinY, fz = -cosY;  // actor forward vector

    // 1. Boots & Legs (Upper thigh + Lower shin + Tactical boot)
    const legH = 0.68 * crouchScale;
    const hipOff = 0.13;
    for (const side of [-1, 1]) {
      const ang = side * swing;
      const lx = a.x + rx * hipOff * side;
      const lz = a.z + rz * hipOff * side;
      // Thigh
      this.drawMesh(this.boxMesh, mat4TRS(lx, a.y + legH * 0.70, lz, ang, a.yaw, 0, 0.17, legH * 0.48, 0.19), clothCol[0], clothCol[1], clothCol[2]);
      // Knee pad
      this.drawMesh(this.boxMesh, mat4TRS(lx + fx * 0.05, a.y + legH * 0.45, lz + fz * 0.05, ang, a.yaw, 0, 0.15, 0.10, 0.12), armorDark[0], armorDark[1], armorDark[2]);
      // Shin
      this.drawMesh(this.boxMesh, mat4TRS(lx, a.y + legH * 0.26, lz, ang, a.yaw, 0, 0.15, legH * 0.42, 0.17), armorDark[0], armorDark[1], armorDark[2]);
      // Tactical Boot
      this.drawMesh(this.boxMesh, mat4TRS(lx + fx * 0.04, a.y + 0.07, lz + fz * 0.04, ang * 0.5, a.yaw, 0, 0.16, 0.13, 0.24), 0.10, 0.11, 0.14);
    }

    // 2. Waist Belt & Holster
    const torsoH = 0.64 * crouchScale;
    const waistY = a.y + legH;
    this.drawMesh(this.boxMesh, mat4TRS(a.x, waistY + 0.05, a.z, 0, a.yaw, 0, 0.44, 0.11, 0.27), 0.12, 0.13, 0.16);
    this.drawMesh(this.boxMesh, mat4TRS(a.x + rx * 0.24, waistY - 0.04, a.z + rz * 0.24, 0, a.yaw, 0, 0.06, 0.16, 0.12), primary[0], primary[1], primary[2]);

    // 3. Torso (Undershirt + Tactical Chest Plate + Collar + Shoulder Pads)
    const torsoY = waistY + torsoH * 0.5;
    this.drawMesh(this.boxMesh, mat4TRS(a.x, torsoY, a.z, 0, a.yaw, 0, 0.42, torsoH, 0.24), clothCol[0], clothCol[1], clothCol[2]);
    // Chest Armor Vest
    this.drawMesh(this.boxMesh, mat4TRS(a.x, torsoY + 0.06 * crouchScale, a.z, 0, a.yaw, 0, 0.46, torsoH * 0.65, 0.28), primary[0], primary[1], primary[2], 1.0, a.flashedTimer > 0 ? 0.4 : 0.06);
    // Collar / Backpack detail
    this.drawMesh(this.boxMesh, mat4TRS(a.x - fx * 0.13, torsoY + 0.08 * crouchScale, a.z - fz * 0.13, 0, a.yaw, 0, 0.30, torsoH * 0.52, 0.12), armorDark[0], armorDark[1], armorDark[2]);
    // Shoulder Pauldrons
    for (const side of [-1, 1]) {
      this.drawMesh(this.boxMesh, mat4TRS(a.x + rx * 0.26 * side, torsoY + torsoH * 0.36, a.z + rz * 0.26 * side, 0, a.yaw, -0.2 * side, 0.15, 0.14, 0.20), armorDark[0], armorDark[1], armorDark[2]);
    }

    // 4. Neck, Detailed Head, Hair/Hood & Glowing Visor
    const neckY = waistY + torsoH;
    this.drawMesh(this.boxMesh, mat4TRS(a.x, neckY + 0.04, a.z, 0, a.yaw, 0, 0.13, 0.10, 0.13), skinCol[0], skinCol[1], skinCol[2]);
    const headY = neckY + 0.20;
    this.drawMesh(this.boxMesh, mat4TRS(a.x, headY, a.z, a.pitch * 0.5, a.yaw, 0, 0.23, 0.26, 0.24), skinCol[0], skinCol[1], skinCol[2]);
    // Tactical Hood / Hair Cap
    this.drawMesh(this.boxMesh, mat4TRS(a.x - fx * 0.02, headY + 0.09, a.z - fz * 0.02, a.pitch * 0.5, a.yaw, 0, 0.25, 0.13, 0.26), armorDark[0], armorDark[1], armorDark[2]);
    // Glowing Visor Strip
    this.drawMesh(this.boxMesh, mat4TRS(a.x + fx * 0.125, headY + 0.02, a.z + fz * 0.125, a.pitch * 0.5, a.yaw, 0, 0.20, 0.065, 0.04), visorCol[0], visorCol[1], visorCol[2], 1.0, 0.75);

    // 5. Arms & Held Rifle
    const armY = torsoY + torsoH * 0.18;
    // Right arm holding grip
    this.drawMesh(this.boxMesh, mat4TRS(a.x + rx * 0.26 + fx * 0.14, armY - 0.05, a.z + rz * 0.26 + fz * 0.14, a.pitch * 0.5 - 0.5, a.yaw, 0, 0.11, 0.11, 0.34), clothCol[0], clothCol[1], clothCol[2]);
    // Left arm supporting barrel
    this.drawMesh(this.boxMesh, mat4TRS(a.x - rx * 0.12 + fx * 0.24, armY - 0.07, a.z - rz * 0.12 + fz * 0.24, a.pitch * 0.5 - 0.4, a.yaw - 0.4, 0, 0.10, 0.10, 0.36), clothCol[0], clothCol[1], clothCol[2]);

    // Held Weapon (Receiver + Barrel + Mag)
    const wx = a.x + rx * 0.14 + fx * 0.34;
    const wz = a.z + rz * 0.14 + fz * 0.34;
    this.drawMesh(this.boxMesh, mat4TRS(wx, armY - 0.02, wz, a.pitch * 0.5, a.yaw, 0, 0.065, 0.085, 0.48), 0.14, 0.16, 0.21);
    this.drawMesh(this.boxMesh, mat4TRS(wx + fx * 0.24, armY, wz + fz * 0.24, a.pitch * 0.5, a.yaw, 0, 0.032, 0.032, 0.30), 0.09, 0.10, 0.13);

    // Status Cues (Flash / Concussed / Suspended)
    if (a.flashedTimer > 0) {
      this.drawMesh(this.sphereMesh, mat4TRS(a.x, headY + 0.32, a.z, 0, 0, 0, 0.12, 0.12, 0.12), 1.0, 0.96, 0.6, 1.0, 1.0);
    }
    if (a.concussTimer > 0) {
      this.drawMesh(this.boxMesh, mat4TRS(a.x, headY + 0.28, a.z, 0, time * 7, 0, 0.36, 0.04, 0.36), 0.75, 0.4, 1.0, 1.0, 0.9);
    }
  }

  // First-Person Viewmodel with Valorant Draw/Equip Motion & Prime Skins
  drawViewmodel(player, time) {
    const gl = this.gl;
    gl.clear(gl.DEPTH_BUFFER_BIT);

    const vmProj = mat4Perspective(62 * Math.PI / 180, this.aspect, 0.02, 10);
    const vmView = mat4Identity();
    gl.uniformMatrix4fv(this.uProj, false, vmProj);
    gl.uniformMatrix4fv(this.uView, false, vmView);
    gl.uniform3f(this.uCamPos, 0, 0, 0);

    const wId = player.weaponId;
    const isPrimeGun = player.gunSkin === 'prime';
    const knifeSkin = player.knifeSkin || 'default';

    const walkBob = Math.min(1, player.speed / 5.5);
    const bobX = Math.cos(time * 9) * 0.011 * walkBob;
    const bobY = Math.abs(Math.sin(time * 9)) * 0.013 * walkBob;
    const recoilKick = player.viewmodelKick || 0;
    const reloadTilt = player.reloadTimer > 0 ? -0.55 * Math.sin(Math.min(1, player.reloadTimer / 0.4) * Math.PI * 0.5) : 0;

    // Valorant-style Equip / Draw Animation curve
    let eqOffX = 0, eqOffY = 0, eqOffZ = 0, eqPitch = 0, eqRoll = 0, eqSpin = 0;
    if (player.equipTimer > 0 && player.equipDuration > 0) {
      const t = Math.max(0, Math.min(1, player.equipTimer / player.equipDuration)); // 1 -> 0
      const ease = t * t;
      // Slide / bolt rack pulse midway through draw
      const cockPulse = Math.exp(-Math.pow((t - 0.35) * 6, 2));
      eqOffX = ease * 0.14 - cockPulse * 0.02;
      eqOffY = -ease * 0.30 + cockPulse * 0.025;
      eqOffZ = ease * 0.18 + cockPulse * 0.03;
      eqPitch = -ease * 0.72 + cockPulse * 0.14;
      eqRoll = ease * 0.55;
      eqSpin = t * Math.PI * 2;
    }

    const bx = 0.25 + bobX + eqOffX + (player.isAds ? -0.11 : 0);
    const by = -0.22 - bobY + eqOffY + reloadTilt * 0.15;
    const bz = -0.46 + eqOffZ + recoilKick * 0.09;
    const pitchKick = recoilKick * 0.22 + reloadTilt + eqPitch;

    if (wId === 'knife') {
      const slash = player.meleeAnim > 0 ? Math.sin(player.meleeAnim * 18) * 0.85 : 0;
      if (knifeSkin === 'prime_karambit') {
        // Prime Karambit: spin on equip, gold finger ring, purple grip, glowing cyan curved blade
        const spin = eqSpin * 0.8 + slash;
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.01, by - 0.03, bz + 0.05, 0.2 + spin, -0.35, 0.25 + eqRoll, 0.042, 0.042, 0.042), 0.95, 0.76, 0.22, 1, 0.15); // Gold ring
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.02, by - 0.01, bz - 0.01, 0.2 + spin, -0.35, 0.25 + eqRoll, 0.028, 0.034, 0.11), 0.42, 0.18, 0.65); // Purple grip
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.04, by + 0.03, bz - 0.10, 0.5 + spin, -0.35, 0.25 + eqRoll, 0.012, 0.045, 0.13), 0.10, 0.95, 1.0, 1, 0.85); // Cyan curve 1
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.06, by + 0.01, bz - 0.17, 1.15 + spin, -0.35, 0.25 + eqRoll, 0.010, 0.035, 0.11), 0.10, 0.95, 1.0, 1, 0.95); // Cyan tip
      } else if (knifeSkin === 'prime_axe') {
        // Prime Axe: gold/purple haft + wide glowing cyan axe blade
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.02, by - 0.04, bz + 0.02, 0.25 + slash + eqPitch, -0.3, 0.18 + eqRoll, 0.026, 0.026, 0.28), 0.42, 0.18, 0.65);
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.04, by + 0.04, bz - 0.11, 0.25 + slash + eqPitch, -0.3, 0.18 + eqRoll, 0.018, 0.13, 0.10), 0.95, 0.76, 0.22, 1, 0.1);
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.05, by + 0.06, bz - 0.15, 0.25 + slash + eqPitch, -0.3, 0.18 + eqRoll, 0.010, 0.16, 0.06), 0.10, 0.95, 1.0, 1, 0.9);
      } else {
        // Default Tactical Knife
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.02, by - 0.02, bz + 0.04, 0.3 + slash + eqPitch, -0.35, 0.2 + eqRoll, 0.032, 0.032, 0.14), 0.15, 0.18, 0.22);
        this.drawMesh(this.boxMesh, mat4TRS(bx - 0.04, by + 0.04, bz - 0.10, 0.2 + slash + eqPitch, -0.35, 0.2 + eqRoll, 0.014, 0.055, 0.24), 0.0, 0.96, 0.83, 1.0, 0.35);
      }
      return;
    }

    if (wId === 'bladestorm') {
      for (let i = 0; i < player.ammo; i++) {
        const angle = (i - (player.ammo - 1) * 0.5) * 0.28;
        const fx = 0.18 * Math.sin(angle) + bobX + eqOffX;
        const fy = -0.18 + Math.sin(time * 5 + i) * 0.015 + eqOffY;
        const fz = -0.42 + Math.abs(angle) * 0.05;
        this.drawMesh(this.boxMesh, mat4TRS(fx, fy, fz, 0.15 + eqPitch, 0, -angle * 0.6, 0.016, 0.04, 0.20), 0.22, 0.82, 1.0, 1.0, 0.85);
      }
      return;
    }

    // Gun Skin Colors (Default vs Prime)
    const primeWhite  = [0.92, 0.93, 0.96];
    const primeGold   = [0.96, 0.76, 0.22];
    const primePurple = [0.42, 0.18, 0.68];
    const primeCyan   = [0.10, 0.95, 1.00];

    if (wId === 'classic' || wId === 'sheriff') {
      const isSheriff = wId === 'sheriff';
      const gripCol  = isPrimeGun ? primePurple : [0.12, 0.14, 0.18];
      const slideCol = isPrimeGun ? primeWhite  : (isSheriff ? [0.75, 0.58, 0.25] : [0.22, 0.26, 0.33]);
      this.drawMesh(this.boxMesh, mat4TRS(bx, by - 0.04, bz + 0.05, 0.25 + pitchKick, 0, eqRoll, 0.038, 0.11, 0.05), gripCol[0], gripCol[1], gripCol[2]);
      this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.025, bz - (isSheriff ? 0.04 : 0.01), pitchKick, 0, eqRoll, 0.042, 0.05, isSheriff ? 0.28 : 0.21), slideCol[0], slideCol[1], slideCol[2], 1.0, 0.06);
      if (isPrimeGun) {
        this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.052, bz - 0.02, pitchKick, 0, eqRoll, 0.028, 0.014, 0.18), primeGold[0], primeGold[1], primeGold[2], 1, 0.2);
        this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.025, bz - 0.02, pitchKick, 0, eqRoll, 0.046, 0.016, 0.06), primeCyan[0], primeCyan[1], primeCyan[2], 1, 0.95);
      } else if (isSheriff) {
        this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.015, bz + 0.01, pitchKick, 0, eqRoll, 0.058, 0.055, 0.075), 0.28, 0.30, 0.36);
      }
    } else {
      const isOp = wId === 'operator';
      const isPhantom = wId === 'phantom';
      const isSpectre = wId === 'spectre';
      const bodyCol = isPrimeGun
        ? primeWhite
        : (isOp ? [0.78, 0.22, 0.38] : isPhantom ? [0.35, 0.25, 0.52] : isSpectre ? [0.20, 0.45, 0.65] : [0.78, 0.20, 0.26]);

      // Main receiver
      this.drawMesh(this.boxMesh, mat4TRS(bx, by, bz, pitchKick, 0, eqRoll, 0.055, 0.075, isOp ? 0.42 : 0.34), bodyCol[0], bodyCol[1], bodyCol[2], 1.0, 0.06);
      // Barrel
      const barrelCol = isPrimeGun ? primeGold : [0.14, 0.16, 0.20];
      this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.015, bz - (isOp ? 0.38 : 0.26), pitchKick, 0, eqRoll, 0.028, 0.028, isOp ? 0.40 : 0.26), barrelCol[0], barrelCol[1], barrelCol[2]);
      if (isPhantom || isSpectre) {
        const silCol = isPrimeGun ? primePurple : [0.10, 0.12, 0.15];
        this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.015, bz - 0.40, pitchKick, 0, eqRoll, 0.036, 0.036, 0.16), silCol[0], silCol[1], silCol[2]);
      }
      // Magazine / Energy Cell
      const magCol = isPrimeGun ? primeCyan : [0.16, 0.18, 0.22];
      this.drawMesh(this.boxMesh, mat4TRS(bx, by - 0.07, bz - 0.04, 0.18 + pitchKick, 0, eqRoll, 0.032, 0.12, 0.055), magCol[0], magCol[1], magCol[2], 1.0, isPrimeGun ? 0.85 : 0);
      // Optic / Top Rail
      const topCol = isPrimeGun ? primeGold : [0.10, 0.12, 0.16];
      this.drawMesh(this.boxMesh, mat4TRS(bx, by + 0.055, bz + 0.02, pitchKick, 0, eqRoll, isOp ? 0.045 : 0.03, isOp ? 0.045 : 0.028, isOp ? 0.20 : 0.09), topCol[0], topCol[1], topCol[2]);

      if (isPrimeGun) {
        // Glowing cyan core strip along side of receiver + purple lower grip
        this.drawMesh(this.boxMesh, mat4TRS(bx, by - 0.01, bz - 0.02, pitchKick, 0, eqRoll, 0.060, 0.018, 0.18), primeCyan[0], primeCyan[1], primeCyan[2], 1, 0.95);
        this.drawMesh(this.boxMesh, mat4TRS(bx, by - 0.055, bz + 0.11, 0.22 + pitchKick, 0, eqRoll, 0.036, 0.09, 0.045), primePurple[0], primePurple[1], primePurple[2]);
      }
    }

    if (player.muzzleFlash > 0) {
      const fCol = isPrimeGun ? [0.15, 0.95, 1.0] : [1.0, 0.85, 0.35];
      this.drawMesh(this.sphereMesh, mat4TRS(bx, by + 0.02, bz - 0.44, 0, 0, 0, 0.068, 0.068, 0.095), fCol[0], fCol[1], fCol[2], 1.0, 1.0);
    }
  }
}


// === ai.js ===
// Tactical AI Controller for ally and enemy agents
const BOT_NAMES_ALLY = ['JETT-AI', 'SOVA-AI', 'OMEN-AI', 'SAGE-AI'];
const BOT_NAMES_ENEMY = ['PHOENIX', 'REYNA', 'VIPER', 'CYPHER', 'KILLJOY'];

const DIFFICULTY_PRESETS = {
  easy:   { reaction: 0.45, aimError: 0.085, burstLen: 0.35, label: '쉬움 (EASY)' },
  normal: { reaction: 0.27, aimError: 0.048, burstLen: 0.45, label: '보통 (NORMAL)' },
  hard:   { reaction: 0.16, aimError: 0.025, burstLen: 0.55, label: '어려움 (HARD)' },
};

function botBuyEquipment(bot) {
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

function assignBotPlan(bot, roundTargetSite) {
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

function updateBotAI(bot, dt, gameState, fireCallback) {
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


// === game.js ===
// Core Game Engine: FPS controller, Valorant equip motion, Prime finisher, Z-ping, 4 agents' skills, Ascent loop
function clamp(v, min, max) { return Math.max(min, Math.min(max, v)); }

class ValorantGame {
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
      equipTimer: 0,
      equipDuration: 0.35,
      fireCooldown: 0,
      recoilPitch: 0,
      recoilYaw: 0,
      spreadBloom: 0,
      viewmodelKick: 0,
      muzzleFlash: 0,
      meleeAnim: 0,
      isAds: false,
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
    p.isAds = false;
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


// === ui.js ===
// UI Controller: Main Menu (4 Agents, Free Skins, Solo/Squad), Tactical HUD, Buy Menu, Crosshair, Scoreboard
class GameUI {
  constructor() {
    this.selectedAgent = 'jett';
    this.selectedDiff = 'normal';
    this.selectedSide = 'attack';
    this.selectedGunSkin = 'prime';
    this.selectedKnifeSkin = 'prime_karambit';
    this.soloMode = true;

    this.el = {
      menuScreen: document.getElementById('menu-screen'),
      hud: document.getElementById('hud'),
      buyModal: document.getElementById('buy-modal'),
      pauseModal: document.getElementById('pause-modal'),
      scoreboardModal: document.getElementById('scoreboard-modal'),
      matchEndModal: document.getElementById('match-end-modal'),
      pointerPrompt: document.getElementById('pointer-prompt'),
      scopeOverlay: document.getElementById('scope-overlay'),
      flashOverlay: document.getElementById('flash-overlay'),
      damageOverlay: document.getElementById('damage-overlay'),
      banner: document.getElementById('round-banner'),
      bannerTitle: document.getElementById('banner-title'),
      bannerSub: document.getElementById('banner-sub'),
      killBanner: document.getElementById('kill-banner'),
      hitmarker: document.getElementById('hitmarker'),
      spikeProgressWrap: document.getElementById('spike-progress-wrap'),
      spikeProgressLabel: document.getElementById('spike-progress-label'),
      spikeProgressFill: document.getElementById('spike-progress-fill'),
      actionHint: document.getElementById('action-hint'),
      spectateBanner: document.getElementById('spectate-banner'),
    };

    this.buildAgentCards();
    this.buildSkinSelectors();
    this.bindMenuEvents();
    this.bindCrosshairSettings();

    try {
      this.game = new ValorantGame(this);
    } catch (err) {
      console.error(err);
      this.game = null;
      alert('3D WebGL2 초기화 오류: ' + err.message);
    }
  }

  buildAgentCards() {
    const container = document.getElementById('agent-cards');
    container.innerHTML = '';
    for (const ag of Object.values(AGENTS)) {
      const card = document.createElement('div');
      card.className = `agent-card ${ag.id === this.selectedAgent ? 'selected' : ''}`;
      card.style.setProperty('--agent-color', ag.color);
      card.innerHTML = `
        <div class="agent-role">${ag.role}</div>
        <div class="agent-name">${ag.name}</div>
        <p class="agent-desc">${ag.desc}</p>
        <div class="agent-ab-list">
          <div><span class="ab-key">C</span> ${ag.abilities.C.name}</div>
          <div><span class="ab-key">Q</span> ${ag.abilities.Q.name}</div>
          <div><span class="ab-key">E</span> ${ag.abilities.E.name}</div>
          <div><span class="ab-key ult">X</span> ${ag.abilities.X.name}</div>
        </div>
      `;
      card.addEventListener('click', () => {
        this.selectedAgent = ag.id;
        this.buildAgentCards();
      });
      container.appendChild(card);
    }
  }

  buildSkinSelectors() {
    const gunWrap = document.getElementById('gun-skin-list');
    gunWrap.innerHTML = '';
    for (const sk of Object.values(GUN_SKINS)) {
      const btn = document.createElement('button');
      btn.className = `opt-btn skin-btn ${sk.id === this.selectedGunSkin ? 'active' : ''}`;
      btn.innerHTML = `${sk.name} <span class="free-tag">공짜</span>`;
      btn.title = sk.desc;
      btn.addEventListener('click', () => {
        this.selectedGunSkin = sk.id;
        this.buildSkinSelectors();
      });
      gunWrap.appendChild(btn);
    }

    const knifeWrap = document.getElementById('knife-skin-list');
    knifeWrap.innerHTML = '';
    for (const sk of Object.values(KNIFE_SKINS)) {
      const btn = document.createElement('button');
      btn.className = `opt-btn skin-btn ${sk.id === this.selectedKnifeSkin ? 'active' : ''}`;
      btn.innerHTML = `${sk.name} <span class="free-tag">공짜</span>`;
      btn.title = sk.desc;
      btn.addEventListener('click', () => {
        this.selectedKnifeSkin = sk.id;
        this.buildSkinSelectors();
      });
      knifeWrap.appendChild(btn);
    }
  }

  bindMenuEvents() {
    document.querySelectorAll('.diff-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.diff-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedDiff = btn.dataset.diff;
      });
    });

    document.querySelectorAll('.side-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.side-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.selectedSide = btn.dataset.side;
      });
    });

    document.querySelectorAll('.team-mode-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.team-mode-btn').forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        this.soloMode = btn.dataset.mode === 'solo';
      });
    });

    document.getElementById('start-match-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.startMatch(
        this.selectedAgent,
        this.selectedDiff,
        this.selectedSide,
        this.selectedGunSkin,
        this.selectedKnifeSkin,
        this.soloMode
      );
    });

    document.getElementById('close-buy-btn').addEventListener('click', () => this.game?.closeBuyMenu());
    document.getElementById('ready-combat-btn').addEventListener('click', () => this.game?.skipBuyPhase());

    document.getElementById('resume-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.pauseMenuOpen = false;
      this.setPauseMenu(false);
      this.game.requestPointerLock();
    });

    document.getElementById('quit-menu-btn').addEventListener('click', () => {
      if (!this.game) return;
      this.game.phase = 'MENU';
      this.game.pauseMenuOpen = false;
      this.setPauseMenu(false);
      this.el.hud.classList.add('hidden');
      this.el.menuScreen.classList.remove('hidden');
      document.exitPointerLock?.();
    });

    document.getElementById('play-again-btn').addEventListener('click', () => {
      this.el.matchEndModal.classList.add('hidden');
      this.game?.startMatch(
        this.selectedAgent,
        this.selectedDiff,
        this.selectedSide,
        this.selectedGunSkin,
        this.selectedKnifeSkin,
        this.soloMode
      );
    });

    document.getElementById('back-lobby-btn').addEventListener('click', () => {
      this.el.matchEndModal.classList.add('hidden');
      this.el.hud.classList.add('hidden');
      this.el.menuScreen.classList.remove('hidden');
      if (this.game) this.game.phase = 'MENU';
    });

    this.el.pointerPrompt.addEventListener('click', () => this.game?.requestPointerLock());
  }

  bindCrosshairSettings() {
    const sensSlider = document.getElementById('sens-slider');
    const sensVal = document.getElementById('sens-val');
    sensSlider.addEventListener('input', () => {
      const v = parseFloat(sensSlider.value);
      if (this.game) this.game.sensitivity = v * 0.001;
      sensVal.textContent = v.toFixed(1);
    });

    const chLen = document.getElementById('ch-len');
    const chGap = document.getElementById('ch-gap');
    const chThick = document.getElementById('ch-thick');
    const chColor = document.getElementById('ch-color');
    const chDyn = document.getElementById('ch-dyn');

    const syncCh = () => {
      if (!this.game) return;
      this.game.crosshair.length = parseInt(chLen.value, 10);
      this.game.crosshair.gap = parseInt(chGap.value, 10);
      this.game.crosshair.thickness = parseInt(chThick.value, 10);
      this.game.crosshair.color = chColor.value;
      this.game.crosshair.dynamic = chDyn.checked;
    };
    [chLen, chGap, chThick, chColor, chDyn].forEach((el) => el.addEventListener('input', syncCh));
  }

  showInGame() {
    this.el.menuScreen.classList.add('hidden');
    this.el.hud.classList.remove('hidden');
    this.el.matchEndModal.classList.add('hidden');
  }

  onPointerLockChange(locked) {
    if (!this.game) return;
    if (locked || this.game.buyMenuOpen || this.game.pauseMenuOpen || this.game.phase === 'MENU' || this.game.phase === 'MATCH_END') {
      this.el.pointerPrompt.classList.add('hidden');
    } else {
      this.el.pointerPrompt.classList.remove('hidden');
    }
  }

  setBuyMenu(open) {
    this.el.buyModal.classList.toggle('hidden', !open);
    if (open) this.el.pointerPrompt.classList.add('hidden');
  }

  setPauseMenu(open) {
    this.el.pauseModal.classList.toggle('hidden', !open);
    if (open) this.el.pointerPrompt.classList.add('hidden');
  }

  showBanner(title, sub, color = '#FFFFFF') {
    this.el.bannerTitle.textContent = title;
    this.el.bannerTitle.style.color = color;
    this.el.bannerSub.textContent = sub;
    this.el.banner.classList.remove('hidden');
    clearTimeout(this._bannerTimeout);
    this._bannerTimeout = setTimeout(() => this.el.banner.classList.add('hidden'), 3000);
  }

  updateBuyMenu() {
    const g = this.game;
    if (!g || !g.player) return;
    const p = g.player;

    document.getElementById('buy-credits').textContent = `${p.credits.toLocaleString()} CR`;

    const wGrid = document.getElementById('buy-weapons-grid');
    wGrid.innerHTML = '';
    for (const id of BUY_MENU_ITEMS) {
      const w = WEAPONS[id];
      const owned = p.weaponPrimary === id || p.weaponSidearm === id;
      const canBuy = p.credits >= w.cost && !owned;
      const btn = document.createElement('button');
      btn.className = `buy-item ${owned ? 'owned' : ''} ${!canBuy && !owned ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">${p.gunSkin === 'prime' ? '프라임 ' : ''}${w.name}</span>
          <span class="buy-item-cost">${w.cost === 0 ? 'FREE' : w.cost}</span>
        </div>
        <div class="buy-item-meta">${w.enName} · HS ${w.damage.head} / BD ${w.damage.body}</div>
      `;
      btn.addEventListener('click', () => g.buyWeapon(id));
      wGrid.appendChild(btn);
    }

    const aGrid = document.getElementById('buy-armor-grid');
    aGrid.innerHTML = '';
    [
      { id: 'light', name: '경량 방어구 (+25)', cost: ECONOMY.LIGHT_SHIELD_COST, val: 25 },
      { id: 'heavy', name: '중형 방어구 (+50)', cost: ECONOMY.HEAVY_SHIELD_COST, val: 50 },
    ].forEach((ar) => {
      const owned = p.armor >= ar.val;
      const actualCost = (ar.id === 'heavy' && p.armor === 25) ? ar.cost - ECONOMY.LIGHT_SHIELD_COST : ar.cost;
      const canBuy = !owned && p.credits >= actualCost;
      const btn = document.createElement('button');
      btn.className = `buy-item ${owned ? 'owned' : ''} ${!canBuy && !owned ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">${ar.name}</span>
          <span class="buy-item-cost">${owned ? '보유중' : actualCost}</span>
        </div>
        <div class="buy-item-meta">피해량의 66% 흡수</div>
      `;
      btn.addEventListener('click', () => g.buyArmor(ar.id));
      aGrid.appendChild(btn);
    });

    const abGrid = document.getElementById('buy-abilities-grid');
    abGrid.innerHTML = '';
    const ag = AGENTS[p.agentId];
    ['C', 'Q', 'E'].forEach((k) => {
      const ab = ag.abilities[k];
      const cur = p.abilities[k];
      const full = cur >= ab.maxCharges;
      const canBuy = !full && ab.cost > 0 && p.credits >= ab.cost;
      const btn = document.createElement('button');
      btn.className = `buy-item ${full ? 'owned' : ''} ${!canBuy && !full ? 'disabled' : ''}`;
      btn.innerHTML = `
        <div class="buy-item-top">
          <span class="buy-item-name">[${k}] ${ab.name}</span>
          <span class="buy-item-cost">${ab.cost === 0 ? '무료' : ab.cost}</span>
        </div>
        <div class="buy-item-meta">보유: ${cur} / ${ab.maxCharges}</div>
      `;
      btn.addEventListener('click', () => g.buyAbility(k));
      abGrid.appendChild(btn);
    });
  }

  updateScoreboard(g) {
    this.el.scoreboardModal.classList.toggle('hidden', !g.scoreboardOpen);
    if (!g.scoreboardOpen) return;

    const tbody = document.getElementById('scoreboard-body');
    tbody.innerHTML = '';
    const sorted = [...g.actors].sort((a, b) => (a.team === b.team ? b.kills - a.kills : a.team === g.player.team ? -1 : 1));
    for (const a of sorted) {
      const tr = document.createElement('tr');
      tr.className = a.team === g.player.team ? 'row-ally' : 'row-enemy';
      tr.innerHTML = `
        <td>${a.name} ${a.alive ? '' : '💀'}</td>
        <td>${a.team === 'attack' ? 'ATK' : 'DEF'}</td>
        <td>${a.kills}</td>
        <td>${a.deaths}</td>
        <td>${a.credits}</td>
      `;
      tbody.appendChild(tr);
    }
  }

  showMatchEnd(g, playerWon) {
    this.el.matchEndModal.classList.remove('hidden');
    const title = document.getElementById('match-end-title');
    title.textContent = playerWon ? 'VICTORY // 승리' : 'DEFEAT // 패배';
    title.style.color = playerWon ? '#00F5D4' : '#FF4655';

    const allyScore = g.player.team === 'attack' ? g.scoreAttack : g.scoreDefend;
    const enemyScore = g.player.team === 'attack' ? g.scoreDefend : g.scoreAttack;
    document.getElementById('match-end-score').textContent = `${allyScore} : ${enemyScore}`;
    document.getElementById('match-end-stats').textContent = `KILLS ${g.player.kills} / DEATHS ${g.player.deaths}`;
  }

  updateHud(g) {
    const p = g.player;
    if (!p) return;

    const allyScore = p.team === 'attack' ? g.scoreAttack : g.scoreDefend;
    const enemyScore = p.team === 'attack' ? g.scoreDefend : g.scoreAttack;
    document.getElementById('score-ally').textContent = allyScore;
    document.getElementById('score-enemy').textContent = enemyScore;
    document.getElementById('round-label').textContent = `R${g.roundNumber} · ASCENT · ${p.team === 'attack' ? '공격' : '수비'}`;

    const timerEl = document.getElementById('round-timer');
    if (g.spike.state === 'planted') {
      timerEl.textContent = 'SPIKE';
      timerEl.classList.add('spike-active');
    } else {
      timerEl.classList.remove('spike-active');
      const sec = Math.max(0, Math.ceil(g.phaseTimer));
      const m = Math.floor(sec / 60);
      const s = sec % 60;
      timerEl.textContent = g.phase === 'BUY' ? `BUY ${sec}s` : `${m}:${s < 10 ? '0' : ''}${s}`;
    }

    const alliesTotal = g.actors.filter((a) => a.team === p.team).length;
    const enemiesTotal = g.actors.filter((a) => a.team !== p.team).length;
    const alliesAlive = g.actors.filter((a) => a.team === p.team && a.alive).length;
    const enemiesAlive = g.actors.filter((a) => a.team !== p.team && a.alive).length;
    document.getElementById('alive-ally').textContent = '●'.repeat(alliesAlive) + '○'.repeat(alliesTotal - alliesAlive);
    document.getElementById('alive-enemy').textContent = '●'.repeat(enemiesAlive) + '○'.repeat(enemiesTotal - enemiesAlive);

    document.getElementById('hud-hp').textContent = p.alive ? Math.ceil(p.hp) : 0;
    document.getElementById('hud-armor').textContent = p.alive ? Math.ceil(p.armor) : 0;
    document.getElementById('hud-credits').textContent = `${p.credits} CR`;

    const w = WEAPONS[p.weaponId];
    const skinPrefix = p.weaponId === 'knife'
      ? (p.knifeSkin === 'prime_karambit' ? '프라임 카람빗' : p.knifeSkin === 'prime_axe' ? '프라임 액스' : w.name)
      : ((p.gunSkin === 'prime' && p.weaponId !== 'bladestorm') ? `프라임 ${w.name}` : w.name);
    document.getElementById('hud-weapon').textContent = skinPrefix;

    if (w && w.magSize > 0) {
      document.getElementById('hud-ammo').textContent = p.reloadTimer > 0 ? '재장전...' : `${p.ammo} / ${p.reserve}`;
    } else {
      document.getElementById('hud-ammo').textContent = '∞';
    }

    const ag = AGENTS[p.agentId];
    ['C', 'Q', 'E'].forEach((k) => {
      const slot = document.getElementById(`ab-${k}`);
      slot.querySelector('.ab-name').textContent = ag.abilities[k].name;
      slot.querySelector('.ab-count').textContent = p.abilities[k];
      slot.classList.toggle('empty', p.abilities[k] <= 0 && !(k === 'C' && p.flowAnchor));
    });
    const ultSlot = document.getElementById('ab-X');
    ultSlot.querySelector('.ab-name').textContent = ag.abilities.X.name;
    ultSlot.querySelector('.ab-count').textContent = p.huntersFuryShots > 0 ? `${p.huntersFuryShots}발` : `${p.ultPoints}/${p.maxUltPoints}`;
    ultSlot.classList.toggle('ult-ready', p.ultPoints >= p.maxUltPoints || p.huntersFuryShots > 0);

    document.getElementById('buy-phase-hint').classList.toggle('hidden', g.phase !== 'BUY');

    const isScoped = !!(p.alive && p.isAds && w && w.hasScope);
    this.el.scopeOverlay.classList.toggle('hidden', !isScoped);

    this.el.flashOverlay.style.opacity = p.alive ? Math.min(0.95, p.flashedTimer * 0.9) : 0;
    this.el.damageOverlay.style.opacity = Math.min(0.55, g.damageFlashTimer * 2.0);

    if (g.hitmarkerTimer > 0) {
      this.el.hitmarker.classList.remove('hidden');
      this.el.hitmarker.classList.toggle('headshot', g.hitmarkerHead);
    } else {
      this.el.hitmarker.classList.add('hidden');
    }

    if (g.killBannerTimer > 0) {
      this.el.killBanner.textContent = g.killBannerText;
      this.el.killBanner.classList.toggle('prime-kill', !!g.killBannerPrime);
      this.el.killBanner.classList.remove('hidden');
    } else {
      this.el.killBanner.classList.add('hidden');
    }

    let showHint = '';
    if (p.alive && g.phase === 'COMBAT') {
      if (p.team === 'attack' && p.hasSpike && g.spike.state === 'carried' && getPlantZoneAt(p.x, p.z)) {
        showHint = '[4] 또는 [F] 길게 눌러 스파이크 설치';
      } else if (p.team === 'defend' && g.spike.state === 'planted' && Math.hypot(p.x - g.spike.x, p.z - g.spike.z) < 2.2) {
        showHint = '[4] 또는 [F] 길게 눌러 스파이크 해체';
      }
    }
    if (showHint) {
      this.el.actionHint.textContent = showHint;
      this.el.actionHint.classList.remove('hidden');
    } else {
      this.el.actionHint.classList.add('hidden');
    }

    if (g.spike.plantProgress > 0 && g.spike.state === 'carried') {
      this.el.spikeProgressWrap.classList.remove('hidden');
      this.el.spikeProgressLabel.textContent = '스파이크 설치 중...';
      this.el.spikeProgressFill.style.width = `${Math.min(100, (g.spike.plantProgress / 3.5) * 100)}%`;
    } else if (g.spike.defuseProgress > 0 && g.spike.state === 'planted') {
      this.el.spikeProgressWrap.classList.remove('hidden');
      this.el.spikeProgressLabel.textContent = g.spike.halfDefused ? '스파이크 해체 중 (절반 완료)...' : '스파이크 해체 중...';
      this.el.spikeProgressFill.style.width = `${Math.min(100, (g.spike.defuseProgress / 6.0) * 100)}%`;
    } else {
      this.el.spikeProgressWrap.classList.add('hidden');
    }

    const aliveAllies = g.actors.filter((a) => a.alive && a.team === p.team && !a.isLocalPlayer);
    this.el.spectateBanner.classList.toggle('hidden', p.alive || aliveAllies.length === 0);

    const kf = document.getElementById('killfeed');
    kf.innerHTML = '';
    for (const item of g.killfeed) {
      const div = document.createElement('div');
      div.className = 'kf-item';
      div.innerHTML = `
        <span class="${item.killerTeam === p.team ? 'kf-ally' : 'kf-enemy'}">${item.killer}</span>
        <span class="kf-weapon">${item.headshot ? '🎯 ' : ''}[${item.weapon}]</span>
        <span class="${item.victimTeam === p.team ? 'kf-ally' : 'kf-enemy'}">${item.victim}</span>
      `;
      kf.appendChild(div);
    }

    this.updateCrosshair(g, p, w, isScoped);
  }

  updateCrosshair(g, p, w, isScoped) {
    const chEl = document.getElementById('crosshair');
    if (!p.alive || isScoped || g.buyMenuOpen || g.pauseMenuOpen) {
      chEl.classList.add('hidden');
      return;
    }
    chEl.classList.remove('hidden');

    const ch = this.game.crosshair;
    let dynGap = ch.gap;
    if (ch.dynamic && w) {
      const moveErr = !p.grounded ? 22 : (p.speed > 2.2 ? (p.speed / 5.5) * 14 : 0);
      const bloomErr = (p.spreadBloom || 0) * 260;
      dynGap = Math.round(ch.gap + moveErr + bloomErr);
    }

    const top = document.getElementById('ch-top');
    const bot = document.getElementById('ch-bot');
    const left = document.getElementById('ch-left');
    const right = document.getElementById('ch-right');
    const dot = document.getElementById('ch-dot');

    [top, bot, left, right, dot].forEach((el) => (el.style.background = ch.color));

    top.style.width = `${ch.thickness}px`;
    top.style.height = `${ch.length}px`;
    top.style.transform = `translate(-50%, ${-dynGap - ch.length}px)`;

    bot.style.width = `${ch.thickness}px`;
    bot.style.height = `${ch.length}px`;
    bot.style.transform = `translate(-50%, ${dynGap}px)`;

    left.style.width = `${ch.length}px`;
    left.style.height = `${ch.thickness}px`;
    left.style.transform = `translate(${-dynGap - ch.length}px, -50%)`;

    right.style.width = `${ch.length}px`;
    right.style.height = `${ch.thickness}px`;
    right.style.transform = `translate(${dynGap}px, -50%)`;

    dot.style.width = `${ch.thickness + 1}px`;
    dot.style.height = `${ch.thickness + 1}px`;
    dot.style.display = ch.dot ? 'block' : 'none';
  }
}

if (document.readyState === 'loading') {
  window.addEventListener('DOMContentLoaded', () => new GameUI());
} else {
  new GameUI();
}


})();
