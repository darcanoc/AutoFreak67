// Ferrari Roma with the real 3D model:
// "2020 Ferrari Roma" by Ddiaz Design (Sketchfab), CC BY 4.0
import base from './roma.js';
const cfg = structuredClone({ ...base, chapters: base.chapters, stats: base.stats });
cfg.id = 'roma_glb';
cfg.glb = {
  url: '../models/roma/roma.glb', length: 4.656, rotY: Math.PI / 2,
  wheelRe: /Wheel|Calliper/i, caliperRe: /Calliper/i, engineRe: null, interiorEngineRe: /Engine/i,
  hideRe: /Badge|ManufacturerPlate/i, interiorRe: /Interior|SeatBelt|Engine/i,
};
cfg.engine = { ...cfg.engine, x: 1.30, y: 0.55 };
cfg.trans = { ...cfg.trans, x: 0.45 };
cfg.credit = '3D-Modell: „2020 Ferrari Roma“ von Ddiaz Design (Sketchfab), CC BY 4.0';
export default cfg;
