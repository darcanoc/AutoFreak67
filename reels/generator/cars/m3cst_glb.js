// BMW M3 CS Touring (2025) with the real 3D model:
// "BMW M3cs Touring" by RPMRender (Sketchfab), Sketchfab Standard license
import base from './m3cs.js';
const cfg = structuredClone(base);
cfg.id = 'm3cst_glb'; cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Kombi gegen Supersportwagen – wer gewinnt?';
cfg.hook = { k: 'BMW M3 CS TOURING · 2025', t: '550 PS<br><span style="color:var(--y)">Kombi</span>' };
cfg.chapters = [
  { part: 'engine', n: '01 · MOTOR', h: '3.0 R6', l: ['<b>550 PS</b> · <b>650 Nm</b>', 'Reihensechszylinder S58'] },
  { part: 'turbo', n: '02 · TURBOS', h: 'Biturbo', l: ['<b>Zwei Lader</b>', 'je einer für 3 Zylinder'], cam: { dist: 5.0 } },
  { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>M Steptronic</b>'] },
  { part: 'drive', n: '04 · ANTRIEB', h: 'M xDrive', l: ['<b>Allrad</b> im Kombi'] },
];
cfg.stats = [{ to: 550, unit: 'PS', lab: 'Leistung' }, { to: 650, unit: 'Nm', lab: 'Drehmoment' }, { to: 300, unit: 'km/h', lab: 'Spitze' }, { to: 3.5, dec: 1, unit: 's', lab: '0–100 km/h' }];
cfg.glb = { url: '../models/m3cst/model.glb', length: 4.801, rotY: -Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|seat|engine/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „BMW M3cs Touring“ von RPMRender (Sketchfab)';
export default cfg;
