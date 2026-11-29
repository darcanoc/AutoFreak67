import { makeCar } from './_base.js';
export default makeCar({ id: 'r8', name: 'AUDI R8 V10 PERFORMANCE', hookT: 'V10 +<br><span style="color:var(--y)">quattro</span>', accent: '#f2d21b',
  L: 4.429, W: 1.940, H: 1.240, WB: 2.650, fo: 0.93, tf: [245, 30, 20], tr: [305, 30, 20], layout: 'mid',
  cowlY: 0.85, hoodY: 0.70, noseY: 0.42, tailTopY: 0.98, body: { fenderF: 0.04, fenderR: 0.05, nTop: 4.6, noseW: 0.80 },
  colors: { paint: '#f2d21b', caliper: '#d0141b', rim: 'dark', spring: '#d0141b' },
  head: 'dots', headW: 0.44, headH: 0.12, grille: 'hex', grilleW: 0.80, grilleH: 0.22, tail: 'slim', tailW: 0.46, tailH: 0.09, sideIntake: false, sideBlade: '#121316',
  tips: [[0.32, 0.56, 0.06], [0.32, -0.56, 0.06]],
  engine: { type: 'V', bank: 90, cyl: 10 }, trans: { len: 0.38 }, drive: 'AWD',
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.2 V10', l: ['<b>620 PS</b> · <b>580 Nm</b>', '<b>Saugmotor</b>, Leistung bei 8.000 U/min'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '7-Gang', l: ['<b>S tronic</b>', 'Doppelkupplung'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'quattro', l: ['Allrad im <b>Mittelmotor</b>-Sportwagen'] },
    { part: 'engine', n: '04 · LAYOUT', h: 'Mittelmotor', l: ['Der V10 sitzt <b>hinter den Sitzen</b>'], cam: { dir: [-0.05, 0.55, 0.83], dist: 8.0 } },
  ],
  stats: [{ to: 620, unit: 'PS', lab: 'Leistung' }, { to: 580, unit: 'Nm', lab: 'Drehmoment' }, { to: 1595, unit: 'kg', lab: 'Leergewicht' }, { to: 3.1, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":10,"idle":1000,"max":8500,"lump":0.12,"bright":1.4}, "seed":105, "key":0, "prog":2, "bpm":126' });
