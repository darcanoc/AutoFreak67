// Lamborghini Revuelto with the real 3D model:
// "Free Lamborghini Revuelto" by ALIEEEN (Sketchfab), CC BY 4.0
import base from './revuelto.js';
const cfg = structuredClone(base);
cfg.id = 'revuelto_glb';
cfg.glb = { url: '../models/revuelto5/scene.gltf', length: 4.947, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /Tire/i, caliperRe: /Caliper|Brake_rotor/i, engineRe: null,
  hideRe: /Logo/i, interiorRe: /Interior|Steering|Cluster|Start_button|Engine|Seat/i, xrayMinTris: 400 };
cfg.engine = { ...cfg.engine, y: 0.42 };
cfg.credit = '3D-Modell: „Free Lamborghini Revuelto“ von ALIEEEN (Sketchfab), CC BY 4.0';
export default cfg;
