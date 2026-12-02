// Lamborghini Urus SE (2025) with the real 3D model:
// "2025 Lamborghini Urus SE" by Ddiaz Design (Sketchfab), CC BY 4.0
import { makeCar } from './_base.js';
const cfg = makeCar({ id: 'urus_glb', name: 'LAMBORGHINI URUS SE · 2025', hookT: '800 PS<br><span style="color:var(--y)">SUV-Hybrid</span>', accent: '#ff9a1f',
  L: 5.123, W: 2.022, H: 1.638, WB: 3.003, fo: 1.05, tf: [285, 40, 22], tr: [325, 35, 22], layout: 'front',
  colors: { paint: '#ff8a00', caliper: '#111111', rim: 'black', spring: '#ff9a1f' }, head: 'angular', grille: 'wide', tail: 'slim',
  engine: { type: 'V', bank: 90, cyl: 8, turbos: 2, hotV: true, y: 0.62, hybrid: { rear: false, battery: { pos: [-1.55, 0.50, 0], size: [0.55, 0.18, 0.95] } } }, drive: 'AWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '4.0 V8', l: ['<b>620 PS</b> Biturbo', 'Turbos sitzen <b>im V</b>'] },
    { part: 'hybrid', n: '02 · HYBRID', h: 'E-Motor', l: ['<b>192 PS</b> im Getriebe', 'Zusammen: <b>800 PS</b> · <b>950 Nm</b>'], cam: { dist: 5.5 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>', '<b>~60 km</b> rein elektrisch'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Allrad', l: ['<b>Hinterachslenkung</b>', 'und Torque Vectoring'] },
  ],
  stats: [{ to: 800, unit: 'PS', lab: 'Systemleistung' }, { to: 950, unit: 'Nm', lab: 'Drehmoment' }, { to: 312, unit: 'km/h', lab: 'Spitze' }, { to: 3.4, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":800,"max":6800,"lump":0.40,"bright":1.1,"turbo":1,"hybrid":1}, "seed":151, "key":2, "prog":1, "bpm":122' });
cfg.env = 'forest'; cfg.pace = 1.05;
cfg.teaser = 'Wie fährt ein 2,5-Tonnen-SUV 312 km/h?';
cfg.glb = { url: '../models/urus/model.glb', length: 5.123, rotY: Math.PI / 2, wheelAuto: true, wheelRe: /wheel|tire|tyre|rim/i, caliperRe: /calip/i, engineRe: null,
  hideRe: null, interiorRe: /interior|seat|engine|phong/i, xrayMinTris: 300 };
cfg.credit = '3D-Modell: „2025 Lamborghini Urus SE“ von Ddiaz Design (Sketchfab), CC BY 4.0';
export default cfg;
