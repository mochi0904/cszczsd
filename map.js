// Valorant ASCENT-inspired 3D Tactical Map: geometry, ramps, collisions, raycasting, navgraph

export const MAP_BOUNDS = { minX: -32, maxX: 32, minZ: -34, maxZ: 34 };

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

export const MAP_BOXES = [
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

export const BUY_BARRIERS = [
  { minX: -24, maxX: -16, minY: 0, maxY: 4.5, minZ: 9.8, maxZ: 10.2, team: 'attack' },
  { minX: -10, maxX: 10, minY: 0, maxY: 4.5, minZ: 11.8, maxZ: 12.2, team: 'attack' },
  { minX: 16, maxX: 25.5, minY: 0, maxY: 4.5, minZ: 9.8, maxZ: 10.2, team: 'attack' },
  { minX: -32, maxX: -12, minY: 0, maxY: 4.5, minZ: -16.2, maxZ: -15.8, team: 'defend' },
  { minX: -10, maxX: 10, minY: 0, maxY: 4.5, minZ: -12.2, maxZ: -11.8, team: 'defend' },
  { minX: 12, maxX: 32, minY: 0, maxY: 4.5, minZ: -16.2, maxZ: -15.8, team: 'defend' },
];

export const PLANT_ZONES = [
  { id: 'A', label: 'A SITE', minX: -26.5, maxX: -14.0, minZ: -14.5, maxZ: -2.0, cx: -20.2, cz: -8.2 },
  { id: 'B', label: 'B SITE', minX: 14.0, maxX: 26.5, minZ: -14.5, maxZ: -2.0, cx: 20.2, cz: -8.2 },
];

export const SPAWN_POINTS = {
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
export const NAV_NODES = [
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

export function findNearestNavNode(x, z) {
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

export function findNavPath(fromX, fromZ, toX, toZ) {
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

export function intersectRayBox(ox, oy, oz, dx, dy, dz, b, maxDist) {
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

export function intersectRaySphere(ox, oy, oz, dx, dy, dz, sx, sy, sz, r, maxDist) {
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

export function raycastMap(ox, oy, oz, dx, dy, dz, maxDist, options = {}) {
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

export function moveActor(pos, vel, radius, height, dt, includeBuyBarriers) {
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

export function getPlantZoneAt(x, z) {
  for (const pz of PLANT_ZONES) {
    if (x >= pz.minX && x <= pz.maxX && z >= pz.minZ && z <= pz.maxZ) return pz;
  }
  return null;
}
