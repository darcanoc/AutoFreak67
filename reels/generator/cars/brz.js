import { makeCar } from './_base.js';
export default makeCar({ id: 'brz', name: 'SUBARU BRZ', hookT: 'Boxer<br><span style="color:var(--y)">ganz tief</span>', accent: '#5aa0ff',
  L: 4.265, W: 1.775, H: 1.310, WB: 2.575, fo: 0.83, tf: [215, 40, 18], tr: [215, 40, 18], layout: 'front',
  hoodLen: 1.00, cowlY: 0.90, hoodY: 0.78, noseY: 0.50, tailTopY: 0.96, roofLen: 0.75, backLen: 0.70,
  body: { fenderF: 0.06, fenderR: 0.06, hoodDip: 0.02, nTop: 4.0, noseW: 0.80 },
  colors: { paint: '#1f3f9a', metal: 0.55, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' },
  head: 'angular', headW: 0.42, headH: 0.13, grille: 'hex', grilleW: 0.70, grilleH: 0.24, tail: 'boomerang', tailW: 0.42, tailH: 0.12,
  tips: [[0.28, 0.48, 0.045], [0.28, -0.48, 0.045]],
  engine: { type: 'flat', cyl: 4, y: 0.36 }, drive: 'RWD', shifter: { x: -0.15, y: 0.52 },
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '2.4 Boxer', l: ['<b>234 PS</b> · <b>250 Nm</b>', 'Vier Zylinder, <b>Saugmotor</b>'] },
    { part: 'engine', n: '02 · SCHWERPUNKT', h: 'Ganz tief', l: ['Der Boxer liegt <b>flach</b>', '= tiefer Schwerpunkt'], cam: { dir: [0.05, 0.25, 0.97], dist: 6.5 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '6-Gang', l: ['<b>Handschaltung</b>'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
  ],
  stats: [{ to: 234, unit: 'PS', lab: 'Leistung' }, { to: 250, unit: 'Nm', lab: 'Drehmoment' }, { to: 2.4, dec: 1, unit: 'L', lab: 'Hubraum' }, { to: 1275, unit: 'kg', lab: 'Leergewicht' }],
  music: '"sound":{"cyl":4,"idle":850,"max":7400,"lump":0.30,"bright":1.1}, "seed":112, "key":-2, "prog":0, "bpm":124' });
