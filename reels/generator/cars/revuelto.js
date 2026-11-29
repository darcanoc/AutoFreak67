import { makeCar } from './_base.js';
const Y = [{ p: [[0.02, 0.6], [0.30, 0.12], [0.98, 0.10], [0.92, 0.50], [0.30, 0.90]], r: 0.03, fill: '#05060a' }, { line: [[0.20, 0.30], [0.42, 0.50], [0.85, 0.30]], lw: 0.03, glow: '#e8f4ff' }, { line: [[0.42, 0.50], [0.40, 0.78]], lw: 0.03, glow: '#e8f4ff' }];
export default makeCar({ id: 'revuelto', name: 'LAMBORGHINI REVUELTO', hookT: '1.015 PS<br><span style="color:var(--y)">Hybrid-V12</span>', accent: '#5b8cff',
  L: 4.947, W: 2.033, H: 1.160, WB: 2.779, fo: 1.10, tf: [265, 35, 20], tr: [345, 30, 21], layout: 'mid',
  cowlY: 0.80, hoodY: 0.66, noseY: 0.36, tailTopY: 0.96, wsLen: 0.62, body: { fenderF: 0.05, fenderR: 0.06, nTop: 5.5, nBot: 6, tumble: 0.12, noseW: 0.72, rf: 0.07, rr: 0.05, crease: { y: 0.38, amt: 0.016 } },
  colors: { paint: '#1d3fbf', metal: 0.5, caliper: '#e1b000', rim: 'black', spring: '#e1b000', ceramic: true }, twinSpokes: true, spokes: 5,
  head: 'angular', headW: 0.46, grille: 'wide', grilleW: 1.0, grilleH: 0.12, tail: 'hexagon', tailW: 0.34, tailH: 0.12,
  extraDecals: [{ side: 'front', y: 0.56, z: 0.70, pair: true, w: 0.44, h: 0.15, glowColor: '#eaf4ff', art: Y }],
  tips: [[0.62, 0.10, 0.06], [0.62, -0.10, 0.06]], mufY: 0.50, roofColor: 'black',
  engine: { type: 'V', bank: 60, cyl: 12, hybrid: { rear: true, front: 2, battery: { pos: [0.1, 0.26, 0], size: [0.9, 0.18, 0.26] } } },
  trans: { len: 0.36 }, drive: 'AWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '6.5 V12', l: ['<b>825 PS</b> allein vom Verbrenner', '<b>Saugmotor</b>, 12 Zylinder'] },
    { part: 'hybrid', n: '02 · HYBRID', h: '3 E-Motoren', l: ['<b>2 vorne</b>, je 150 kW', '<b>1 hinten</b> beim V12'] },
    { part: 'trans', n: '03 · GETRIEBE', h: 'e-DCT', l: ['<b>Doppelkupplung</b>', 'hinter dem Motor'] },
    { part: 'drive', extra: 'hybrid', n: '04 · ANTRIEB', h: 'Allrad', l: ['Vorne elektrisch', 'hinten V12 + E-Motor'] },
  ],
  stats: [{ to: 1015, unit: 'PS', lab: 'Systemleistung' }, { to: 6.5, dec: 1, unit: 'L', lab: 'Hubraum V12' }, { to: 350, unit: 'km/h', lab: 'Spitze' }, { to: 2.5, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":12,"idle":1000,"max":9000,"lump":0.05,"bright":1.5,"hybrid":1}, "seed":103, "key":3, "prog":1, "bpm":128' });
