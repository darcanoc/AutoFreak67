// Dodge Challenger SRT Hellcat with the real 3D model:
// "Dodge Challenger SRT Hellcat" by VTX (Sketchfab), CC BY-NC-SA 4.0  (NON-COMMERCIAL ONLY!)
import base from './hellcat.js';
const cfg = structuredClone(base);
cfg.id = 'hellcat_glb'; cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Warum heult der Kompressor so laut?';
cfg.glb = { url: '../models/hellcat/model.glb', length: 5.027, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|seat|engine/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „Dodge Challenger SRT Hellcat“ von VTX (Sketchfab), CC BY-NC-SA 4.0 – nur nicht-kommerziell';
export default cfg;
