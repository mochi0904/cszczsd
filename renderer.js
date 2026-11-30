// Custom WebGL2 3D Renderer: Ascent lighting, detailed characters, Prime skins, Valorant equip motion, finishers, pings
import { MAP_BOXES, BUY_BARRIERS, PLANT_ZONES } from './map.js';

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

export class GameRenderer {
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
