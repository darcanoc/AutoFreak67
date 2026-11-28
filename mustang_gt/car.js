// Procedural Mustang GT (S650-inspired) model. x = length (front +x), y = up, z = width.
import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';

// ---------- helpers ----------
const smooth = t => t * t * (3 - 2 * t);
const _pchip = new Map();
function interp(tab, x) { // monotone cubic (PCHIP) interpolation – smooth, no wobble
  let d = _pchip.get(tab);
  if (!d) {
    const n = tab.length, h = [], del = [], m = new Array(n).fill(0);
    for (let i = 0; i < n - 1; i++) { h.push(tab[i + 1][0] - tab[i][0]); del.push((tab[i + 1][1] - tab[i][1]) / h[i]); }
    m[0] = del[0]; m[n - 1] = del[n - 2];
    for (let i = 1; i < n - 1; i++) {
      if (del[i - 1] * del[i] <= 0) m[i] = 0;
      else { const w1 = 2 * h[i] + h[i - 1], w2 = h[i] + 2 * h[i - 1]; m[i] = (w1 + w2) / (w1 / del[i - 1] + w2 / del[i]); }
    }
    d = { h, m }; _pchip.set(tab, d);
  }
  if (x <= tab[0][0]) return tab[0][1];
  if (x >= tab[tab.length - 1][0]) return tab[tab.length - 1][1];
  let i = 1; while (x > tab[i][0]) i++; i--;
  const hh = d.h[i], t = (x - tab[i][0]) / hh, t2 = t * t, t3 = t2 * t;
  return (2 * t3 - 3 * t2 + 1) * tab[i][1] + (t3 - 2 * t2 + t) * hh * d.m[i] + (-2 * t3 + 3 * t2) * tab[i + 1][1] + (t3 - t2) * hh * d.m[i + 1];
}
const sgnpow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

export const DIM = { XF: 2.41, XR: -2.40, WF: 1.40, WR: -1.32, WY: 0.345, TR: 0.345, AR: 0.405, WZ: 0.80 };
const { XF, XR, WF, WR, WY, AR } = DIM;

// body profile tables
const TOP = [[-2.40, 0.90], [-2.34, 0.985], [-2.15, 1.00], [-1.9, 1.00], [-1.3, 1.00], [-0.6, 0.985], [0.0, 0.975], [0.6, 0.955], [1.1, 0.925], [1.6, 0.885], [2.05, 0.83], [2.32, 0.77], [2.41, 0.70]];
const BOT = [[-2.40, 0.36], [-2.30, 0.24], [-2.1, 0.19], [-1.8, 0.165], [1.9, 0.165], [2.25, 0.18], [2.41, 0.24]];
const HW = [[-2.40, 0.80], [-2.25, 0.90], [-1.9, 0.955], [-1.35, 0.965], [-0.7, 0.94], [0.0, 0.925], [0.7, 0.93], [1.35, 0.955], [1.9, 0.94], [2.25, 0.90], [2.41, 0.86]];
export const topAt = x => interp(TOP, x);

function endScale(x) {
  const rf = 0.09, rr = 0.08;
  if (x > XF - rf) { const u = (x - (XF - rf)) / rf; return Math.sqrt(Math.max(0, 1 - u * u)); }
  if (x < XR + rr) { const u = ((XR + rr) - x) / rr; return Math.sqrt(Math.max(0, 1 - u * u)); }
  return 1;
}

function bodySection(x, th) {
  const top = interp(TOP, x), bot = interp(BOT, x), hw = interp(HW, x);
  const s = endScale(x);
  const c = Math.cos(th), sn = Math.sin(th);
  const fx = smooth(Math.min(1, Math.max(0, (x - 1.7) / 0.6)));
  const n = sn > 0 ? 4.2 + 2.5 * fx : 5.0;
  let zN = sgnpow(c, 2 / n), yN = sgnpow(sn, 2 / n);
  // keep the sill line flat and sides tall: squash the lower half
  const cy = bot + (top - bot) * 0.50, ry = (top - bot) * 0.50;
  let z = hw * zN * s;
  if (yN > 0) z *= 1 - 0.07 * Math.pow(yN, 3); // tumblehome
  else z *= 1 - 0.06 * Math.pow(-yN, 3); // tuck-under towards the sill
  let y = cy + ry * yN * (0.80 + 0.20 * s);
  // hood: central power dome + raised fender peaks
  if (yN > 0 && x > 0.55) {
    const hm = smooth(Math.min(1, (x - 0.55) / 0.4)) * smooth(Math.min(1, Math.max(0, (XF - 0.05 - x) / 0.35)));
    const za = Math.abs(zN);
    y += 0.010 * Math.exp(-(((za - 0.78) / 0.16) ** 2)) * Math.pow(yN, 8) * hm;
  }
  // shoulder crease: sharp step that catches a highlight line along the flank
  if (Math.abs(zN) > 0.6) {
    const t = (yN - 0.40) / 0.06; const step = t > 0 ? Math.exp(-t * 0.8) : Math.exp(t * 6);
    z += Math.sign(z) * 0.014 * step * s;
  }
  // rear haunch bulge
  if (Math.abs(zN) > 0.7 && x < -0.6 && x > -2.2) {
    const hm = Math.exp(-(((x + 1.35) / 0.55) ** 2));
    z += Math.sign(z) * 0.02 * hm * Math.max(0, 1 - Math.abs(yN - 0.2) / 0.8);
  }
  return [y, z];
}

function archLift(x, y, z) {
  if (Math.abs(z) < 0.60) return y;
  for (const cx of [WF, WR]) {
    const dx = x - cx;
    if (Math.abs(dx) < AR) {
      const ya = WY - 0.02 + Math.sqrt(AR * AR - dx * dx);
      if (y < ya) return ya;
    }
  }
  return y;
}

function loft(xs, ringN, fn) {
  const pos = [], idx = [];
  for (let i = 0; i < xs.length; i++) for (let j = 0; j < ringN; j++) { const p = fn(xs[i], j / ringN * Math.PI * 2); pos.push(p[0], p[1], p[2]); }
  for (let i = 0; i < xs.length - 1; i++) for (let j = 0; j < ringN; j++) {
    const a = i * ringN + j, b = i * ringN + (j + 1) % ringN, c = (i + 1) * ringN + j, d = (i + 1) * ringN + (j + 1) % ringN;
    idx.push(a, c, b, b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  return g;
}

// ---------- canvas textures for decals ----------
function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d'); draw(g, w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
}
function roundPoly(g, pts, r) {
  g.beginPath();
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length], p1 = pts[i], p2 = pts[(i + 1) % pts.length];
    const a = [p0[0] - p1[0], p0[1] - p1[1]], b = [p2[0] - p1[0], p2[1] - p1[1]];
    const la = Math.hypot(...a), lb = Math.hypot(...b), rr = Math.min(r, la / 2, lb / 2);
    const s = [p1[0] + a[0] / la * rr, p1[1] + a[1] / la * rr], e = [p1[0] + b[0] / lb * rr, p1[1] + b[1] / lb * rr];
    if (i === 0) g.moveTo(...s); else g.lineTo(...s);
    g.quadraticCurveTo(p1[0], p1[1], ...e);
  }
  g.closePath();
}
const grilleTex = () => canvasTex(1024, 360, (g, w, h) => {
  const pts = [[10, 20], [w - 10, 20], [w - 60, h - 70], [w - 160, h - 10], [160, h - 10], [60, h - 70]];
  roundPoly(g, pts, 40); g.fillStyle = '#0b0b0d'; g.fill();
  g.save(); g.clip();
  // honeycomb mesh
  const r = 16;
  for (let y = 0; y < h + r; y += r * 1.5) for (let x = 0; x < w + r; x += r * 1.75) {
    const ox = ((y / (r * 1.5)) % 2) * r * 0.875;
    g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; g.lineTo(x + ox + Math.cos(a) * r * 0.75, y + Math.sin(a) * r * 0.75); }
    g.closePath(); g.fillStyle = '#1d1e22'; g.fill();
  }
  g.restore();
  roundPoly(g, pts, 40); g.lineWidth = 10; g.strokeStyle = '#2b2c31'; g.stroke();
});
const headTex = (side) => canvasTex(768, 256, (g, w, h) => {
  g.save(); if (side < 0) { g.translate(w, 0); g.scale(-1, 1); }
  // slim angled housing, outer end (right) higher
  const pts = [[20, 150], [w - 30, 30], [w - 20, 120], [80, 236]];
  roundPoly(g, pts, 26); g.fillStyle = '#060608'; g.fill();
  roundPoly(g, pts, 26); g.lineWidth = 6; g.strokeStyle = '#3a3b40'; g.stroke();
  // projector
  g.beginPath(); g.arc(250, 160, 46, 0, Math.PI * 2); g.fillStyle = '#c9d6e6'; g.fill();
  g.beginPath(); g.arc(250, 160, 30, 0, Math.PI * 2); g.fillStyle = '#ffffff'; g.fill();
  // tri-bar LED signature
  for (let i = 0; i < 3; i++) {
    const x = 430 + i * 85; g.save(); g.translate(x, 120 - i * 16); g.rotate(-0.15);
    g.shadowColor = '#bfe4ff'; g.shadowBlur = 25; g.fillStyle = '#ffffff'; g.fillRect(-14, -50, 28, 100); g.restore();
  }
  // lower LED strip
  g.shadowColor = '#bfe4ff'; g.shadowBlur = 20; g.strokeStyle = '#ffffff'; g.lineWidth = 9;
  g.beginPath(); g.moveTo(90, 215); g.lineTo(w - 40, 105); g.stroke();
  g.restore();
});
const headEmis = (side) => canvasTex(768, 256, (g, w, h) => {
  g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
  g.save(); if (side < 0) { g.translate(w, 0); g.scale(-1, 1); }
  for (let i = 0; i < 3; i++) { const x = 430 + i * 85; g.save(); g.translate(x, 120 - i * 16); g.rotate(-0.15); g.fillStyle = '#fff'; g.fillRect(-14, -50, 28, 100); g.restore(); }
  g.strokeStyle = '#fff'; g.lineWidth = 9; g.beginPath(); g.moveTo(90, 215); g.lineTo(w - 40, 105); g.stroke();
  g.beginPath(); g.arc(250, 160, 30, 0, Math.PI * 2); g.fillStyle = '#ccc'; g.fill();
  g.restore();
});
const tailTex = (emis) => canvasTex(1024, 256, (g, w, h) => {
  if (emis) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
  else { roundPoly(g, [[10, 20], [w - 10, 20], [w - 30, h - 20], [30, h - 20]], 30); g.fillStyle = '#08080a'; g.fill(); }
  for (const s of [-1, 1]) for (let i = 0; i < 3; i++) {
    const x = w / 2 + s * (250 + i * 75);
    g.save(); g.translate(x, h / 2); g.rotate(s * 0.08);
    if (!emis) { g.shadowColor = '#ff2a1a'; g.shadowBlur = 30; }
    g.fillStyle = emis ? '#fff' : '#ff2a1a'; roundPoly(g, [[-20, -85], [20, -85], [20, 85], [-20, 85]], 10); g.fill(); g.restore();
  }
});
const ventTex = () => canvasTex(512, 200, (g, w, h) => {
  roundPoly(g, [[20, 30], [w - 20, 10], [w - 40, h - 20], [40, h - 30]], 30); g.fillStyle = '#0a0a0c'; g.fill();
  g.strokeStyle = '#26272c'; g.lineWidth = 8; for (let i = 1; i < 6; i++) { g.beginPath(); g.moveTo(40 + i * 75, 30); g.lineTo(30 + i * 75, h - 30); g.stroke(); }
});
const darkTex = (r = 30) => canvasTex(512, 128, (g, w, h) => { roundPoly(g, [[4, 4], [w - 4, 4], [w - 4, h - 4], [4, h - 4]], r); g.fillStyle = '#0c0c0e'; g.fill(); });

// ---------- build ----------
export function buildCar(env) {
  const car = new THREE.Group();
  const parts = {}; // name -> array of meshes for highlighting
  const clipSolid = [], clipXray = [];

  const paint = new THREE.MeshPhysicalMaterial({ color: 0xf0a800, metalness: 0.25, roughness: 0.38, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 0.9 });
  const blackGloss = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: 0.2, roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.05 });
  const blackMatte = new THREE.MeshStandardMaterial({ color: 0x111114, roughness: 0.75 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x05070a, metalness: 0.9, roughness: 0.04, envMapIntensity: 1.6 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xe6e8ec, metalness: 1, roughness: 0.12 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xb8bcc4, metalness: 1, roughness: 0.22 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x3b3e45, metalness: 0.9, roughness: 0.35 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.92 });
  const disc = new THREE.MeshStandardMaterial({ color: 0x8a8d93, metalness: 0.9, roughness: 0.4 });
  const caliperM = new THREE.MeshPhysicalMaterial({ color: 0xd5141b, roughness: 0.3, clearcoat: 1 });
  const interior = new THREE.MeshStandardMaterial({ color: 0x1b1b1f, roughness: 0.8 });
  const solidMats = [paint, blackGloss, blackMatte, glass, chrome, rimMat, rimDark, rubber, disc, caliperM];

  const reg = (m, list = clipSolid) => { m.castShadow = true; m.receiveShadow = true; list.push(m); return m; };

  // --- body ---
  const N = 520, xs = [];
  for (let i = 0; i <= N; i++) { const t = i / N; xs.push(XR + (XF - XR) * (0.5 - 0.5 * Math.cos(Math.PI * t))); }
  const lifted = [];
  const bodyGeo = loft(xs, 200, (x, th) => { const [y, z] = bodySection(x, th); const yl = archLift(x, y, z); lifted.push(yl - y > 0.004 ? 1 : 0); return [x, yl, z]; });
  bodyGeo.setAttribute('color', new THREE.Float32BufferAttribute(lifted.flatMap(l => l ? [0.02, 0.02, 0.02] : [1, 1, 1]), 3));
  bodyGeo.computeVertexNormals();
  const bodyPaint = paint.clone(); bodyPaint.vertexColors = true; solidMats.push(bodyPaint);
  const body = reg(new THREE.Mesh(bodyGeo, bodyPaint)); car.add(body);

  // --- greenhouse (roof/windows): black base shell + parametric glass / paint patches ---
  const ROOF = [[-2.02, 0.99], [-1.8, 1.06], [-1.45, 1.18], [-1.05, 1.32], [-0.75, 1.385], [-0.5, 1.40], [-0.25, 1.385], [0.0, 1.30], [0.3, 1.15], [0.6, 0.99], [0.68, 0.95]];
  const GWB = [[-2.02, 0.62], [-1.6, 0.80], [-1.0, 0.83], [0.0, 0.83], [0.4, 0.79], [0.68, 0.70]];
  const GN_EXP = 3.0;
  const ghPoint = (x, th, inflate = 0) => {
    const roof = interp(ROOF, x) + inflate, base = topAt(x) - 0.12, wb = interp(GWB, x) + inflate, wt = wb - 0.24;
    const c = Math.cos(th), s = Math.sin(th);
    if (s < 0) return [x, base, wb * Math.sign(c) * Math.min(1, Math.abs(c) * 1.2)];
    const zN = sgnpow(c, 2 / GN_EXP), yN = sgnpow(s, 2 / GN_EXP);
    return [x, base + (roof - base) * yN, zN * (wb + (wt - wb) * yN)];
  };
  // angle on the section (right side, 0..pi/2) at which the surface reaches absolute height y
  const thAtY = (x, y) => { const roof = interp(ROOF, x), base = topAt(x) - 0.12; const yN = Math.min(1, Math.max(0, (y - base) / (roof - base))); return Math.asin(Math.pow(yN, GN_EXP / 2)); };
  const gxs = []; for (let i = 0; i <= 300; i++) gxs.push(-2.02 + (0.68 + 2.02) * i / 300);
  const ghGeo = loft(gxs, 160, (x, th) => ghPoint(x, th)); ghGeo.computeVertexNormals();
  const gh = reg(new THREE.Mesh(ghGeo, blackGloss)); car.add(gh);
  // patch: grid over x in [x0,x1], v in [0,1] -> angle range [a(x), b(x)]
  function patch(x0, x1, nx, nv, a, b, inflate, mat, mirror = false) {
    const pos = [], idx = [];
    for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx; const A = a(x), B = b(x);
      for (let j = 0; j <= nv; j++) { const th = A + (B - A) * j / nv; const p = ghPoint(x, th, inflate); if (mirror) p[2] = -p[2]; pos.push(...p); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j, w = q + nv + 1; if (mirror) idx.push(q, q + 1, w, q + 1, w + 1, w); else idx.push(q, w, q + 1, q + 1, w, w + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = reg(new THREE.Mesh(g, mat)); car.add(m); return m;
  };
  const PI = Math.PI;
  // roof panel (body colour) and sail panels / C-pillars
  patch(-1.12, 0.02, 80, 40, () => 1.0, () => PI - 1.0, 0.004, paint);
  const sideTop = 0.86;
  // side glass outline: bottom at belt+4cm, top just under the roof rail; rear end tapers into a quarter-window point
  const sgBot = x => thAtY(x, topAt(x) + 0.04);
  const sgTop = x => { const tq = Math.min(1, Math.max(0, (x + 1.42) / 0.48)); const tf = Math.min(1, Math.max(0, (0.50 - x) / 0.10)); const b = sgBot(x); return b + (sideTop - b) * Math.min(smooth(tq), tf); };
  for (const mir of [false, true]) {
    patch(-1.42, 0.50, 120, 14, sgBot, sgTop, 0.006, glass, mir);
    patch(-2.00, -0.92, 60, 20, () => 0.0, x => x < -1.12 ? PI / 2 - 0.40 : sideTop + 0.02, 0.003, paint, mir); // sail panel
    patch(-0.665, -0.595, 4, 10, sgBot, () => sideTop, 0.009, blackGloss, mir); // B-pillar
  }
  patch(0.03, 0.62, 80, 60, () => 0.50, () => PI - 0.50, 0.005, glass);          // windshield
  patch(-1.92, -1.14, 80, 50, () => 0.66, () => PI - 0.66, 0.006, glass);        // rear glass

  // wheel-well liners (cover the inner wall of the arch)
  for (const cx of [WF, WR]) for (const s of [1, -1]) {
    const capShape = new THREE.Shape(); { const yc = 0.17 - (WY - 0.02); const a0 = Math.asin(yc / (AR + 0.01)); capShape.absarc(0, 0, AR + 0.01, a0, Math.PI - a0, false); capShape.closePath(); }
    const cap = reg(new THREE.Mesh(new THREE.ShapeGeometry(capShape, 32), new THREE.MeshStandardMaterial({ color: 0x060607, roughness: 1, side: THREE.DoubleSide })));
    cap.position.set(cx, WY - 0.02, s * 0.595); cap.geometry.translate(0, 0, 0); cap.scale.y = 1; cap.renderOrder = -1; car.add(cap);
  }

  // --- decals ---
  car.updateMatrixWorld(true);
  const decal = (mesh, pos, rot, size, map, emisMap, emisColor) => {
    const m = new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.2, metalness: 0.3 });
    if (emisMap) { m.emissiveMap = emisMap; m.emissive = new THREE.Color(emisColor); m.emissiveIntensity = 2.2; }
    const d = new THREE.Mesh(new DecalGeometry(mesh, new THREE.Vector3(...pos), new THREE.Euler(...rot), new THREE.Vector3(...size)), m);
    clipSolid.push(d); car.add(d); return d;
  };
  const front = [0, Math.PI / 2, 0], rear = [0, -Math.PI / 2, 0], up = [-Math.PI / 2, 0, 0];
  decal(body, [2.40, 0.46, 0], front, [1.08, 0.31, 0.4], grilleTex());
  for (const s of [1, -1]) decal(body, [2.36, 0.665, s * 0.63], front, [0.56, 0.19, 0.5], headTex(-s), headEmis(-s), 0xe8f4ff);
  decal(body, [2.38, 0.245, 0], front, [1.70, 0.12, 0.4], darkTex(20));
    for (const s of [1, -1]) decal(body, [1.62, 0.95, s * 0.36], up, [0.36, 0.14, 0.4], ventTex());
  decal(body, [-2.38, 0.79, 0], rear, [1.62, 0.25, 0.5], tailTex(false), tailTex(true), 0xff2010);
  decal(body, [-2.36, 0.30, 0], rear, [1.25, 0.13, 0.5], darkTex(20));
  for (const s of [1, -1]) { // side skirts + door handle
    const sk = reg(new THREE.Mesh(new THREE.BoxGeometry(1.95, 0.05, 0.05), blackGloss)); sk.position.set(0.04, 0.19, s * 0.925); car.add(sk);
    const dh = reg(new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.025, 0.02), blackGloss)); dh.position.set(-0.55, 0.92, s * 0.89); car.add(dh);
  }
  // mirrors
  for (const s of [1, -1]) {
    const arm = reg(new THREE.Mesh(new THREE.BoxGeometry(0.07, 0.05, 0.12), blackGloss)); arm.position.set(0.48, 0.975, s * 0.86); car.add(arm);
    const cap = reg(new THREE.Mesh(new THREE.SphereGeometry(0.1, 20, 14), blackGloss)); cap.scale.set(0.9, 0.55, 1.0); cap.position.set(0.46, 1.01, s * 0.93); car.add(cap);
  }
  // ducktail spoiler lip
  { const sp = reg(new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.025, 1.50), blackGloss)); sp.position.set(-2.33, 0.985, 0); sp.rotation.z = -0.15; car.add(sp); }

  // --- wheels ---
  const wheels = [], brakes = [];
  const regW = m => { m.castShadow = true; m.receiveShadow = true; return m; };
  function makeWheel(x, z, front) {
    const s = Math.sign(z);
    const g = new THREE.Group(); g.position.set(x, WY, z); car.add(g);
    const spin = new THREE.Group(); g.add(spin);
    const W2 = front ? 0.128 : 0.138;
    const prof = [[0.245, -W2 + 0.01], [0.29, -W2], [0.33, -W2 + 0.006], [0.343, -W2 + 0.03], [0.345, 0], [0.343, W2 - 0.03], [0.33, W2 - 0.006], [0.29, W2], [0.245, W2 - 0.01]].map(p => new THREE.Vector2(p[0], p[1]));
    const tire = regW(new THREE.Mesh(new THREE.LatheGeometry(prof, 64), rubber)); tire.rotation.x = Math.PI / 2; spin.add(tire);
    const barrel = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.242, 0.242, W2 * 2 - 0.02, 48, 1, true), rimDark)); barrel.rotation.x = Math.PI / 2; spin.add(barrel);
    const lip = regW(new THREE.Mesh(new THREE.TorusGeometry(0.240, 0.010, 8, 64), rimMat)); lip.position.z = s * (W2 - 0.01); spin.add(lip);
    const face = s * (W2 - 0.03);
    for (let i = 0; i < 10; i++) { // 10 slim spokes, slightly concave
      const a = i / 10 * Math.PI * 2;
      const sp = regW(new THREE.Mesh(new THREE.BoxGeometry(0.030, 0.18, 0.022), rimMat));
      sp.position.set(Math.sin(a) * 0.145, Math.cos(a) * 0.145, face - s * 0.012); sp.rotation.z = -a; sp.rotation.x = s * 0.18 * Math.cos(0); spin.add(sp);
      const inner = regW(new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.17, 0.03), rimDark)); inner.position.copy(sp.position).multiplyScalar(1); inner.position.z -= s * 0.008; inner.rotation.z = -a + 0.09; spin.add(inner);
    }
    const hub = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.072, 0.04, 32), rimMat)); hub.rotation.x = Math.PI / 2; hub.position.z = face; spin.add(hub);
    const capc = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.045, 24), blackGloss)); capc.rotation.x = Math.PI / 2; capc.position.z = face + s * 0.004; spin.add(capc);
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; const nut = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.05, 8), chrome)); nut.rotation.x = Math.PI / 2; nut.position.set(Math.cos(a) * 0.052, Math.sin(a) * 0.052, face); spin.add(nut); }
    // brake disc (spins) + caliper (fixed)
    const rD = front ? 0.195 : 0.175;
    const d = regW(new THREE.Mesh(new THREE.CylinderGeometry(rD, rD, 0.032, 48), disc)); d.rotation.x = Math.PI / 2; d.position.z = -s * 0.01; spin.add(d);
    const hat = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 32), rimDark)); hat.rotation.x = Math.PI / 2; spin.add(hat);
    const cs = new THREE.Shape(); const a0 = 0.35, a1 = front ? 1.55 : 1.25, r0 = rD - 0.055, r1 = rD + 0.03;
    cs.absarc(0, 0, r1, a0, a1, false); cs.absarc(0, 0, r0, a1, a0, true);
    const cal = regW(new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: front ? 0.09 : 0.075, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 24 }), caliperM));
    cal.position.z = -(front ? 0.045 : 0.0375) - s * 0.01; cal.rotation.z = Math.PI * 0.5; g.add(cal);
    wheels.push(spin); brakes.push(d, cal, hat); (parts.wheels ||= []).push(lip, hub); for (const c of spin.children) if (c.material === rimMat) parts.wheels.push(c);
    return g;
  }
  for (const s of [1, -1]) { makeWheel(WF, s * DIM.WZ, true); makeWheel(WR, s * DIM.WZ, false); }

  parts.brakes = brakes;
  // ---------- internals (visible in x-ray) ----------
  const metal = (c = 0x9aa0a8, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.85, roughness: r, emissive: 0x000000 });
  const addPart = (name, mesh, parent = car) => { (parts[name] ||= []).push(mesh); mesh.castShadow = true; parent.add(mesh); return mesh; };

  // engine: 5.0 V8 (90° V)
  const eng = new THREE.Group(); eng.position.set(1.12, 0.46, 0); car.add(eng);
  const blockM = metal(0x8f949c, 0.45), headM = metal(0xaeb3ba, 0.3), coverM = new THREE.MeshPhysicalMaterial({ color: 0x1a1a1d, roughness: 0.3, clearcoat: 1, metalness: 0.3 }), pulleyM = metal(0x6d7178, 0.3);
  addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.26, 0.40), blockM), eng);
  const pan = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.12, 0.30), blockM), eng); pan.position.y = -0.18;
  for (const s of [1, -1]) {
    const bank = new THREE.Group(); bank.position.set(0, 0.10, s * 0.14); bank.rotation.x = s * Math.PI / 4; eng.add(bank);
    const head = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.16, 0.20), headM), bank); head.position.y = 0.12;
    const cov = addPart('engine', new THREE.Mesh(new THREE.CapsuleGeometry(0.075, 0.48, 6, 16), coverM), bank); cov.rotation.z = Math.PI / 2; cov.position.y = 0.23; cov.scale.set(1, 1, 1.15);
    // coil packs
    for (let i = 0; i < 4; i++) { const c = addPart('engine', new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.018, 0.06, 10), new THREE.MeshStandardMaterial({ color: 0x222226 })), bank); c.position.set(-0.21 + i * 0.14, 0.31, 0); }
    // exhaust headers: 4 pipes per bank → collector
    for (let i = 0; i < 4; i++) {
      const x0 = -0.21 + i * 0.14;
      const pts = [new THREE.Vector3(x0, 0.10, s * 0.33), new THREE.Vector3(x0 - 0.02, 0.0, s * 0.40), new THREE.Vector3(x0 - 0.06, -0.14, s * 0.38), new THREE.Vector3(-0.30, -0.24, s * 0.30)];
      addPart('exhaust', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.022, 10), metal(0xc58c54, 0.35)), eng);
    }
  }
  const intake = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.10, 0.22), coverM), eng); intake.position.y = 0.30;
  const tb = addPart('engine', new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.10, 24), headM), eng); tb.rotation.z = Math.PI / 2; tb.position.set(0.30, 0.30, 0);
  const airTube = addPart('engine', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0.34, 0.30, 0), new THREE.Vector3(0.55, 0.28, 0.1), new THREE.Vector3(0.75, 0.22, 0.35)]), 20, 0.045, 12), new THREE.MeshStandardMaterial({ color: 0x1c1c20, roughness: 0.6 })), eng);
  const airbox = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.14, 0.24), new THREE.MeshStandardMaterial({ color: 0x1c1c20, roughness: 0.6 })), eng); airbox.position.set(0.85, 0.20, 0.42);
  for (const [y, z, r] of [[0.0, 0, 0.09], [0.16, 0.12, 0.055], [0.16, -0.12, 0.055], [-0.08, 0.17, 0.05]]) { const p = addPart('engine', new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.03, 32), pulleyM), eng); p.rotation.z = Math.PI / 2; p.position.set(0.33, y, z); }
  const rad = addPart('chassis', new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.34, 1.10), new THREE.MeshStandardMaterial({ color: 0x2b2d31, metalness: 0.6, roughness: 0.5 })), car); rad.position.set(2.12, 0.50, 0);

  // transmission
  const trM = metal(0x9ba1a9, 0.4);
  const bell = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.20, 0.26, 32), trM)); bell.rotation.z = Math.PI / 2; bell.position.set(0.70, 0.40, 0);
  const box = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.13, 0.55, 28), trM)); box.rotation.z = Math.PI / 2; box.position.set(0.30, 0.38, 0);
  const tail = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.08, 0.18, 20), trM)); tail.rotation.z = Math.PI / 2; tail.position.set(-0.05, 0.37, 0);
  const shifter = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 10), metal(0x333338))); shifter.position.set(0.12, 0.58, 0);
  const knob = addPart('trans', new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x111111 }))); knob.position.set(0.12, 0.75, 0);

  // driveshaft + rear diff + half shafts
  const dsM = metal(0xb0b5bc, 0.25);
  const ds = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 1.05, 24), dsM)); ds.rotation.z = Math.PI / 2 + 0.03; ds.position.set(-0.66, 0.355, 0);
  const diff = addPart('drive', new THREE.Mesh(new THREE.SphereGeometry(0.13, 32, 24), metal(0x7d828a, 0.4))); diff.scale.set(1, 0.9, 1); diff.position.set(WR, WY, 0);
  const diffC = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.12, 0.12, 0.04, 32), metal(0x5b5f66, 0.4))); diffC.rotation.z = Math.PI / 2; diffC.position.set(WR - 0.12, WY, 0);
  for (const s of [1, -1]) { const hs = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, 0.62, 16), dsM)); hs.rotation.x = Math.PI / 2; hs.position.set(WR, WY, s * 0.40); }
  // front suspension + rear springs (chassis)
  const chM = metal(0x55595f, 0.5), springM = new THREE.MeshStandardMaterial({ color: 0x2f6fd6, metalness: 0.4, roughness: 0.35 });
  for (const [cx, s] of [[WF, 1], [WF, -1], [WR, 1], [WR, -1]]) {
    const arm = addPart('chassis', new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.55), chM)); arm.position.set(cx, 0.24, s * 0.48);
    const helix = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * Math.PI * 2 * 6; helix.push(new THREE.Vector3(Math.cos(a) * 0.055, i / 120 * 0.32, Math.sin(a) * 0.055)); }
    const sp = addPart('chassis', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 360, 0.011, 8), springM)); sp.position.set(cx + (cx > 0 ? -0.05 : 0.08), 0.34, s * 0.56);
    const damper = addPart('chassis', new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.42, 12), metal(0xd0d3d8, 0.2))); damper.position.set(sp.position.x, 0.52, sp.position.z);
  }
  // exhaust system: mid pipes → mufflers → quad tips
  const exM = metal(0xa9aeb5, 0.3);
  for (const s of [1, -1]) {
    const pts = [new THREE.Vector3(0.82, 0.22, s * 0.30), new THREE.Vector3(0.4, 0.21, s * 0.24), new THREE.Vector3(-0.5, 0.22, s * 0.24), new THREE.Vector3(-1.0, 0.25, s * 0.28), new THREE.Vector3(-1.55, 0.30, s * 0.42), new THREE.Vector3(-1.85, 0.28, s * 0.52)];
    addPart('exhaust', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.032, 12), exM));
    const muf = addPart('exhaust', new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.30, 6, 16), exM)); muf.rotation.z = Math.PI / 2; muf.position.set(-2.0, 0.29, s * 0.55); muf.scale.set(1, 1, 1.3);
    for (const dz of [-0.07, 0.07]) {
      const tip = addPart('exhaust', new THREE.Mesh(new THREE.CylinderGeometry(0.048, 0.044, 0.18, 32, 1, true), chrome)); tip.rotation.z = Math.PI / 2; tip.position.set(-2.33, 0.285, s * 0.55 + dz);
      tip.material = chrome.clone(); const inner = addPart('exhaust', new THREE.Mesh(new THREE.CircleGeometry(0.044, 24), new THREE.MeshBasicMaterial({ color: 0x050505 }))); inner.rotation.y = -Math.PI / 2; inner.position.set(-2.38, 0.285, s * 0.55 + dz);
    }
  }
  // interior: seats, dash, steering wheel
  for (const s of [1, -1]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.12, 0.48), interior); seat.position.set(-0.42, 0.42, s * 0.38); car.add(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.62, 0.46), interior); back.position.set(-0.70, 0.74, s * 0.38); back.rotation.z = -0.22; car.add(back);
    const rs = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.40, 0.42), interior); rs.position.set(-1.25, 0.60, s * 0.36); rs.rotation.z = -0.4; car.add(rs);
  }
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.14, 1.20), interior); dash.position.set(0.40, 0.88, 0); car.add(dash);
  const screen = new THREE.Mesh(new THREE.BoxGeometry(0.02, 0.14, 0.62), new THREE.MeshStandardMaterial({ color: 0x0a0a0a, emissive: 0x1d4f8a, emissiveIntensity: 0.6 })); screen.position.set(0.30, 1.02, 0.12); screen.rotation.z = 0.35; car.add(screen);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.022, 12, 40), interior); sw.position.set(0.12, 0.92, 0.38); sw.rotation.y = Math.PI / 2; sw.rotation.x = 0; sw.rotation.z = 0.4; car.add(sw);

  clipSolid.push(dash, screen, sw); car.children.filter(o => o.material === interior).forEach(o => { if (!clipSolid.includes(o)) clipSolid.push(o); });
  // ---------- X-ray (fresnel ghost) shell ----------
  const xrayMat = new THREE.ShaderMaterial({
    uniforms: { uCol: { value: new THREE.Color(0x56c8ff) }, uAmt: { value: 1 } },
    vertexShader: `#include <clipping_planes_pars_vertex>
varying vec3 vN; varying vec3 vV; void main(){ vec4 mvPosition=modelViewMatrix*vec4(position,1.0); vN=normalize(normalMatrix*normal); vV=normalize(-mvPosition.xyz); gl_Position=projectionMatrix*mvPosition;
#include <clipping_planes_vertex>
}`,
    fragmentShader: `#include <clipping_planes_pars_fragment>
uniform vec3 uCol; uniform float uAmt; varying vec3 vN; varying vec3 vV; void main(){
#include <clipping_planes_fragment>
float f=pow(1.0-abs(dot(normalize(vN),normalize(vV))),2.2); gl_FragColor=vec4(uCol*(0.08+1.4*f), (0.05+0.85*f)*uAmt); }`,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  for (const src of [body, gh]) { const x = new THREE.Mesh(src.geometry, xrayMat); car.add(x); clipXray.push(x); }
  // wheels/tyres get a dimmed look during x-ray via separate ghost tyres
  return { car, parts, wheels, clipSolid, clipXray, xrayMat, solidMats, mats: { paint, glass } };
}
