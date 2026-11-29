import { makeCar } from './_base.js';
export default makeCar({ id: 'm3cs', name: 'BMW M3 CS', hookT: '550 PS<br><span style="color:var(--y)">Limousine</span>', accent: '#ffcf33',
  L: 4.801, W: 1.918, H: 1.437, WB: 2.857, fo: 0.86, tf: [275, 35, 19], tr: [285, 30, 20], layout: 'front', sedan: true,
  hoodLen: 1.15, cowlY: 0.98, hoodY: 0.88, noseY: 0.58, tailTopY: 1.04, tailY: 0.86, backLen: 0.55, roofLen: 1.20, cabinW: 0.84,
  body: { fenderF: 0.04, fenderR: 0.04, nTop: 4.4, noseW: 0.84, rf: 0.10, rr: 0.10, crease: { y: 0.45, amt: 0.012 } },
  colors: { paint: '#8e1b24', metal: 0.5, caliper: '#e1b000', rim: 'black', spring: '#e1b000' },
  head: 'angular', headW: 0.46, headH: 0.12, drl: '#ffd23a', grille: 'kidney', grilleW: 0.62, grilleH: 0.40, tail: 'L', tailW: 0.46, tailH: 0.13,
  tips: [[0.32, 0.50, 0.045], [0.32, 0.38, 0.045], [0.32, -0.50, 0.045], [0.32, -0.38, 0.045]], hoodVents: [[1.35, 0.25]],
  engine: { type: 'inline', cyl: 6, turbos: 2, y: 0.44 }, drive: 'AWD',
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.0 R6', l: ['<b>550 PS</b> · <b>650 Nm</b>', 'Reihensechszylinder, Biturbo'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '8-Gang', l: ['<b>M Steptronic</b>'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'M xDrive', l: ['<b>Allrad</b> in der Limousine'] },
  ],
  stats: [{ to: 550, unit: 'PS', lab: 'Leistung' }, { to: 650, unit: 'Nm', lab: 'Drehmoment' }, { to: 302, unit: 'km/h', lab: 'Spitze' }, { to: 3.4, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":850,"max":7200,"lump":0.06,"bright":1.2,"turbo":1}, "seed":107, "key":-3, "prog":2, "bpm":124' });
