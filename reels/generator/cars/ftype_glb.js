// Jaguar F-Type R Coupé (2015) with the real 3D model:
// "2015 Jaguar F-Type R Coupe" by Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0  (NON-COMMERCIAL ONLY!)
import base from './ftype.js';
const cfg = structuredClone(base);
cfg.id = 'ftype_glb'; cfg.env = 'forest'; cfg.pace = 1.35;
cfg.hook = { k: 'JAGUAR F-TYPE R COUPÉ · 2015', t: 'Kompressor<br><span style="color:var(--y)">V8</span>' };
cfg.drive = 'RWD';
cfg.chapters = [
  { part: 'engine', n: '01 · MOTOR', h: '5.0 V8', l: ['<b>550 PS</b> · <b>680 Nm</b>'] },
  { part: 'charger', n: '02 · KOMPRESSOR', h: 'Im V', l: ['Der Lader sitzt <b>oben im V</b>', 'Mechanisch angetrieben = sofort Druck'], cam: { dist: 5.0 } },
  { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>'] },
  { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>', 'Allrad gab es optional'] },
];
cfg.stats = [{ to: 550, unit: 'PS', lab: 'Leistung' }, { to: 680, unit: 'Nm', lab: 'Drehmoment' }, { to: 300, unit: 'km/h', lab: 'Spitze (abgeregelt)' }, { to: 4.2, dec: 1, pre: '~', unit: 's', lab: '0–100 km/h' }];
cfg.glb = { url: '../models/ftype/model.glb', length: 4.470, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /Rim|wheel/i, caliperRe: /calipers/i, engineRe: null,
  hideRe: /Badge/i, interiorRe: /Interior|Engine|Chassis/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „2015 Jaguar F-Type R Coupe“ von Ddiaz Design (Sketchfab), CC BY-NC-SA 4.0 – nur nicht-kommerziell';
export default cfg;
