// Generic procedural car generator driven by a config object. x = length (front +x), y = up, z = width.
import * as THREE from 'three';
import { DecalGeometry } from 'three/addons/geometries/DecalGeometry.js';

export const smooth = t => t * t * (3 - 2 * t);
const _pchip = new Map();
export function interp(tab, x) { // monotone cubic (PCHIP) interpolation – smooth, no wobble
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
export const sgnpow = (v, p) => Math.sign(v) * Math.pow(Math.abs(v), p);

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

// ======================================================================
// Shape helper: builds smooth profile tables from a handful of key heights
// ======================================================================
export function shape(p) {
  const { XF, XR, WF, WR } = p;
  const TOP = p.TOP || [
    [XR, p.tailY], [XR + 0.07, p.tailTopY], [XR + 0.30, p.deckEndY ?? p.tailTopY + 0.02],
    ...(p.deckPts || []),
    [p.cowlX, p.cowlY], [(p.cowlX + WF) / 2, (p.cowlY + p.hoodY) / 2 + (p.hoodBulge || 0)], [WF, p.hoodY],
    [XF - 0.22, p.noseTopY], [XF, p.noseY],
  ].sort((a, b) => a[0] - b[0]);
  const BOT = p.BOT || [[XR, p.rearBotY ?? 0.32], [XR + 0.18, p.sill + 0.06], [XR + 0.45, p.sill], [XF - 0.45, p.sill], [XF - 0.16, p.sill + 0.03], [XF, p.frontBotY ?? 0.22]];
  const hw = p.W / 2;
  const HW = p.HW || [[XR, hw * 0.86], [XR + 0.16, hw * 0.96], [WR, hw * (p.hipW ?? 1.0)], [(WR + WF) / 2, hw * (p.waistW ?? 0.96)], [WF, hw * (p.shoulderW ?? 0.99)], [XF - 0.18, hw * 0.93], [XF, hw * (p.noseW ?? 0.80)]];
  return { TOP, BOT, HW };
}

// ======================================================================
// Canvas art renderer for decals (lights, grilles, intakes ...)
// shapes: {p:[[u,v]..] normalized, r, fill, glow, mesh, stroke, lw, circle:[u,v,r], line:[[u,v]..]}
// ======================================================================
function drawShapes(g, w, h, shapes, emis, flip) {
  g.save(); if (flip) { g.translate(w, 0); g.scale(-1, 1); }
  for (const s of shapes) {
    const P = (s.p || []).map(([u, v]) => [u * w, v * h]);
    const path = () => {
      if (s.circle) { g.beginPath(); g.arc(s.circle[0] * w, s.circle[1] * h, s.circle[2] * w, 0, Math.PI * 2); }
      else if (s.line) { g.beginPath(); s.line.forEach(([u, v], i) => i ? g.lineTo(u * w, v * h) : g.moveTo(u * w, v * h)); }
      else roundPoly(g, P, (s.r || 0) * w);
    };
    if (emis) {
      if (!s.glow) continue;
      path(); if (s.line) { g.strokeStyle = '#fff'; g.lineWidth = (s.lw || 0.01) * w; g.lineCap = 'round'; g.stroke(); } else { g.fillStyle = '#fff'; g.fill(); }
      continue;
    }
    g.save();
    if (s.glow) { g.shadowColor = s.glow; g.shadowBlur = 0.03 * w; }
    path();
    if (s.line) { g.strokeStyle = s.glow || s.stroke || '#fff'; g.lineWidth = (s.lw || 0.01) * w; g.lineCap = 'round'; g.stroke(); g.restore(); continue; }
    if (s.fill || s.glow) { g.fillStyle = s.glow ? (s.fill || '#fff') : s.fill; g.fill(); }
    g.restore();
    if (s.mesh) {
      g.save(); path(); g.clip(); g.strokeStyle = s.meshColor || '#23252b'; g.lineWidth = 0.006 * w;
      const st = (s.meshSize || 0.025) * w;
      if (s.mesh === 'slats') for (let y = 0; y < h; y += st) { g.beginPath(); g.moveTo(0, y); g.lineTo(w, y); g.stroke(); }
      else if (s.mesh === 'vslats') for (let x = 0; x < w; x += st) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, h); g.stroke(); }
      else if (s.mesh === 'hex') { for (let y = 0, r = 0; y < h + st; y += st * 0.87, r++) for (let x = (r % 2) * st / 2; x < w + st; x += st) { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 3 * k + Math.PI / 6; g.lineTo(x + Math.cos(a) * st * 0.45, y + Math.sin(a) * st * 0.45); } g.closePath(); g.stroke(); } }
      else for (let i = -w; i < 2 * w; i += st) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i + h, h); g.stroke(); g.beginPath(); g.moveTo(i, h); g.lineTo(i + h, 0); g.stroke(); }
      g.restore();
    }
    if (s.stroke && !s.line) { path(); g.strokeStyle = s.stroke; g.lineWidth = (s.lw || 0.01) * w; g.stroke(); }
  }
  g.restore();
}
function artTex(shapes, aspect, emis, flip) {
  const w = 1024, h = Math.max(32, Math.round(1024 * aspect));
  return canvasTex(w, h, (g) => { if (emis) { g.fillStyle = '#000'; g.fillRect(0, 0, w, h); } drawShapes(g, w, h, shapes, emis, flip); });
}

// ======================================================================
// Main builder
// ======================================================================
export function buildCar(cfg) {
  const car = new THREE.Group();
  const parts = {}; const clipSolid = [], clipXray = [];
  const D = cfg.dim, B = cfg.body, CB = cfg.cabin, COL = cfg.colors;
  const { XF, XR, WF, WR, RF, RR } = D;
  const AF = D.AF ?? RF + 0.06, AR = D.AR ?? RR + 0.06;
  const { TOP, BOT, HW } = shape({ XF, XR, WF, WR, ...B });
  const topAt = x => interp(TOP, x);
  const PI = Math.PI;

  const paint = new THREE.MeshPhysicalMaterial({ color: 0xffffff, vertexColors: true, metalness: COL.metal ?? 0.35, roughness: COL.rough ?? 0.32, clearcoat: COL.matte ? 0.0 : 1, clearcoatRoughness: 0.03 });
  const bodyCol = new THREE.Color(COL.paint);
  const paintSolid = new THREE.MeshPhysicalMaterial({ color: bodyCol, metalness: COL.metal ?? 0.35, roughness: COL.rough ?? 0.32, clearcoat: COL.matte ? 0 : 1, clearcoatRoughness: 0.03 });
  const accentMat = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(COL.accent || '#0b0b0d'), metalness: 0.3, roughness: 0.25, clearcoat: 1 });
  const blackGloss = new THREE.MeshPhysicalMaterial({ color: 0x0b0b0d, metalness: 0.2, roughness: 0.25, clearcoat: 1 });
  const glass = new THREE.MeshPhysicalMaterial({ color: 0x05070a, metalness: 0.9, roughness: 0.04, envMapIntensity: 1.6 });
  const chrome = new THREE.MeshStandardMaterial({ color: 0xeef0f4, metalness: 1, roughness: 0.1 });
  const rimCol = { silver: 0xc0c4cc, dark: 0x3a3d44, black: 0x18191c, gold: 0xb8953c, bronze: 0x6e5a3e }[COL.rim || 'silver'];
  const rimMat = new THREE.MeshStandardMaterial({ color: rimCol, metalness: 1, roughness: 0.22 });
  const rimDark = new THREE.MeshStandardMaterial({ color: 0x2a2d33, metalness: 0.9, roughness: 0.35 });
  const rubber = new THREE.MeshStandardMaterial({ color: 0x141416, roughness: 0.92 });
  const discM = new THREE.MeshStandardMaterial({ color: COL.ceramic ? 0x3c3e44 : 0x8a8d93, metalness: 0.8, roughness: 0.4 });
  const caliperM = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(COL.caliper || '#d0141b'), roughness: 0.3, clearcoat: 1 });
  const interior = new THREE.MeshStandardMaterial({ color: new THREE.Color(COL.interior || '#1b1b1f'), roughness: 0.75 });
  const reg = (m, list = clipSolid) => { m.castShadow = true; m.receiveShadow = true; list.push(m); return m; };
  const regW = m => { m.castShadow = true; m.receiveShadow = true; return m; };
  const addPart = (name, mesh, parent = car) => { (parts[name] ||= []).push(mesh); mesh.castShadow = true; parent.add(mesh); return mesh; };

  // ---------------- body ----------------
  const rf = B.rf ?? 0.10, rr = B.rr ?? 0.08;
  const endScale = x => {
    if (x > XF - rf) { const u = (x - (XF - rf)) / rf; return Math.sqrt(Math.max(0, 1 - u * u)); }
    if (x < XR + rr) { const u = ((XR + rr) - x) / rr; return Math.sqrt(Math.max(0, 1 - u * u)); }
    return 1;
  };
  const nTop = B.nTop ?? 3.8, nBot = B.nBot ?? 5.0, tumble = B.tumble ?? 0.08;
  const bodySection = (x, th) => {
    const top = interp(TOP, x), bot = interp(BOT, x), hw = interp(HW, x), s = endScale(x);
    const c = Math.cos(th), sn = Math.sin(th);
    const n = sn > 0 ? nTop : nBot;
    const zN = sgnpow(c, 2 / n), yN = sgnpow(sn, 2 / n);
    const cy = bot + (top - bot) * 0.5, ry = (top - bot) * 0.5;
    let z = hw * zN * s;
    if (yN > 0) z *= 1 - tumble * Math.pow(yN, 3); else z *= 1 - 0.07 * Math.pow(-yN, 3);
    let y = cy + ry * yN * (0.80 + 0.20 * s);
    const za = Math.abs(zN);
    if (yN > 0) {
      const fF = Math.exp(-(((x - WF) / 0.70) ** 2)), fR = Math.exp(-(((x - WR) / 0.70) ** 2));
      y += ((B.fenderF ?? 0.02) * fF + (B.fenderR ?? 0.02) * fR) * Math.exp(-(((za - (B.fenderZ ?? 0.80)) / 0.20) ** 2)) * Math.pow(yN, 3) * s;
      if (B.hoodDip) y -= B.hoodDip * fF * Math.exp(-((zN / 0.35) ** 2)) * Math.pow(yN, 6);
    }
    if (B.crease && za > 0.6) { const t = (yN - B.crease.y) / 0.06; const step = t > 0 ? Math.exp(-t * 0.8) : Math.exp(t * 6); z += Math.sign(z) * B.crease.amt * step * s; }
    return [y, z];
  };
  const archLift = (x, y, z) => {
    if (Math.abs(z) < (B.archZ ?? 0.62)) return y;
    for (const [cx, r, A] of [[WF, RF, AF], [WR, RR, AR]]) { const dx = x - cx; if (Math.abs(dx) < A) { const ya = r - 0.02 + Math.sqrt(A * A - dx * dx); if (y < ya) return ya; } }
    return y;
  };
  const LIGHT = bodyCol, DARK = new THREE.Color(COL.tone2 || COL.paint), ARCH = new THREE.Color('#050505');
  const toneAt = B.tone2 ? ((x, y, z) => B.tone2(x, y, z)) : null;
  const N = 520, xs = []; for (let i = 0; i <= N; i++) { const t = i / N; xs.push(XR + (XF - XR) * (0.5 - 0.5 * Math.cos(Math.PI * t))); }
  const cols = [];
  const bodyGeo = loft(xs, 200, (x, th) => {
    const [y, z] = bodySection(x, th); const yl = archLift(x, y, z);
    const col = yl - y > 0.004 ? ARCH : (toneAt && toneAt(x, yl, z) ? DARK : LIGHT); cols.push(col.r, col.g, col.b);
    return [x, yl, z];
  });
  bodyGeo.setAttribute('color', new THREE.Float32BufferAttribute(cols, 3)); bodyGeo.computeVertexNormals();
  const body = reg(new THREE.Mesh(bodyGeo, paint)); car.add(body);

  // ---------------- cabin ----------------
  const ROOF = CB.ROOF, GWB = CB.GWB, GE = CB.GE ?? 3.0, gDrop = CB.drop ?? 0.10, wtD = CB.wtDelta ?? 0.24;
  const gx0 = ROOF[0][0], gx1 = ROOF[ROOF.length - 1][0];
  const ghPoint = (x, th, inflate = 0) => {
    const roof = interp(ROOF, x) + inflate, base = topAt(x) - gDrop, wb = interp(GWB, x) + inflate, wt = wb - wtD;
    const c = Math.cos(th), s = Math.sin(th);
    if (s < 0) return [x, base, wb * Math.sign(c) * Math.min(1, Math.abs(c) * 1.2)];
    const zN = sgnpow(c, 2 / GE), yN = sgnpow(s, 2 / GE);
    return [x, base + (roof - base) * yN, zN * (wb + (wt - wb) * yN)];
  };
  const thAtY = (x, y) => { const roof = interp(ROOF, x), base = topAt(x) - gDrop; const yN = Math.min(1, Math.max(0, (y - base) / Math.max(1e-3, roof - base))); return Math.asin(Math.pow(yN, GE / 2)); };
  const gxs = []; for (let i = 0; i <= 300; i++) gxs.push(gx0 + (gx1 - gx0) * i / 300);
  const ghGeo = loft(gxs, 160, (x, th) => ghPoint(x, th)); ghGeo.computeVertexNormals();
  const baseMat = CB.base === 'body' ? paintSolid : CB.base === 'accent' ? accentMat : blackGloss;
  const gh = reg(new THREE.Mesh(ghGeo, baseMat)); car.add(gh);
  function patch(x0, x1, nx, nv, a, b, inflate, mat, mirror = false) {
    const pos = [], idx = [];
    for (let i = 0; i <= nx; i++) { const x = x0 + (x1 - x0) * i / nx; const A = a(x), Bv = b(x);
      for (let j = 0; j <= nv; j++) { const p = ghPoint(x, A + (Bv - A) * j / nv, inflate); if (mirror) p[2] = -p[2]; pos.push(...p); } }
    for (let i = 0; i < nx; i++) for (let j = 0; j < nv; j++) { const q = i * (nv + 1) + j, w = q + nv + 1; if (mirror) idx.push(q, q + 1, w, q + 1, w + 1, w); else idx.push(q, w, q + 1, q + 1, w, w + 1); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals();
    const m = reg(new THREE.Mesh(g, mat)); car.add(m); return m;
  }
  const roofMat = CB.roof?.color === 'black' ? blackGloss : CB.roof?.color === 'accent' ? accentMat : paintSolid;
  let roofMesh = null;
  if (CB.roof) roofMesh = patch(CB.roof.x0, CB.roof.x1, 80, 40, () => CB.roof.th, () => PI - CB.roof.th, 0.004, roofMat);
  if (CB.sail) for (const mir of [false, true]) patch(CB.sail.x0, CB.sail.x1, 50, 20, () => 0.0, () => CB.sail.th, 0.003, CB.sail.color === 'black' ? blackGloss : paintSolid, mir);
  patch(CB.ws.x0, CB.ws.x1, 80, 60, () => CB.ws.th, () => PI - CB.ws.th, 0.005, glass);
  const S = CB.side;
  const sgBot = x => thAtY(x, topAt(x) + (S.belt ?? 0.03));
  const sgTop = x => { const tr = Math.min(1, Math.max(0, (x - S.x0) / (S.rearTaper ?? 0.30))), tf = Math.min(1, Math.max(0, (S.x1 - x) / (S.frontTaper ?? 0.12))); const b = sgBot(x); return b + (S.top - b) * Math.min(smooth(tr), tf); };
  for (const mir of [false, true]) {
    patch(S.x0, S.x1, 110, 14, sgBot, sgTop, 0.006, glass, mir);
    if (S.bPillar != null) patch(S.bPillar - 0.035, S.bPillar + 0.035, 4, 10, sgBot, () => S.top, 0.009, blackGloss, mir);
  }
  if (CB.rear) patch(CB.rear.x0, CB.rear.x1, 80, 50, () => CB.rear.th, () => PI - CB.rear.th, 0.006, CB.rear.louver ? blackGloss : glass);
  if (CB.fin) { const pts = []; for (let x = CB.fin.x0; x >= CB.fin.x1; x -= 0.05) pts.push(new THREE.Vector3(x, (x >= gx0 && x <= gx1 ? interp(ROOF, x) : topAt(x)) + 0.01, 0)); const fin = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.014, 8), paintSolid)); fin.scale.z = 0.6; car.add(fin); }
  if (CB.roofPart && roofMesh) (parts[CB.roofPart] ||= []).push(roofMesh);

  // arch caps
  for (const [cx, r, A] of [[WF, RF, AF], [WR, RR, AR]]) for (const s of [1, -1]) {
    const sh = new THREE.Shape(); const yc = (B.sill ?? 0.14) + 0.01 - (r - 0.02); const a0 = Math.asin(Math.max(-1, Math.min(1, yc / (A + 0.01)))); sh.absarc(0, 0, A + 0.01, a0, PI - a0, false); sh.closePath();
    const cap = reg(new THREE.Mesh(new THREE.ShapeGeometry(sh, 32), new THREE.MeshStandardMaterial({ color: 0x050506, roughness: 1, side: THREE.DoubleSide })));
    cap.position.set(cx, r - 0.02, s * ((B.archZ ?? 0.62) - 0.005)); car.add(cap);
  }

  // ---------------- decals ----------------
  car.updateMatrixWorld(true);
  const ray = new THREE.Raycaster();
  const hitOn = (o, d, objs = [body, gh]) => { ray.set(new THREE.Vector3(...o), new THREE.Vector3(...d)); const h = ray.intersectObjects(objs)[0]; return h ? h.point : null; };
  const decalAt = (pos, rot, size, map, emisMap, glowCol, part, metal = 0.25, target = body) => {
    const m = new THREE.MeshStandardMaterial({ map, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -4, roughness: 0.25, metalness: metal });
    if (emisMap) { m.emissiveMap = emisMap; m.emissive = new THREE.Color(glowCol || '#ffffff'); m.emissiveIntensity = 2.3; } else m.emissive = new THREE.Color(0);
    const d = new THREE.Mesh(new DecalGeometry(target, new THREE.Vector3(...pos), new THREE.Euler(...rot), new THREE.Vector3(...size)), m);
    if (part) (parts[part] ||= []).push(d);
    clipSolid.push(d); car.add(d); return d;
  };
  for (const dc of cfg.decals || []) {
    const zs = dc.pair ? [dc.z, -dc.z] : [dc.z ?? 0];
    zs.forEach((z, k) => {
      const flip = dc.pair && k === 1;
      const asp = dc.h / dc.w, map = artTex(dc.art, asp, false, flip ^ !!dc.flipArt), em = dc.art.some(s => s.glow) ? artTex(dc.art, asp, true, flip ^ !!dc.flipArt) : null;
      let pos, rot;
      const zr = Math.abs(z) < 0.01 ? 0.013 : z;
      if (dc.side === 'front') { const h = hitOn([XF + 2, dc.y, zr], [-1, 0, 0]); if (!h) return; pos = [h.x - 0.02, dc.y, z]; rot = [0, PI / 2, 0]; }
      else if (dc.side === 'rear') { const h = hitOn([XR - 2, dc.y, zr], [1, 0, 0]); if (!h) return; pos = [h.x + 0.02, dc.y, z]; rot = [0, -PI / 2, 0]; }
      else if (dc.side === 'top') { const h = hitOn([dc.x, 3, z], [0, -1, 0]); if (!h) return; pos = [dc.x, h.y, z]; rot = [-PI / 2, 0, 0]; }
      decalAt(pos, rot, [dc.w, dc.h, dc.depth ?? 0.5], map, em, dc.glowColor, dc.part);
    });
  }
  // side decals defined by world (x,y) polygons
  for (const sd of cfg.sideDecals || []) {
    const xsP = sd.poly.map(p => p[0]), ysP = sd.poly.map(p => p[1]);
    const x0 = Math.min(...xsP) - 0.02, x1 = Math.max(...xsP) + 0.02, y0 = Math.min(...ysP) - 0.02, y1 = Math.max(...ysP) + 0.02;
    const w = x1 - x0, h = y1 - y0, cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const shp = [{ ...sd.style, p: sd.poly.map(([x, y]) => [(x - x0) / w, (y1 - y) / h]) }, ...(sd.extra || [])];
    for (const s of [1, -1]) {
      const tgt = sd.on === 'cabin' ? gh : body; const h0 = hitOn([cx, cy, s * 3], [0, 0, -s], [tgt]); const zc = h0 ? h0.z : s * 0.9;
      const map = artTex(shp, h / w, false, s < 0), em = shp.some(q => q.glow) ? artTex(shp, h / w, true, s < 0) : null;
      decalAt([cx, cy, zc], s > 0 ? [0, 0, 0] : [0, PI, 0], [w, h, sd.depth ?? 0.4], map, em, sd.glowColor, sd.part, 0.25, tgt);
    }
  }
  // character trims following the surface (e.g. side blades, chrome lines)
  for (const tr of cfg.trims || []) for (const s of [1, -1]) {
    const pts = [];
    for (const [x, y] of tr.pts) { const h = hitOn([x, y, s * 3], [0, 0, -s]); if (h) pts.push(h.clone().add(new THREE.Vector3(0, 0, s * 0.004))); }
    if (pts.length > 2) { const m = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 100, tr.r ?? 0.012, 8), tr.mat === 'chrome' ? chrome : tr.mat === 'accent' ? accentMat : blackGloss)); car.add(m); }
  }
  // mirrors & skirts
  let MI; { const mx = CB.side.x1 - 0.06, my = topAt(mx) - 0.04; const h = hitOn([mx, my, 3], [0, 0, -1], [body]); MI = { x: mx, y: topAt(mx) + 0.06, z: (h ? h.z : interp(HW, mx)) + 0.02 }; }
  for (const s of [1, -1]) {
    const arm = reg(new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.035, 0.12), blackGloss)); arm.position.set(MI.x, MI.y - 0.02, s * (MI.z - 0.04)); car.add(arm);
    const cap = reg(new THREE.Mesh(new THREE.SphereGeometry(0.09, 24, 16), cfg.mirrorColor === 'black' ? blackGloss : paintSolid)); cap.scale.set(0.9, 0.55, 1.0); cap.position.set(MI.x - 0.02, MI.y, s * (MI.z + 0.04)); car.add(cap);
    if (cfg.skirt !== false) { const sk = reg(new THREE.Mesh(new THREE.BoxGeometry((WF - WR) - (AF + AR) - 0.05, 0.045, 0.05), blackGloss)); sk.position.set((WF + WR) / 2 + (AR - AF) / 2, (B.sill ?? 0.14) + 0.03, s * (interp(HW, (WF + WR) / 2) - 0.03)); car.add(sk); }
  }

  // ---------------- wing ----------------
  let setWing = () => {};
  if (cfg.wing) {
    const WG = cfg.wing; const wing = new THREE.Group(); wing.position.set(WG.x, WG.y, 0); car.add(wing);
    const c = WG.chord, t = WG.thick ?? 0.05;
    const af = new THREE.Shape(); af.moveTo(c / 2, 0); af.bezierCurveTo(c / 2 - 0.04, t, -c * 0.2, t, -c / 2, t * 0.2); af.lineTo(-c / 2, -0.005); af.bezierCurveTo(-c * 0.2, 0.005, c / 2 - 0.05, -t * 0.4, c / 2, 0);
    const wg = new THREE.ExtrudeGeometry(af, { depth: WG.span, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.005, bevelSegments: 2, curveSegments: 16 }); wg.translate(0, 0, -WG.span / 2);
    const wmat = WG.color === 'body' ? paintSolid : blackGloss;
    const blade = reg(new THREE.Mesh(wg, wmat)); blade.position.y = WG.h ?? 0; blade.rotation.z = WG.angle ?? 0; wing.add(blade);
    const struts = [];
    if (WG.h > 0.02) for (const z of WG.strutZ || [-0.35, 0.35]) {
      if (WG.type === 'swan') { // swan neck: struts hang from the top of the blade
        const pts = [new THREE.Vector3(0.08, -0.02, z), new THREE.Vector3(0.02, WG.h * 0.6, z), new THREE.Vector3(-0.03, WG.h + 0.06, z), new THREE.Vector3(-0.10, WG.h + 0.04, z)];
        const st = reg(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 20, 0.018, 8), blackGloss)); st.scale.z = 0.5; st.position.z = z * 0.5; wing.add(st); struts.push(st);
      } else { const st = reg(new THREE.Mesh(new THREE.BoxGeometry(0.10, WG.h, 0.02), blackGloss)); st.position.set(0, WG.h / 2, z); wing.add(st); struts.push(st); }
    }
    if (WG.endplates) for (const s of [1, -1]) { const ep = reg(new THREE.Mesh(new THREE.BoxGeometry(c * 1.05, 0.14, 0.012), blackGloss)); ep.position.set(0, (WG.h ?? 0) + 0.02, s * WG.span / 2); wing.add(ep); struts.push(ep); }
    (parts.wing ||= []).push(blade, ...struts);
  }

  // ---------------- wheels ----------------
  const wheels = [], brakes = [], wheelGroups = { front: [], rear: [] };
  function makeWheel(x, z, r, width, rimR, discR, front) {
    const s = Math.sign(z);
    const g = new THREE.Group(); g.position.set(x, r, z); car.add(g);
    const spin = new THREE.Group(); g.add(spin);
    const W2 = width / 2;
    const prof = [[rimR + 0.004, -W2 + 0.012], [rimR + 0.045, -W2], [r - 0.012, -W2 + 0.008], [r - 0.002, -W2 + 0.035], [r, 0], [r - 0.002, W2 - 0.035], [r - 0.012, W2 - 0.008], [rimR + 0.045, W2], [rimR + 0.004, W2 - 0.012]].map(p => new THREE.Vector2(p[0], p[1]));
    const tire = regW(new THREE.Mesh(new THREE.LatheGeometry(prof, 64), rubber)); tire.rotation.x = PI / 2; spin.add(tire);
    const barrel = regW(new THREE.Mesh(new THREE.CylinderGeometry(rimR, rimR, width - 0.02, 48, 1, true), rimDark)); barrel.rotation.x = PI / 2; spin.add(barrel);
    const lip = regW(new THREE.Mesh(new THREE.TorusGeometry(rimR, 0.010, 8, 64), rimMat)); lip.position.z = s * (W2 - 0.01); spin.add(lip);
    const face = s * (W2 - 0.03); const nsp = cfg.spokes ?? 10; const twin = !!cfg.twinSpokes;
    for (let i = 0; i < nsp; i++) for (const o of twin ? [-0.12, 0.12] : [0]) {
      const a = i / nsp * PI * 2 + o;
      const sp = regW(new THREE.Mesh(new THREE.BoxGeometry(twin ? 0.03 : 0.036, rimR - 0.07, 0.024), rimMat));
      sp.position.set(Math.sin(a) * rimR * 0.58, Math.cos(a) * rimR * 0.58, face - s * 0.012); sp.rotation.z = -a + (twin ? (o > 0 ? -0.1 : 0.1) : 0); spin.add(sp);
    }
    const hub = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.07, 0.04, 32), rimMat)); hub.rotation.x = PI / 2; hub.position.z = face; spin.add(hub);
    const cc = regW(new THREE.Mesh(new THREE.CylinderGeometry(cfg.centerLock ? 0.045 : 0.035, cfg.centerLock ? 0.045 : 0.035, 0.05, cfg.centerLock ? 6 : 24), cfg.centerLock ? caliperM : blackGloss)); cc.rotation.x = PI / 2; cc.position.z = face + s * 0.004; spin.add(cc);
    const d = regW(new THREE.Mesh(new THREE.CylinderGeometry(discR, discR, 0.032, 48), discM)); d.rotation.x = PI / 2; d.position.z = -s * 0.01; spin.add(d);
    const hat = regW(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.05, 32), rimDark)); hat.rotation.x = PI / 2; spin.add(hat);
    const cs = new THREE.Shape(); const a0 = 0.30, a1 = front ? 1.5 : 1.2, r0 = discR - 0.055, r1 = discR + 0.03;
    cs.absarc(0, 0, r1, a0, a1, false); cs.absarc(0, 0, r0, a1, a0, true);
    const cal = regW(new THREE.Mesh(new THREE.ExtrudeGeometry(cs, { depth: front ? 0.09 : 0.075, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 3, curveSegments: 24 }), caliperM));
    cal.position.z = -(front ? 0.045 : 0.0375) - s * 0.01; cal.rotation.z = PI * 0.5; g.add(cal);
    wheels.push(spin); brakes.push(d, cal, hat); (parts.wheels ||= []).push(lip, hub); for (const cch of spin.children) if (cch.material === rimMat) parts.wheels.push(cch);
    (front ? wheelGroups.front : wheelGroups.rear).push(g);
    return g;
  }
  for (const s of [1, -1]) { makeWheel(WF, s * D.WZF, RF, D.TWF, D.RIMF, D.DISCF ?? 0.18, true); makeWheel(WR, s * D.WZR, RR, D.TWR, D.RIMR, D.DISCR ?? 0.17, false); }
  parts.brakes = brakes;
  parts.rearWheels = []; for (const g of wheelGroups.rear) g.traverse(o => { if (o.isMesh && o.material !== rubber) parts.rearWheels.push(o); });

  // ---------------- internals ----------------
  const metal = (c = 0x9aa0a8, r = 0.35) => new THREE.MeshStandardMaterial({ color: c, metalness: 0.85, roughness: r });
  const E = cfg.engine;
  const EV = E.type === 'none';
  const eng = new THREE.Group(); eng.position.set(E.x, E.y, 0); if (E.tilt) eng.rotation.x = E.tilt; if (E.rotY) eng.rotation.y = E.rotY; car.add(eng);
  const banks = E.type === 'inline' ? 1 : 2; const cpb = EV ? 2 : E.cyl / banks;
  const L = EV ? 0.4 : (E.rotY ? 0.0 : 0) + 0.095 * cpb + 0.20; const blockM = metal(0x8f949c, 0.45), headM = metal(0xb4b9c0, 0.3), coverM = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(E.coverColor || '#15171c'), roughness: 0.25, clearcoat: 1, metalness: 0.4 });
  const bw = E.type === 'flat' ? 0.30 : E.type === 'inline' ? 0.20 : 0.36;
  if (!EV) {
  addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(L, 0.26, bw), blockM), eng);
  const pan = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(L - 0.06, 0.09, bw - 0.08), blockM), eng); pan.position.y = E.type === 'flat' ? -0.17 : -0.17;
  const bankAng = E.type === 'flat' ? PI / 2 : E.type === 'inline' ? 0 : (E.bank ?? 90) * PI / 360;
  const bankSides = banks === 1 ? [0] : [1, -1];
  const heads = [];
  for (const s of bankSides) {
    const bank = new THREE.Group(); bank.position.set(0, E.type === 'flat' ? 0 : 0.08, s * (E.type === 'flat' ? 0.10 : bw * 0.30)); bank.rotation.x = s * bankAng; eng.add(bank);
    const head = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(L, 0.14, E.type === 'flat' ? 0.22 : 0.20), headM), bank); head.position.y = E.type === 'flat' ? 0.16 : 0.13; heads.push(head);
    const cov = addPart('engine', new THREE.Mesh(new THREE.CapsuleGeometry(0.065, L - 0.16, 6, 14), coverM), bank); cov.rotation.z = PI / 2; cov.position.y = E.type === 'flat' ? 0.26 : 0.23;
    for (let i = 0; i < cpb; i++) { const cpk = addPart('engine', new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.06, 10), new THREE.MeshStandardMaterial({ color: 0x222226 })), bank); cpk.position.set(-L / 2 + 0.10 + i * 0.095, (E.type === 'flat' ? 0.26 : 0.23) + 0.07, 0); }
    if (E.prechamber) for (let i = 0; i < cpb; i++) { const pc = addPart('prechamber', new THREE.Mesh(new THREE.SphereGeometry(0.03, 14, 10), new THREE.MeshStandardMaterial({ color: 0xffb02e, metalness: 0.4, roughness: 0.3 })), bank); pc.position.set(-L / 2 + 0.10 + i * 0.095, 0.10, 0); }
  }
  if (E.type !== 'flat') { const plen = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(L - 0.12, 0.09, 0.20), coverM), eng); plen.position.y = E.type === 'inline' ? 0.22 : (E.layout === 'front' ? 0.24 : 0.33); if (E.type === 'inline') plen.position.z = 0.16; }
  else { const plen = addPart('engine', new THREE.Mesh(new THREE.BoxGeometry(L - 0.10, 0.10, 0.22), coverM), eng); plen.position.y = 0.20; }
  for (const [y, z, r] of [[0.0, 0, 0.08], [0.14, 0.10, 0.05], [0.14, -0.10, 0.05]]) { const p = addPart('engine', new THREE.Mesh(new THREE.CylinderGeometry(r, r, 0.03, 32), metal(0x6d7178, 0.3)), eng); p.rotation.z = PI / 2; p.position.set(L / 2 + 0.03, y, z); }
  // crankshaft with throws (visible when the block is ghosted)
  { const cr = addPart('crank', new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, L + 0.08, 16), metal(0xd8dbe0, 0.2)), eng); cr.rotation.z = PI / 2; cr.position.y = -0.05;
    const throws = E.flatPlane ? [0, PI, PI, 0] : [0, PI / 2, 3 * PI / 2, PI];
    for (let i = 0; i < cpb; i++) { const a = throws[i % throws.length]; const th = addPart('crank', new THREE.Mesh(new THREE.BoxGeometry(0.03, 0.10, 0.05), metal(0xd8dbe0, 0.2)), eng); th.position.set(-L / 2 + 0.10 + i * 0.095, -0.05 + Math.cos(a) * 0.04, Math.sin(a) * 0.04); th.rotation.x = -a; } }
  // turbos
  const turboM = metal(0xc7915a, 0.3);
  const nT = E.turbos || 0;
  for (let i = 0; i < nT; i++) {
    const s = nT === 1 ? 1 : (i % 2 ? -1 : 1);
    const tg = new THREE.Group(); eng.add(tg);
    if (E.hotV) tg.position.set(-L * 0.15 + (nT > 2 ? (i < 2 ? 0.12 : -0.12) : 0), E.layout === 'front' ? 0.20 : 0.40, s * 0.11);
    else if (E.type === 'flat') tg.position.set(-L / 2 - 0.05, 0.02, s * 0.40);
    else tg.position.set(-L / 2 + 0.08, -0.02, s * (bw / 2 + 0.17));
    addPart('turbo', new THREE.Mesh(new THREE.TorusGeometry(0.065, 0.038, 12, 24), turboM), tg);
    const core = addPart('turbo', new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.045, 0.11, 20), metal(0x9aa0a8, 0.3)), tg); core.rotation.x = PI / 2;
  }
  // GT4-RS-style intake ducts from the side windows to the airbox
  if (E.sideIntake) for (const s of [1, -1]) {
    const pts = [new THREE.Vector3(E.sideIntake.x, E.sideIntake.y, s * E.sideIntake.z), new THREE.Vector3(E.sideIntake.x - 0.15, E.sideIntake.y - 0.08, s * (E.sideIntake.z - 0.22)), new THREE.Vector3(E.x + 0.05, E.y + 0.34, s * 0.12)];
    addPart('intake', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.05, 12), new THREE.MeshStandardMaterial({ color: 0x23252b, roughness: 0.5, metalness: 0.3 })));
  }
  if (E.airbox) { const ab = addPart('intake', new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.12, 0.34), new THREE.MeshStandardMaterial({ color: 0x1c1d22, roughness: 0.5 })), eng); ab.position.set(0, 0.40, 0); }
  if (E.supercharger) { // roots-type blower sitting in the V, belt-driven from the front
    const scM = new THREE.MeshPhysicalMaterial({ color: new THREE.Color(E.scColor || '#c22a1f'), metalness: 0.5, roughness: 0.3, clearcoat: 1 });
    const sc = addPart('charger', new THREE.Mesh(new THREE.CapsuleGeometry(0.11, L - 0.30, 6, 18), scM), eng); sc.rotation.z = PI / 2; sc.scale.set(1, 1, 1.3); sc.position.set(-0.02, E.layout === 'front' ? 0.30 : 0.36, 0);
    const pu = addPart('charger', new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 0.04, 24), metal(0x8a8d93, 0.3)), eng); pu.rotation.z = PI / 2; pu.position.set(L / 2 + 0.03, E.layout === 'front' ? 0.30 : 0.36, 0);
    const ic = addPart('charger', new THREE.Mesh(new THREE.BoxGeometry(L - 0.25, 0.05, 0.26), metal(0x6a6e75, 0.4)), eng); ic.position.set(-0.02, E.layout === 'front' ? 0.42 : 0.48, 0);
  }
  }
  // radiators
  const radM = () => new THREE.MeshStandardMaterial({ color: 0x3a4250, metalness: 0.7, roughness: 0.4 });
  for (const [p, sz] of cfg.radiators || [[[XF - 0.30, 0.38, 0], [0.04, 0.30, 0.9]]]) { const m = addPart('cooling', new THREE.Mesh(new THREE.BoxGeometry(...sz), radM())); m.position.set(...p); }

  // gearbox / transaxle
  const T = cfg.trans || { x: E.x, len: 0.2, none: true }; const trM = metal(0x9ba1a9, 0.4);
  const engBack = E.x - L / 2, engFront = E.x + L / 2;
  if (!T.none) {
  const gb = addPart('trans', new THREE.Mesh(new THREE.BoxGeometry(T.len ?? 0.45, 0.26, 0.30), trM)); gb.position.set(T.x, T.y ?? 0.34, 0);
  const bell = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.15, 0.18, 0.12, 28), trM)); bell.rotation.z = PI / 2;
  if (E.layout === 'mid' || !T.transaxle) bell.position.set(engBack - 0.06, E.y - 0.02, 0); else bell.position.set(engBack - 0.06, E.y - 0.02, 0);
  if (T.transaxle) { // torque tube from the engine to the rear gearbox
    const tt = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, engBack - (T.x + (T.len ?? 0.45) / 2), 20), trM)); tt.rotation.z = PI / 2; tt.position.set((engBack + T.x + (T.len ?? 0.45) / 2) / 2, (E.y + (T.y ?? 0.34)) / 2 - 0.05, 0);
  }
  }
  if (cfg.shifter) { const sh = addPart('trans', new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.30, 10), metal(0x333338))); sh.position.set(cfg.shifter.x, cfg.shifter.y, 0); const kn = addPart('trans', new THREE.Mesh(new THREE.SphereGeometry(0.03, 16, 12), new THREE.MeshStandardMaterial({ color: 0x111111 }))); kn.position.set(cfg.shifter.x, cfg.shifter.y + 0.16, 0); }
  // hybrid: e-motor between engine & gearbox, battery, front e-motors
  const H = E.hybrid;
  if (H) {
    const hm = new THREE.MeshStandardMaterial({ color: 0x2a9bff, metalness: 0.6, roughness: 0.3 });
    if (H.rear) { const em = addPart('hybrid', new THREE.Mesh(new THREE.CylinderGeometry(0.16, 0.16, 0.10, 32), hm)); em.rotation.z = PI / 2; em.position.set(engBack - 0.14, E.y - 0.02, 0); }
    if (H.battery) { const bt = addPart(EV ? 'battery' : 'hybrid', new THREE.Mesh(new THREE.BoxGeometry(...H.battery.size), new THREE.MeshStandardMaterial({ color: 0x1d5fc4, metalness: 0.4, roughness: 0.4 }))); bt.position.set(...H.battery.pos); }
    const MP = EV ? 'motor' : 'hybrid', BP = EV ? 'battery' : 'hybrid';
    const emSingle = (x, rr, s = 1) => { const fm = addPart(MP, new THREE.Mesh(new THREE.CylinderGeometry(0.13, 0.13, 0.24, 28), hm)); fm.rotation.x = PI / 2; fm.position.set(x, rr, 0); };
    if (H.frontSingle) emSingle(WF, RF); if (H.rearSingle) emSingle(WR + 0.05, RR);
    for (let i = 0; i < (H.rearAxle || 0); i++) { const s = i ? -1 : 1; const rm = addPart('hybrid', new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 28), hm)); rm.rotation.x = PI / 2; rm.position.set(WR, RR, s * 0.16); }
    for (let i = 0; i < (H.front || 0); i++) { const s = i ? -1 : 1; const fm = addPart('hybrid', new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.11, 0.14, 28), hm)); fm.rotation.x = PI / 2; fm.position.set(WF, RF, s * 0.16); }
    if (!EV) addPart('hybrid', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(...(H.battery?.pos || [0, 0.3, 0])), new THREE.Vector3(engBack - 0.14, E.y - 0.12, 0.1)]), 12, 0.015, 8), new THREE.MeshStandardMaterial({ color: 0xff7a00 })));
  }
  // driveline
  const dsM = metal(0xb0b5bc, 0.25);
  const rearDiffX = WR;
  const rd = addPart('drive', new THREE.Mesh(new THREE.SphereGeometry(0.12, 28, 20), metal(0x7d828a, 0.4))); rd.position.set(rearDiffX, RR, 0);
  for (const s of [1, -1]) { const hr = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.028, 0.028, D.WZR - 0.15, 14), dsM)); hr.rotation.x = PI / 2; hr.position.set(WR, RR, s * (D.WZR / 2)); }
  if (E.layout === 'front' && !T.transaxle && !T.none && !(H && H.rearAxle)) { // prop shaft gearbox -> rear diff
    const x0 = T.x - (T.len ?? 0.45) / 2, x1 = rearDiffX + 0.12; const ds = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, x0 - x1, 20), dsM)); ds.rotation.z = PI / 2; ds.position.set((x0 + x1) / 2, (T.y ?? 0.34 + RR) / 2 - 0.02, 0);
  }
  if (cfg.drive === 'AWD') {
    const fd = addPart('drive', new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.18, 0.24), metal(0x7d828a, 0.4))); fd.position.set(WF, RF, 0);
    for (const s of [1, -1]) { const hf = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.026, 0.026, D.WZF - 0.15, 14), dsM)); hf.rotation.x = PI / 2; hf.position.set(WF, RF, s * (D.WZF / 2)); }
    if (!(H && (H.front || H.frontSingle)) && !T.none && !(E.layout === 'front' && !E.rotY)) { const xa = E.layout === 'mid' ? T.x : T.x, xb = WF; const ds2 = addPart('drive', new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, Math.abs(xb - xa), 18), dsM)); ds2.rotation.z = PI / 2; ds2.position.set((xa + xb) / 2, 0.24, 0.12); }
  }
  // suspension springs
  const springM = new THREE.MeshStandardMaterial({ color: new THREE.Color(COL.spring || '#d0141b'), metalness: 0.4, roughness: 0.35 });
  for (const [cx, s] of [[WF, 1], [WF, -1], [WR, 1], [WR, -1]]) {
    const helix = []; for (let i = 0; i <= 120; i++) { const a = i / 120 * PI * 2 * 6; helix.push(new THREE.Vector3(Math.cos(a) * 0.05, i / 120 * 0.26, Math.sin(a) * 0.05)); }
    const sp = addPart('chassis', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(helix), 360, 0.010, 8), springM)); sp.position.set(cx + (cx > 0 ? -0.08 : 0.08), 0.32, s * (D.WZF - 0.25));
    const arm = addPart('chassis', new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.50), metal(0x55595f, 0.5))); arm.position.set(cx, 0.21, s * (D.WZF - 0.32));
  }
  // exhaust
  const X = cfg.exhaust || { tips: [], none: true }; const exM = metal(0xa9aeb5, 0.3);
  const mufX = XR + 0.30, mufY = X.mufY ?? 0.30;
  if (!X.none) for (const s of [1, -1]) {
    const start = E.layout !== 'front' ? new THREE.Vector3(E.x, E.y - 0.05, s * (bw / 2 + 0.06)) : new THREE.Vector3(E.x, E.y - 0.12, s * (bw / 2 + 0.06));
    const pts = E.layout !== 'front' ? [start, new THREE.Vector3((E.x + mufX) / 2, mufY + 0.05, s * 0.30), new THREE.Vector3(mufX, mufY, s * 0.30)]
      : [start, new THREE.Vector3(E.x - 0.4, 0.20, s * 0.22), new THREE.Vector3(0, 0.20, s * 0.20), new THREE.Vector3(WR + 0.4, 0.24, s * 0.26), new THREE.Vector3(mufX, mufY, s * 0.30)];
    addPart('exhaust', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 40, 0.03, 10), exM));
  }
  if (!X.none) { const muf = addPart('exhaust', new THREE.Mesh(new THREE.CapsuleGeometry(0.09, 0.6, 6, 14), exM)); muf.rotation.x = PI / 2; muf.position.set(mufX, mufY, 0); }
  for (const [ty, tz, tr] of X.tips) {
    const r = tr ?? 0.045;
    const tip = addPart('exhaust', new THREE.Mesh(new THREE.CylinderGeometry(r, r * 0.95, 0.22, 28, 1, true), chrome.clone())); tip.rotation.z = PI / 2; const hx = hitOn([XR - 2, ty, Math.abs(tz) < 0.01 ? 0.013 : tz], [1, 0, 0]); const ex = hx ? hx.x : XR; tip.position.set(ex + 0.05, ty, tz);
    const hole = new THREE.Mesh(new THREE.CircleGeometry(r * 0.94, 24), new THREE.MeshBasicMaterial({ color: 0x030303 })); hole.rotation.y = -PI / 2; hole.position.set(ex - 0.05, ty, tz); car.add(hole);
    const link = addPart('exhaust', new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([new THREE.Vector3(mufX, mufY, Math.sign(tz) * 0.2), new THREE.Vector3(ex + 0.12, ty, tz)]), 10, r * 0.7, 10), exM));
  }
  // cabin interior
  const seatX = cfg.seatX ?? (CB.side.x0 + CB.side.x1) / 2 - 0.1;
  const fl = (B.sill ?? 0.14) + 0.12;
  for (const s of [1, -1]) {
    const seat = new THREE.Mesh(new THREE.BoxGeometry(0.46, 0.10, 0.42), interior); seat.position.set(seatX, fl + 0.06, s * 0.33); car.add(seat); clipSolid.push(seat);
    const back = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.56, 0.40), interior); back.position.set(seatX - 0.26, fl + 0.32, s * 0.33); back.rotation.z = -0.25; car.add(back); clipSolid.push(back);
  }
  const dashX = CB.ws.x0 + 0.06;
  const dash = new THREE.Mesh(new THREE.BoxGeometry(0.28, 0.12, 1.15), interior); dash.position.set(dashX, topAt(dashX) - 0.10, 0); car.add(dash); clipSolid.push(dash);
  const sw = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.02, 12, 40), new THREE.MeshStandardMaterial({ color: 0x111111 })); sw.position.set(dashX - 0.22, topAt(dashX) - 0.12, 0.33); sw.rotation.set(0, PI / 2, 0); sw.rotateX(0.45); car.add(sw); clipSolid.push(sw);

  // ---------------- x-ray shell ----------------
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
  const steerRear = a => { for (const g of wheelGroups.rear) g.rotation.y = a; };
  return { car, parts, wheels, clipSolid, clipXray, xrayMat, setWing, steerRear, engineBlockMeshes: parts.engine, topAt };
}
