// BMW M2 (G87) with ZACOE widebody kit, real 3D model:
// "2026 ZACOE BMW G87 M2 Widebody Carbon Fiber Kit" by Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0 (NON-COMMERCIAL ONLY!)
import { makeCar } from './_base.js';
const cfg = makeCar({ id: 'm2_glb', name: 'BMW M2 G87 · ZACOE WIDEBODY', hookT: '480 PS<br><span style="color:var(--y)">Breitbau</span>', accent: '#3fa9ff',
  L: 4.580, W: 1.887, H: 1.403, WB: 2.747, fo: 0.85, tf: [275, 35, 19], tr: [285, 30, 20], layout: 'front',
  colors: { paint: '#202226', caliper: '#1f5fff', rim: 'black', spring: '#3fa9ff' }, head: 'angular', grille: 'kidney', tail: 'L',
  engine: { type: 'inline', cyl: 6, turbos: 2, y: 0.44 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '3.0 R6', l: ['<b>480 PS</b> · bis <b>600 Nm</b>', 'Gleicher Motor wie im <b>M3/M4</b>'] },
    { part: 'turbo', n: '02 · TURBOS', h: 'Biturbo', l: ['<b>Zwei Lader</b>', 'je einer für 3 Zylinder'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '6-Gang', l: ['<b>Handschaltung</b>', 'oder 8-Gang Automatik'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['<b>Nur hinten</b> – Drift-Maschine', 'Breitbau-Kit aus <b>Carbon</b>'] },
  ],
  stats: [{ to: 480, unit: 'PS', lab: 'Leistung' }, { to: 600, unit: 'Nm', lab: 'Drehmoment' }, { to: 285, unit: 'km/h', lab: 'Spitze (M Driver)' }, { to: 4.0, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":850,"max":7200,"lump":0.06,"bright":1.25,"turbo":1}, "seed":152, "key":-2, "prog":2, "bpm":126' });
cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Wie driftet er mit 480 PS? 🔥';
cfg.glb = { url: '../models/m2/model.glb', length: 4.70, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|seat|engine|phong/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „2026 ZACOE BMW G87 M2 Widebody Carbon Fiber Kit“ von Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0 – nur nicht-kommerziell';
export default cfg;
