import { makeCar } from './_base.js';
const T = [{ p: [[0.0, 0.25], [1.0, 0.1], [0.95, 0.85], [0.05, 0.9]], r: 0.1, fill: '#05060a' }, { line: [[0.10, 0.50], [0.90, 0.42]], lw: 0.03, glow: '#e8f4ff' }, { line: [[0.50, 0.20], [0.50, 0.75]], lw: 0.03, glow: '#e8f4ff' }];
export default makeCar({ id: 'polestar1', name: 'POLESTAR 1', hookT: '1.000 Nm<br><span style="color:var(--y)">Hybrid</span>', accent: '#e8c27a',
  L: 4.585, W: 1.958, H: 1.352, WB: 2.742, fo: 0.92, tf: [275, 30, 21], tr: [275, 30, 21], layout: 'front',
  hoodLen: 1.10, cowlY: 0.96, hoodY: 0.86, noseY: 0.56, tailTopY: 1.02, roofLen: 0.85, backLen: 0.80, roofColor: 'black',
  body: { fenderF: 0.04, fenderR: 0.05, nTop: 4.2, noseW: 0.84 },
  colors: { paint: '#d1d5da', metal: 0.45, caliper: '#e8b04a', rim: 'dark', spring: '#e8b04a' },
  head: 'bar', headW: 0.40, headH: 0.14, grille: 'wide', grilleW: 0.80, grilleH: 0.24, tail: 'slim', tailW: 0.46, tailH: 0.12,
  extraDecals: [{ side: 'front', y: 0.62, z: 0.66, pair: true, w: 0.40, h: 0.14, glowColor: '#eaf4ff', art: T }],
  tips: [[0.26, 0.45, 0.03], [0.26, -0.45, 0.03]],
  engine: { type: 'inline', cyl: 4, turbos: 1, supercharger: true, scColor: '#2a2d33', y: 0.40, hybrid: { rearAxle: 2, battery: { pos: [-0.30, 0.30, 0], size: [1.0, 0.18, 0.30] } } }, drive: 'AWD',
  chapters: [
    { part: 'engine', extra: 'charger', n: '01 · MOTOR', h: '2.0 R4', l: ['Turbo <b>und</b> Kompressor', '<b>309 PS</b> vom Verbrenner'] },
    { part: 'hybrid', n: '02 · HYBRID', h: '2 E-Motoren', l: ['An der <b>Hinterachse</b>, je 85 kW', '<b>124 km</b> rein elektrisch (WLTP)'] },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>'] },
    { part: 'drive', extra: 'hybrid', n: '04 · ANTRIEB', h: 'Allrad', l: ['Vorne Verbrenner', 'hinten <b>elektrisch</b>'] },
  ],
  stats: [{ to: 609, unit: 'PS', lab: 'Systemleistung' }, { to: 1000, unit: 'Nm', lab: 'Drehmoment' }, { to: 124, unit: 'km', lab: 'elektrisch (WLTP)' }, { to: 4.2, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":4,"idle":800,"max":6500,"lump":0.20,"bright":1.0,"turbo":1,"hybrid":1}, "seed":120, "key":-2, "prog":1, "bpm":122' });
