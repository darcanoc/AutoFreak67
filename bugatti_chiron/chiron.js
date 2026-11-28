// Procedural Bugatti Chiron-inspired hypercar. x = length (front +x), y = up, z = width.
import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';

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

export const DIM = { XF: 2.28, XR: -2.27, WF: 1.31, WR: -1.40, RF: 0.340, RR: 0.355, AF: 0.400, AR: 0.418, WZF: 0.835, WZR: 0.835 };
const { XF, XR, WF, WR, RF, RR, AF, AR } = DIM;

const TOP = [[-2.27, 0.78], [-2.18, 0.90], [-1.9, 0.93], [-1.4, 0.955], [-0.9, 0.975], [-0.55, 0.975], [0.0, 0.93], [0.5, 0.88], [0.9, 0.85], [1.3, 0.79], [1.8, 0.70], [2.12, 0.60], [2.28, 0.48]];
const BOT = [[-2.27, 0.34], [-2.15, 0.22], [-1.9, 0.13], [1.8, 0.13], [2.15, 0.16], [2.28, 0.22]];
const HW = [[-2.27, 0.86], [-2.10, 0.96], [-1.75, 1.01], [-1.40, 1.02], [-0.95, 1.0], [-0.40, 0.975], [0.20, 0.975], [0.80, 0.995], [1.30, 1.015], [1.80, 0.99], [2.12, 0.90], [2.28, 0.74]];
export const topAt = x => interp(TOP, x);
// the "C" line: x of the curve at height y (behind it = dark tone)
const CLINE = [[0.10, -0.60], [0.22, -0.70], [0.40, -0.92], [0.62, -1.02], [0.82, -0.98], [0.96, -0.80], [1.04, -0.58], [1.30, -0.50]];
export const cAt = y => interp(CLINE, y);

function endScale(x) {
  const rf = 0.13, rr = 0.06;
  if (x > XF - rf) { const u = (x - (XF - rf)) / rf; return Math.sqrt(Math.max(0, 1 - u * u)); }
  if (x < XR + rr) { const u = ((XR + rr) - x) / rr; return Math.sqrt(Math.max(0, 1 - u * u)); }
  return 1;
}
function bodySection(x, th) {
  const top = interp(TOP, x), bot = interp(BOT, x), hw = interp(HW, x), s = endScale(x);
  const c = Math.cos(th), sn = Math.sin(th);
  const n = sn > 0 ? 3.6 : 5.0;
  const zN = sgnpow(c, 2 / n), yN = sgnpow(sn, 2 / n);
  const cy = bot + (top - bot) * 0.5, ry = (top - bot) * 0.5;
  let z = hw * zN * s;
  if (yN > 0) z *= 1 - 0.10 * Math.pow(yN, 3); else z *= 1 - 0.07 * Math.pow(-yN, 3);
  let y = cy + ry * yN * (0.80 + 0.20 * s);
  const za = Math.abs(zN);
  if (yN > 0) {
    // muscular fender peaks over both axles, lower centre (hood / engine deck)
    const fF = Math.exp(-(((x - WF) / 0.75) ** 2)), fR = Math.exp(-(((x - WR) / 0.70) ** 2));
    y += (0.075 * fF + 0.065 * fR) * Math.exp(-(((za - 0.80) / 0.20) ** 2)) * Math.pow(yN, 3) * s;
    y -= 0.03 * fF * Math.exp(-((zN / 0.35) ** 2)) * Math.pow(yN, 6);
  }
  return [y, z];
}
function archLift(x, y, z) {
  if (Math.abs(z) < 0.62) return y;
  for (const [cx, r, A] of [[WF, RF, AF], [WR, RR, AR]]) {
    const dx = x - cx;
    if (Math.abs(dx) < A) { const ya = r - 0.02 + Math.sqrt(A * A - dx * dx); if (y < ya) return ya; }
  }
  return y;
}

// ---------- decal textures ----------
const horseshoeTex = () => canvasTex(512, 480, (g, w, h) => {
  const shoe = () => { g.beginPath(); g.moveTo(70, h - 30); g.lineTo(60, 200); g.bezierCurveTo(60, 40, w - 60, 40, w - 60, 200); g.lineTo(w - 70, h - 30);
  g.quadraticCurveTo(w / 2, h - 5, 70, h - 30); g.closePath(); }; shoe();
  g.fillStyle = '#07080b'; g.fill();
  g.save(); g.clip(); g.strokeStyle = '#2c3038'; g.lineWidth = 5;
  for (let i = -20; i < 40; i++) { g.beginPath(); g.moveTo(i * 22, 0); g.lineTo(i * 22 + 300, h); g.stroke(); g.beginPath(); g.moveTo(i * 22, h); g.lineTo(i * 22 + 300, 0); g.stroke(); }
  g.restore();
  const grd = g.createLinearGradient(0, 0, w, h); grd.addColorStop(0, '#ffffff'); grd.addColorStop(0.5, '#9aa3b0'); grd.addColorStop(1, '#f2f4f8');
  shoe(); g.strokeStyle = grd; g.lineWidth = 40; g.stroke(); g.strokeStyle = 'rgba(255,255,255,0.9)'; g.lineWidth = 8; g.stroke();
});
const quadLightTex = (emis) => canvasTex(512, 160, (g, w, h) => {
  if (emis) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
  else { roundPoly(g, [[10, 30], [w - 10, 10], [w - 20, h - 20], [20, h - 10]], 30); g.fillStyle = '#050608'; g.fill(); }
  for (let i = 0; i < 4; i++) {
    const x = 70 + i * 120, y = 85 - i * 6;
    g.save(); g.translate(x, y);
    if (!emis) { g.shadowColor = '#cfe8ff'; g.shadowBlur = 22; }
    g.fillStyle = emis ? '#fff' : '#eef6ff'; roundPoly(g, [[-38, -30], [38, -30], [38, 30], [-38, 30]], 12); g.fill();
    if (!emis) { g.fillStyle = '#8aa0b8'; g.fillRect(-38, 18, 76, 8); }
    g.restore();
  }
});
const meshPanel = (w, h, r, hole = '#050507', wire = '#1f2228') => canvasTex(w, h, (g) => {
  roundPoly(g, [[4, 4], [w - 4, 4], [w - 4, h - 4], [4, h - 4]], r); g.fillStyle = hole; g.fill();
  g.save(); g.clip(); g.strokeStyle = wire; g.lineWidth = 4;
  for (let i = -40; i < 80; i++) { g.beginPath(); g.moveTo(i * 18, 0); g.lineTo(i * 18 + h, h); g.stroke(); g.beginPath(); g.moveTo(i * 18, h); g.lineTo(i * 18 + h, 0); g.stroke(); }
  g.restore();
});
const rearTex = (emis) => canvasTex(1536, 360, (g, w, h) => {
  if (emis) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); }
  else {
    roundPoly(g, [[20, 30], [w - 20, 30], [w - 60, h - 20], [60, h - 20]], 50); g.fillStyle = '#040406'; g.fill();
    g.save(); g.clip(); g.strokeStyle = '#1b1d22'; g.lineWidth = 5;
    for (let i = -60; i < 120; i++) { g.beginPath(); g.moveTo(i * 20, 0); g.lineTo(i * 20 + h, h); g.stroke(); g.beginPath(); g.moveTo(i * 20, h); g.lineTo(i * 20 + h, 0); g.stroke(); }
    g.restore();
  }
  // one continuous LED light bar following a gentle arc
  g.save(); if (!emis) { g.shadowColor = '#ff2010'; g.shadowBlur = 30; }
  g.strokeStyle = emis ? '#fff' : '#ff2a18'; g.lineWidth = 22; g.lineCap = 'round';
  g.beginPath(); g.moveTo(70, 80); g.quadraticCurveTo(w / 2, 40, w - 70, 80); g.stroke(); g.restore();
});
const sideIntakeTex = (mirror) => canvasTex(800, 700, (g, w, h) => {
  g.save(); if (mirror) { g.translate(w, 0); g.scale(-1, 1); }
  // canvas x: 0..800 <-> world x -1.02 .. -0.22 ; canvas y: 0..700 <-> world y 0.95 .. 0.25
  const X = x => (x + 1.02) / 0.80 * w, Y = y => (0.95 - y) / 0.70 * h;
  g.beginPath();
  const ys = []; for (let y = 0.30; y <= 0.90; y += 0.02) ys.push(y);
  ys.forEach((y, i) => { const px = X(cAt(y) + 0.05); if (i === 0) g.moveTo(px, Y(y)); else g.lineTo(px, Y(y)); });
  g.quadraticCurveTo(X(-0.40), Y(0.90), X(-0.30), Y(0.80));
  g.lineTo(X(-0.36), Y(0.36)); g.quadraticCurveTo(X(-0.45), Y(0.30), X(cAt(0.30) + 0.05), Y(0.30));
  g.closePath(); g.fillStyle = '#040406'; g.fill();
  g.save(); g.clip(); g.strokeStyle = '#1c1e24'; g.lineWidth = 7; for (let i = 0; i < 30; i++) { g.beginPath(); g.moveTo(0, 30 + i * 26); g.lineTo(w, 30 + i * 26); g.stroke(); } g.restore();
  g.restore();
});

// ---------- build ----------
export function buildCar() {
  const car = new THREE.Group();
  const parts = {}; const clipSolid = [], clipXray = [];
  const LIGHT = new THREE.Color('#1f55d8'), DARK = new THREE.Color('#0a1330'), ARCH = new THREE.Color('#050505');

  const paint = new THREE.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, metalness: 0.45, roughness: 0.32, clearcoat: 1, clearcoatRoughness: 0.03 });
  const darkPaint = new THREE.MeshPhysicalMaterial({ color: DARK, metalness: 0.5, roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.03 });
  const blackGloss = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: 0.2, roughness: 0.25, clearcoat: 1 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x05070a, metalness: 0.9, roughness: 0.04, envMapIntensity: 1.6 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xf2f4f8, metalness: 1, roughness: 0.08 });
  const rimMat = new THREE.MeshStandardMaterial({ color: 0xc4c8d0, metalness: 1, roughness: 0.18 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.9, roughness: 0.35 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.92 });
  const ccb = new THREE.MeshStandardMaterial({ color: 0x3c3e44, metalness: 0.6, roughness: 0.5 });
  const caliperM = new THREE.MeshPhysicalMaterial({ color: 0x2b6cff, roughness: 0.3, clearcoat: 1 });
  const interior = new THREE.MeshStandardMaterial({ color: 0x2a1d16, roughness: 0.7 });
  const reg = (m, list = clipSolid) => { m.castShadow = true; m.receiveShadow = true; list.push(m); return m; };
  const regW = m => { m.castShadow = true; m.receiveShadow = true; return m; };

  // --- body (two-tone via vertex colours)
  const N = 520, xs = [];
  for (let i = 0; i <= N; i++) { const t = i / N; xs.push(XR + (XF - XR) * (0.5 - 0.5 * Math.cos(Math.PI * t))); }
  const cols = [];
  const bodyGeo = loft(xs, 200, (x, th) => {
    const [y, z] = bodySection(x, th); const yl = archLift(x, y, z);
    const col = yl - y > 0.004 ? ARCH : (x < cAt(yl) ? DARK : LIGHT); cols.push(col.r, col.g, col.b);
    return [x, yl, z];
  });
  bodyGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3));
  bodyGeo.computeVertexNormals();
  const body = reg(new THREE.Mesh(bodyGeo, paint)); car.add(body);

  // --- canopy
  const ROOF = [[-1.80, 0.96], [-1.4, 1.03], [-0.9, 1.12], [-0.5, 1.185], [-0.15, 1.212], [0.15, 1.19], [0.45, 1.09], [0.72, 0.95], [0.92, 0.85]];
  const GWB = [[-1.80, 0.42], [-1.2, 0.62], [-0.6, 0.73], [0.2, 0.75], [0.6, 0.71], [0.92, 0.60]];
  const GE = 3.0;
  const ghPoint = (x, th, inflate = 0) => {
    const roof = interp(ROOF, x) + inflate, base = topAt(x) - 0.10, wb = interp(GWB, x) + inflate, wt = wb - 0.24;
    const c = Math.cos(th), s = Math.sin(th);
    if (s < 0) return [x, base, wb * Math.sign(c) * Math.min(1, Math.abs(c) * 1.2)];
    const zN = sgnpow(c, 2 / GE), yN = sgnpow(s, 2 / GE);
    return [x, base + (roof - base) * yN, zN * (wb + (wt - wb) * yN)];
  };
  const thAtY = (x, y) => { const roof = interp(ROOF, x), base = topAt(x) - 0.10; const yN = Math.min(1, Math.max(0, (y - base) / (roof - base))); return Math.asin(Math.pow(yN, GE / 2)); };
  const gxs = []; for (let i = 0; i <= 300; i++) gxs.push(-1.80 + (0.92 + 1.80) * i / 300);
  const ghGeo = loft(gxs, 160, (x, th) => ghPoint(x, th)); ghGeo.computeVertexNormals();
  const gh = reg(new THREE.Mesh(ghGeo, darkPaint)); car.add(gh);
  function patch(x0, x1, nx, nv, a, b, inflate, mat, mirror = false) {
    const pos = [], idx = [];
    for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx; const A = a(x), B = b(x);
      for (let j = 0; j <= nv; j++) { const p = ghPoint(x, A + (B - A) * j / nv, inflate); if (mirror) p[2] = -p[2]; pos.push(...p); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j, w = q + nv + 1; if (mirror) idx.push(q, q + 1, w, q + 1, w + 1, w); else idx.push(q, w, q + 1, q + 1, w, w + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = reg(new THREE.Mesh(g, mat)); car.add(m); return m;
  }
  const PI = Math.PI;
  patch(0.24, 0.90, 80, 60, () => 0.48, () => PI - 0.48, 0.005, glass); // windshield
  const sTop = 0.90;
  const sgBot = x => thAtY(x, topAt(x) + 0.03);
  const sgTop = x => { const tr = Math.min(1, Math.max(0, (x + 0.58) / 0.30)), tf = Math.min(1, Math.max(0, (0.78 - x) / 0.14)); const b = sgBot(x); return b + (sTop - b) * Math.min(smooth(tr), tf); };
  for (const mir of [false, true]) patch(-0.58, 0.78, 110, 14, sgBot, sgTop, 0.006, glass, mir);
  patch(-1.70, -0.75, 70, 30, () => 0.72, () => PI - 0.72, 0.005, new THREE.MeshPhysicalMaterial({ color: 0x07090c, metalness: 0.8, roughness: 0.1 })); // engine window
  // centre spine fin: from the roof all the way to the tail
  { const pts = []; for (let x = 0.1; x >= -2.15; x -= 0.05) { const y = x > -1.80 ? interp(ROOF, x) : topAt(x); pts.push(new THREE.Vector3(x, y + 0.012, 0)); }
    const fin = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.016, 8), darkPaint)); fin.scale.z = 0.6; car.add(fin); }
  // the "Bugatti line" ridge on the hood
  { const pts = []; for (let x = 2.18; x >= 0.92; x -= 0.05) pts.push(new THREE.Vector3(x, topAt(x) - 0.028 + 0.004, 0));
    const r = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.012, 8), chrome)); car.add(r); }

  // arch caps
  for (const [cx, r, A] of [[WF, RF, AF], [WR, RR, AR]]) for (const s of [1, -1]) {
    const sh = new THREE.Shape(); const yc = 0.14 - (r - 0.02); const a0 = Math.asin(Math.max(-1, yc / (A + 0.01))); sh.absarc(0, 0, A + 0.01, a0, Math.PI - a0, false); sh.closePath();
    const cap = reg(new THREE.Mesh(new THREE.ShapeGeometry(sh, 32), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 1, side: THREE.DoubleSide })));
    cap.position.set(cx, r - 0.02, s * 0.615); car.add(cap);
  }

  // --- decals
  car.updateMatrixWorld(true);
  const decal = (mesh, pos, rot, size, map, emisMap, emisColor, metal = 0.3) => {
    const m = new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.2, metalness: metal });
    if (emisMap) { m.emissiveMap = emisMap; m.emissive = new THREE.Color(emisColor); m.emissiveIntensity = 2.4; }
    const d = new THREE.Mesh(new DecalGeometry(mesh, new THREE.Vector3(...pos), new THREE.Euler(...rot), new THREE.Vector3(...size)), m);
    clipSolid.push(d); car.add(d); return d;
  };
  const front = [0, PI / 2, 0], rear = [0, -PI / 2, 0];
  decal(body, [2.26, 0.36, 0], front, [0.50, 0.44, 0.5], horseshoeTex(), null, 0, 0.0);
  for (const s of [1, -1]) decal(body, [2.10, 0.59, s * 0.70], front, [0.46, 0.13, 0.6], quadLightTex(false), quadLightTex(true), 0xeaf4ff);
  for (const s of [1, -1]) decal(body, [2.20, 0.27, s * 0.62], front, [0.40, 0.17, 0.5], meshPanel(512, 220, 60));
  decal(body, [2.22, 0.17, 0], front, [1.70, 0.07, 0.5], meshPanel(512, 60, 20, '#050506', '#050506'));
  decal(body, [-2.24, 0.60, 0], rear, [1.80, 0.42, 0.6], rearTex(false), rearTex(true), 0xff2010);
  decal(body, [-2.22, 0.26, 0], rear, [1.85, 0.20, 0.6], meshPanel(1024, 110, 30));
  decal(body, [-0.62, 0.60, 0.98], [0, 0, 0], [0.80, 0.70, 0.5], sideIntakeTex(false));
  decal(body, [-0.62, 0.60, -0.98], [0, PI, 0], [0.80, 0.70, 0.5], sideIntakeTex(true));
  // chrome C-line trim following the body surface
  const ray = new THREE.Raycaster();
  for (const s of [1, -1]) {
    const pts = [];
    for (let y = 0.16; y <= 1.02; y += 0.02) {
      const x = cAt(y); ray.set(new THREE.Vector3(x, y, s * 3), new THREE.Vector3(0, 0, -s));
      const hit = ray.intersectObjects([body, gh])[0]; if (hit) pts.push(hit.point.clone().add(new THREE.Vector3(0, 0, s * 0.004)));
    }
    if (pts.length > 3) { const tr = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 120, 0.016, 10), chrome)); car.add(tr); }
  }
  // mirrors on stalks, side skirts
  for (const s of [1, -1]) {
    const stalk = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.015, 0.16, 10), chrome)); stalk.position.set(0.60, 0.97, s * 0.86); stalk.rotation.x = s * 1.1; car.add(stalk);
    const cap = reg(new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 16), darkPaint)); cap.scale.set(1.0, 0.55, 0.9); cap.position.set(0.58, 1.03, s * 0.95); car.add(cap);
    const sk = reg(new THREE.Mesh(new THREE.BoxGeometry(1.75, 0.04, 0.05), blackGloss)); sk.position.set(-0.05, 0.15, s * 0.955); car.add(sk);
  }

  // --- rear wing (retractable / airbrake)
  const wing = new THREE.Group(); wing.position.set(-1.96, 0.935, 0); car.add(wing);
  const af = new THREE.Shape(); af.moveTo(0.24, 0); af.bezierCurveTo(0.20, 0.045, -0.05, 0.05, -0.24, 0.012); af.lineTo(-0.24, -0.004); af.bezierCurveTo(-0.05, 0.005, 0.18, -0.02, 0.24, 0);
  const wingGeo = new THREE.ExtrudeGeometry(af, { depth: 1.62, bevelEnabled: true, bevelThickness: 0.01, bevelSize: 0.006, bevelSegments: 2, curveSegments: 16 }); wingGeo.translate(0, 0, -0.81);
  const wingBlade = reg(new THREE.Mesh(wingGeo, darkPaint)); wing.add(wingBlade);
  const struts = [];
  for (const z of [-0.42, 0.42]) { const st = reg(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1, 0.025), rimDark)); st.position.set(0.02, 0, z); wing.add(st); struts.push(st); }
  (parts.wing ||= []).push(wingBlade, ...struts);
  const setWing = k => { // 0 = flush, 1 = airbrake
    const lift = 0.34 * k; wingBlade.position.y = lift; wingBlade.rotation.z = -0.85 * smooth(Math.min(1, k * 1.15));
    for (const st of struts) { st.scale.y = Math.max(0.001, lift); st.position.y = lift / 2; st.visible = k > 0.02; }
  };
  setWing(0);

  // --- wheels
  const wheels = [], brakes = [];
  function makeWheel(x, z, r, width, rimR, discR) {
    const s = Math.sign(z);
    const g = new THREE.Group(); g.position.set(x, r, z); car.add(g);
    const spin = new THREE.Group(); g.add(spin);
    const W2 = width / 2;
    const prof = [[rimR + 0.004, -W2 + 0.012], [rimR + 0.05, -W2], [r - 0.012, -W2 + 0.008], [r - 0.002, -W2 + 0.035], [r, 0], [r - 0.002, W2 - 0.035], [r - 0.012, W2 - 0.008], [rimR + 0.05, W2], [rimR + 0.004, W2 - 0.012]].map(p => new THREE.Vector2(p[0], p[1]));
    const tire = regW(new THREE.Mesh(new THREE.LatheGeometry(prof, 64), rubber)); tire.rotation.x = PI / 2; spin.add(tire);
    const barrel = regW(new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, width - 0.02, 48, 1, true), rimDark)); barrel.rotation.x = PI / 2; spin.add(barrel);
    const lip = regW(new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.010, 8, 64), rimMat)); lip.position.z = s * (W2 - 0.01); spin.add(lip);
    const face = s * (W2 - 0.03);
    for (let i = 0; i < 5; i++) for (const o of [-0.13, 0.13]) { // 5 twin spokes
      const a = i / 5 * PI * 2 + o;
      const sp = regW(new THREE.Mesh(new THREE.BoxGeometry(0.034, rimR - 0.07, 0.024), rimMat));
      sp.position.set(Math.sin(a) * (rimR * 0.58), Math.cos(a) * (rimR * 0.58), face - s * 0.012); sp.rotation.z = -a + (o > 0 ? -0.10 : 0.10); spin.add(sp);
    }
    const hub = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.075, 0.04, 32), rimMat)); hub.rotation.x = PI / 2; hub.position.z = face; spin.add(hub);
    const cc = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.038, 0.038, 0.046, 24), darkPaint)); cc.rotation.x = PI / 2; cc.position.z = face + s * 0.004; spin.add(cc);
    const d = regW(new THREE.Mesh(new THREE.CylinderGeometry(discR, discR, 0.036, 48), ccb)); d.rotation.x = PI / 2; d.position.z = -s * 0.01; spin.add(d);
    const hat = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.095, 0.095, 0.05, 32), rimDark)); hat.rotation.x = PI / 2; spin.add(hat);
    const cs = new THREE.Shape(); const a0 = 0.30, a1 = 1.60, r0 = discR - 0.06, r1 = discR + 0.032;
    cs.absarc(0, 0, r1, a0, a1, false); cs.absarc(0, 0, r0, a1, a0, true);
    const cal = regW(new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: 0.10, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 24 }), caliperM));
    cal.position.z = -0.05 - s * 0.01; cal.rotation.z = PI * 0.5; g.add(cal);
    wheels.push(spin); brakes.push(d, cal, hat); (parts.wheels ||= []).push(lip, hub); for (const c of spin.children) if (c.material === rimMat) parts.wheels.push(c);
  }
  for (const s of [1, -1]) { makeWheel(WF, s * DIM.WZF, RF, 0.285, 0.254, 0.21); makeWheel(WR, s * DIM.WZR, RR, 0.355, 0.267, 0.20); }
  parts.brakes = brakes;

  // ---------- internals ----------
  const metal = (c = 0x9aa0a8, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.85, roughness: r });
  const addPart = (name, mesh, parent = car) => { (parts[name] ||= []).push(mesh); mesh.castShadow = true; parent.add(mesh); return mesh; };
  // W16 engine (two narrow-angle VR8 banks in a 90° W), mid-mounted
  const eng = new THREE.Group(); eng.position.set(-0.92, 0.44, 0); car.add(eng);
  const blockM = metal(0x8f949c, 0.45), headM = metal(0xb4b9c0, 0.3), coverM = new THREE.MeshPhysicalMaterial({ color: 0x14161b, roughness: 0.25, clearcoat: 1, metalness: 0.5 });
  addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.28, 0.46), blockM), eng);
  const pan = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.10, 0.36), blockM), eng); pan.position.y = -0.18;
  for (const s of [1, -1]) {
    const bank = new THREE.Group(); bank.position.set(0, 0.10, s * 0.15); bank.rotation.x = s * PI / 4; eng.add(bank);
    const head = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.16, 0.30), headM), bank); head.position.y = 0.13;
    for (const dz of [-0.07, 0.07]) { const cov = addPart('engine', new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.62, 6, 14), coverM), bank); cov.rotation.z = PI / 2; cov.position.set(0, 0.23, dz); }
  }
  const plenum = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.08, 0.20), coverM), eng); plenum.position.y = 0.34;
  // four turbochargers
  const turboM = metal(0xc7915a, 0.3);
  for (const [dx, s] of [[-0.18, 1], [0.12, 1], [-0.18, -1], [0.12, -1]]) {
    const tg = new THREE.Group(); tg.position.set(dx - 0.28, 0.12, s * 0.42); eng.add(tg);
    addPart('turbo', new THREE.Mesh(new THREE.TorusGeometry(0.07, 0.04, 12, 24), turboM), tg);
    const core = addPart('turbo', new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.12, 20), metal(0x9aa0a8, 0.3)), tg); core.rotation.x = PI / 2;
    const pipe = addPart('turbo', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(0, 0, -s * 0.06), new THREE.Vector3(0.1, 0.12, -s * 0.12), new THREE.Vector3(0.25, 0.22, -s * 0.22)]), 16, 0.03, 10), metal(0x3a3d44, 0.4)), tg);
  }
  // 10 radiators
  const radM = () => new THREE.MeshStandardMaterial({ color: 0x3a4250, metalness: 0.7, roughness: 0.4 });
  const rads = [
    [[1.95, 0.36, 0], [0.04, 0.30, 0.62], 0], [[1.80, 0.36, 0.62], [0.04, 0.28, 0.36], 0.5], [[1.80, 0.36, -0.62], [0.04, 0.28, 0.36], -0.5],
    [[-0.58, 0.55, 0.74], [0.30, 0.34, 0.04], 0], [[-0.58, 0.55, -0.74], [0.30, 0.34, 0.04], 0],
    [[-1.20, 0.82, 0.34], [0.36, 0.04, 0.26], 0], [[-1.20, 0.82, -0.34], [0.36, 0.04, 0.26], 0],
    [[-2.05, 0.55, 0.62], [0.04, 0.26, 0.34], -0.4], [[-2.05, 0.55, -0.62], [0.04, 0.26, 0.34], 0.4], [[-2.08, 0.50, 0], [0.04, 0.22, 0.50], 0],
  ];
  for (const [p, sz, ry] of rads) { const m = addPart('cooling', new THREE.Mesh(new THREE.BoxGeometry(...sz), radM())); m.position.set(...p); m.rotation.y = ry; }
  // 7-speed DSG + rear diff
  const trM = metal(0x9ba1a9, 0.4);
  const gb = addPart('trans', new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.30, 0.38), trM)); gb.position.set(-1.62, 0.38, 0);
  const bell = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.17, 0.20, 0.14, 32), trM)); bell.rotation.z = PI / 2; bell.position.set(-1.33, 0.40, 0);
  // AWD driveline
  const dsM = metal(0xb0b5bc, 0.25);
  const ds = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 2.62, 20), dsM)); ds.rotation.z = PI / 2; ds.position.set(-0.05, 0.22, 0.10);
  const fd = addPart('drive', new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.26), metal(0x7d828a, 0.4))); fd.position.set(WF, 0.32, 0);
  const rd = addPart('drive', new THREE.Mesh(new THREE.SphereGeometry(0.13, 28, 20), metal(0x7d828a, 0.4))); rd.position.set(WR, 0.35, 0);
  for (const s of [1, -1]) {
    const hf = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, 0.62, 14), dsM)); hf.rotation.x = PI / 2; hf.position.set(WF, RF, s * 0.45);
    const hr = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 0.62, 14), dsM)); hr.rotation.x = PI / 2; hr.position.set(WR, RR, s * 0.45);
  }
  // suspension
  const chM = metal(0x55595f, 0.5), springM = new THREE.MeshStandardMaterial({ color: 0x2b6cff, metalness: 0.4, roughness: 0.35 });
  for (const [cx, s] of [[WF, 1], [WF, -1], [WR, 1], [WR, -1]]) {
    const arm = addPart('chassis', new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.55), chM)); arm.position.set(cx, 0.22, s * 0.50);
    const helix = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * PI * 2 * 6; helix.push(new THREE.Vector3(Math.cos(a) * 0.055, i / 120 * 0.28, Math.sin(a) * 0.055)); }
    const sp = addPart('chassis', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 360, 0.011, 8), springM)); sp.position.set(cx + (cx > 0 ? -0.08 : 0.10), 0.34, s * 0.58);
  }
  // exhaust: collectors -> central muffler -> 4 central tips
  const exM = metal(0xa9aeb5, 0.3);
  for (const s of [1, -1]) addPart('exhaust', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(-0.92, 0.50, s * 0.42), new THREE.Vector3(-1.45, 0.58, s * 0.32), new THREE.Vector3(-1.95, 0.50, s * 0.12)]), 30, 0.04, 12), exM));
  const muf = addPart('exhaust', new THREE.Mesh(new THREE.BoxGeometry(0.24, 0.20, 0.56), exM)); muf.position.set(-1.98, 0.48, 0);
  for (const [dy, dz] of [[0.04, -0.08], [0.04, 0.08], [-0.06, -0.08], [-0.06, 0.08]]) {
    const tip = addPart('exhaust', new THREE.Mesh(new THREE.CylinderGeometry(0.042, 0.042, 0.22, 28, 1, true), chrome.clone())); tip.rotation.z = PI / 2; tip.position.set(-2.18, 0.46 + dy, dz);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(0.04, 24), new THREE.MeshBasicMaterial({ color: 0x030303 })); hole.rotation.y = -PI / 2; hole.position.set(-2.26, 0.46 + dy, dz); car.add(hole);
  }
  // cabin
  for (const s of [1, -1]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.10, 0.44), interior); seat.position.set(-0.05, 0.30, s * 0.34); car.add(seat); clipSolid.push(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.58, 0.42), interior); back.position.set(-0.33, 0.58, s * 0.34); back.rotation.z = -0.28; car.add(back); clipSolid.push(back);
  }
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 1.25), interior); dash.position.set(0.62, 0.80, 0); car.add(dash); clipSolid.push(dash);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 12, 40), new THREE.MeshStandardMaterial({ color: 0x111111 })); sw.position.set(0.40, 0.76, 0.34); sw.rotation.set(0, PI / 2, 0); sw.rotateX(0.5); car.add(sw); clipSolid.push(sw);
  const spine = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.05, 0.10), chrome); spine.position.set(0.25, 0.62, 0); spine.rotation.z = 0.25; car.add(spine); clipSolid.push(spine);

  // ---------- X-ray shell ----------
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
  return { car, parts, wheels, clipSolid, clipXray, xrayMat, setWing };
}
