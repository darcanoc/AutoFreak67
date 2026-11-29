// Ford Mustang GT-R (tuning build on a 2018 Mustang GT) with the real 3D model:
// "Ford Mustang GT-R" by blakebella (Sketchfab), CC BY-SA 4.0
import { makeCar } from './_base.js';
const cfg = makeCar({ id: 'mustang_glb', name: 'FORD MUSTANG GT · TUNING-UMBAU', hookT: 'Mustang<br><span style="color:var(--y)">GT-R</span>', accent: '#ff3b3b',
  L: 4.95, W: 2.15, H: 1.24, WB: 2.72, fo: 1.05, tf: [275, 35, 20], tr: [315, 30, 20], layout: 'front',
  colors: { paint: '#888888', caliper: '#d0141b', rim: 'black', spring: '#d0141b' },
  head: 'slim', grille: 'hex', tail: 'twin', tips: [[0.3, 0.1, 0.05]],
  engine: { type: 'V', bank: 90, cyl: 8, y: 0.50 }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.0 V8', l: ['Serie: <b>450 PS</b> · <b>529 Nm</b>', '<b>Saugmotor</b>, 8 Zylinder'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '10-Gang', l: ['Optionale <b>10-Gang-Automatik</b>', 'Serie: 6-Gang Handschaltung'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
    { part: 'none', solid: true, n: '04 · UMBAU', h: 'Breitbau', l: ['Ausgestellte <b>Kotflügel</b>', 'Splitter, Seitenschweller, Diffusor'], anchor: [1.75, 0.80, 1.02], cam: { dir: [0.65, 0.30, 0.70], dist: 7.5, target: [0.6, 0.35, 0] } },
    { part: 'none', solid: true, n: '05 · AERO', h: 'Heckflügel', l: ['Großer <b>Rennflügel</b>', 'drückt das Heck auf die Straße'], anchor: [-2.25, 1.22, 0.6], cam: { dir: [-0.80, 0.45, 0.40], dist: 7.0, target: [-1.2, 0.55, 0] } },
  ],
  stats: [{ to: 450, unit: 'PS', lab: 'Basis-GT (Serie)' }, { to: 529, unit: 'Nm', lab: 'Drehmoment (Serie)' }, { to: 250, unit: 'km/h', lab: 'Spitze (Serie)' }, { to: 4.3, dec: 1, unit: 's', lab: '0–100 (Serie, Automatik)' }],
  music: '"sound":{"cyl":8,"idle":750,"max":7000,"lump":0.45,"bright":1.0}, "seed":7, "key":0, "prog":0, "bpm":120' });
cfg.glb = { url: '../models/mustang_gtr/model.glb', length: 4.954, rotY: -Math.PI / 2, wheelAuto: true, wheelRe: /tire/i, caliperRe: /rotor/i, engineRe: null,
  hideRe: /badge|plat/i, interiorRe: /Interior|SeatBelt|Engine/i, xrayMinTris: 2000 };
cfg.hook.s = 'Umbau auf Basis Mustang GT 2018';
cfg.credit = '3D-Modell: „Ford Mustang GT-R“ von blakebella (Sketchfab), CC BY-SA 4.0';
export default cfg;
