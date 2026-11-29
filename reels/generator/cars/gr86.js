import { makeCar } from './_base.js';
export default makeCar({ id: 'gr86', name: 'TOYOTA GR86', hookT: 'Toyota mit<br><span style="color:var(--y)">Subaru-Herz</span>', accent: '#ff4d4d',
  L: 4.265, W: 1.775, H: 1.310, WB: 2.575, fo: 0.83, tf: [215, 40, 18], tr: [215, 40, 18], layout: 'front',
  hoodLen: 1.00, cowlY: 0.90, hoodY: 0.78, noseY: 0.48, tailTopY: 0.96, roofLen: 0.75, backLen: 0.70, roofColor: 'black',
  body: { fenderF: 0.06, fenderR: 0.06, hoodDip: 0.02, nTop: 4.0, noseW: 0.82 },
  colors: { paint: '#eceff2', metal: 0.25, caliper: '#d0141b', rim: 'black', spring: '#d0141b' },
  head: 'hook', headW: 0.42, headH: 0.12, grille: 'trapez', grilleW: 0.95, grilleH: 0.28, sideIntakes: false, tail: 'slim', tailW: 0.42, tailH: 0.10,
  tips: [[0.28, 0.48, 0.045], [0.28, -0.48, 0.045]],
  engine: { type: 'flat', cyl: 4, y: 0.36 }, drive: 'RWD', shifter: { x: -0.15, y: 0.52 },
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '2.4 Boxer', l: ['<b>234 PS</b> · <b>250 Nm</b>', 'Vier Zylinder, Saugmotor'] },
    { part: 'engine', n: '02 · ZWILLING', h: 'BRZ-Bruder', l: ['Gemeinsam mit <b>Subaru</b> entwickelt', 'Der Boxer kommt von Subaru'], cam: { dir: [0.05, 0.55, 0.83], dist: 8.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '6-Gang', l: ['<b>Handschaltung</b>', 'oder Automatik'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Leicht: keine <b>1,3 Tonnen</b>'] },
  ],
  stats: [{ to: 234, unit: 'PS', lab: 'Leistung' }, { to: 250, unit: 'Nm', lab: 'Drehmoment' }, { to: 226, unit: 'km/h', lab: 'Spitze' }, { to: 6.3, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":4,"idle":850,"max":7400,"lump":0.30,"bright":1.15}, "seed":113, "key":3, "prog":2, "bpm":126' });
