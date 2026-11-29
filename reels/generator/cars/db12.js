import { makeCar } from './_base.js';
export default makeCar({ id: 'db12', name: 'ASTON MARTIN DB12', hookT: 'Super<br><span style="color:var(--y)">Tourer</span>', accent: '#7fb8ff',
  L: 4.725, W: 1.980, H: 1.295, WB: 2.805, fo: 0.95, tf: [275, 35, 21], tr: [315, 30, 21], layout: 'front',
  hoodLen: 1.25, cowlY: 0.93, hoodY: 0.82, noseY: 0.52, tailTopY: 1.00, roofLen: 0.75, backLen: 0.80,
  body: { fenderF: 0.05, fenderR: 0.08, nTop: 3.4, noseW: 0.80, hipW: 1.0, waistW: 0.92 },
  colors: { paint: '#1e4d7a', metal: 0.6, caliper: '#d9b13b', rim: 'dark', spring: '#d9b13b' },
  head: 'slim', headW: 0.44, headH: 0.12, grille: 'aston', grilleW: 1.10, grilleH: 0.34, sideIntakes: false, tail: 'bar', tailH: 0.06, fenderVent: true,
  tips: [[0.30, 0.52, 0.045], [0.30, 0.40, 0.045], [0.30, -0.52, 0.045], [0.30, -0.40, 0.045]], hoodVents: [[1.55, 0.30]],
  engine: { type: 'V', bank: 90, cyl: 8, turbos: 2, hotV: true }, drive: 'RWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '4.0 V8', l: ['<b>680 PS</b> · <b>800 Nm</b>', 'Von <b>Mercedes-AMG</b> adaptiert'] },
    { part: 'turbo', n: '02 · TURBOS', h: 'Biturbo', l: ['Zwei Turbolader'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>ZF</b>-Automatik'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
  ],
  stats: [{ to: 680, unit: 'PS', lab: 'Leistung' }, { to: 800, unit: 'Nm', lab: 'Drehmoment' }, { to: 325, unit: 'km/h', lab: 'Spitze' }, { to: 3.6, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":750,"max":7000,"lump":0.40,"bright":1.0,"turbo":1}, "seed":117, "key":-3, "prog":1, "bpm":120' });
