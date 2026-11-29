import { makeCar } from './_base.js';
export default makeCar({ id: 'ftype', name: 'JAGUAR F-TYPE R', hookT: 'Kompressor<br><span style="color:var(--y)">V8</span>', accent: '#ff4d4d',
  L: 4.470, W: 1.923, H: 1.311, WB: 2.622, fo: 0.90, tf: [265, 35, 20], tr: [305, 30, 20], layout: 'front',
  hoodLen: 1.10, cowlY: 0.93, hoodY: 0.80, noseY: 0.52, tailTopY: 0.98, backLen: 0.80, body: { fenderF: 0.04, fenderR: 0.08, nTop: 3.6, noseW: 0.80 },
  colors: { paint: '#9e1219', metal: 0.55, caliper: '#e1b000', rim: 'dark', spring: '#e1b000' },
  head: 'hook', headW: 0.42, headH: 0.15, grille: 'trapez', grilleW: 0.78, grilleH: 0.28, tail: 'slim', tailW: 0.44, tailH: 0.08, tailZ: 0.66,
  tips: [[0.30, 0.50, 0.045], [0.30, 0.39, 0.045], [0.30, -0.50, 0.045], [0.30, -0.39, 0.045]], hoodVents: [[1.40, 0.30]],
  engine: { type: 'V', bank: 90, cyl: 8, supercharger: true, scColor: '#8a8d93', y: 0.35 }, drive: 'AWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.0 V8', l: ['<b>575 PS</b> · <b>700 Nm</b>'] },
    { part: 'charger', n: '02 · KOMPRESSOR', h: 'Im V', l: ['Der Lader sitzt <b>oben im V</b>', 'Mechanisch angetrieben = sofort Druck'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>', 'mit Schaltwippen'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Allrad', l: ['Kraft an <b>alle vier Räder</b>'] },
  ],
  stats: [{ to: 575, unit: 'PS', lab: 'Leistung' }, { to: 700, unit: 'Nm', lab: 'Drehmoment' }, { to: 300, unit: 'km/h', lab: 'Spitze' }, { to: 3.7, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":750,"max":6800,"lump":0.40,"bright":1.1}, "seed":104, "key":-1, "prog":0, "bpm":122' });
