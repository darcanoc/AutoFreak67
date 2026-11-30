// Chevrolet Camaro ZL1 1LE NASCAR Cup car (2020) with the real 3D model:
// "2020 NASCAR Chevrolet Camaro Zl1 1LE" by Ddiaz Design (Sketchfab), CC BY 4.0
import base from './zl1.js';
const cfg = structuredClone(base);
cfg.id = 'camaro_glb'; cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Wie klingt er bei 9.000 U/min? 🔊';
cfg.hook = { k: 'CHEVROLET CAMARO ZL1 · NASCAR 2020', t: '750 PS<br><span style="color:var(--y)">Ohne Turbo</span>' };
cfg.engine = { ...cfg.engine, supercharger: false, scColor: undefined };
cfg.drive = 'RWD';
cfg.chapters = [
  { part: 'engine', n: '01 · MOTOR', h: '5.86 V8', l: ['<b>358 ci</b> · bis ca. <b>750 PS</b>', 'Saugmotor, kein Turbo'] },
  { part: 'engine', n: '02 · DREHZAHL', h: '9.000 U/min', l: ['Stoßstangen-Ventiltrieb', 'dreht trotzdem bis <b>~9.000</b>'], cam: { dist: 5.0 } },
  { part: 'trans', n: '03 · GETRIEBE', h: '4-Gang', l: ['<b>Handschaltung</b> mit H-Muster'] },
  { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['<b>Starre Hinterachse</b>', 'wie vor 50 Jahren'] },
];
cfg.stats = [{ to: 750, pre: '~', unit: 'PS', lab: 'Leistung' }, { to: 5.86, dec: 2, unit: 'L', lab: 'Hubraum' }, { to: 320, pre: '~', unit: 'km/h', lab: 'Spitze' }, { to: 1542, unit: 'kg', lab: 'Mindestgewicht' }];
cfg.music = '"sound":{"cyl":8,"idle":1100,"max":9000,"lump":0.40,"bright":1.35}, "seed":141, "key":0, "prog":1, "bpm":124';
cfg.glb = { url: '../models/camaro/model.glb', length: 5.10, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|cage|seat|engine/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „2020 NASCAR Chevrolet Camaro Zl1 1LE“ von Ddiaz Design (Sketchfab), CC BY 4.0';
export default cfg;
