// Mercedes-AMG SL 63 (R232) with the real 3D model:
// "Mercedes - AMG SL 63" by 3D Cars Studio (Sketchfab), CC BY-NC 4.0  (NON-COMMERCIAL ONLY!)
import base from './sl63.js';
const cfg = structuredClone(base);
cfg.id = 'sl63_glb'; cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Wie öffnet sich das Dach in 15 Sekunden?';
cfg.hook = { k: 'MERCEDES-AMG SL 63 4MATIC+ · 2022', t: 'Offen<br><span style="color:var(--y)">585 PS</span>' };
cfg.glb = { url: '../models/sl63/model.glb', length: 4.705, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|seat|engine/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „Mercedes - AMG SL 63“ von 3D Cars Studio (Sketchfab), CC BY-NC 4.0 – nur nicht-kommerziell';
export default cfg;
