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
