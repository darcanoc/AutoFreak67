// Porsche 911 Carrera GTS (991.2, 2018) with the real 3D model:
// "2018 Porsche 911 Carrera GTS" by Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0  (NON-COMMERCIAL ONLY!)
import { makeCar } from './_base.js';
const cfg = makeCar({ id: 'gts991_glb', name: 'PORSCHE 911 CARRERA GTS · 2018', hookT: 'Heckmotor<br><span style="color:var(--y)">Biturbo</span>', accent: '#ff4d4d',
  L: 4.528, W: 1.852, H: 1.284, WB: 2.450, fo: 0.98, tf: [245, 35, 20], tr: [305, 30, 20], layout: 'rear',
  cowlX: 0.60, cowlY: 0.86, hoodY: 0.72, noseY: 0.46, tailTopY: 0.97, wsLen: 0.62, roofLen: 0.55, backLen: 1.20,
  colors: { paint: '#eeeeee', caliper: '#d0141b', rim: 'black', spring: '#d0141b' }, head: 'round', grille: 'wide', tail: 'bar', tips: [[0.3, 0.1, 0.05]],
  engine: { type: 'flat', cyl: 6, turbos: 2 }, trans: { len: 0.45 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '3.0 Boxer', l: ['<b>450 PS</b> · <b>550 Nm</b>', 'Sechszylinder, <b>Biturbo</b>'] },
    { part: 'turbo', n: '02 · TURBOS', h: '2 Lader', l: ['Je ein Turbo pro <b>Zylinderbank</b>'], cam: { dist: 5.0 } },
    { part: 'engine', n: '03 · LAYOUT', h: 'Heckmotor', l: ['Motor sitzt <b>hinter</b> der Hinterachse', 'Typisch 911 seit 1963'], cam: { dir: [-0.05, 0.55, 0.83], dist: 7.5 } },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kraft an die <b>Hinterräder</b>'] },
  ],
  stats: [{ to: 450, unit: 'PS', lab: 'Leistung' }, { to: 550, unit: 'Nm', lab: 'Drehmoment' }, { to: 312, unit: 'km/h', lab: 'Spitze' }, { to: 1525, unit: 'kg', lab: 'Gewicht' }],
  music: '"sound":{"cyl":6,"idle":900,"max":7500,"lump":0.10,"bright":1.3,"turbo":1}, "seed":131, "key":2, "prog":1, "bpm":122' });
cfg.env = 'forest'; cfg.pace = 1.35;
cfg.glb = { url: '../models/gts911/model.glb', length: 4.528, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /tyre/i, caliperRe: /calipers/i, engineRe: null,
  hideRe: null, interiorRe: /phong|under/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „2018 Porsche 911 Carrera GTS“ von Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0 – nur nicht-kommerziell';
export default cfg;
