import { makeCar } from './_base.js';
export default makeCar({ id: 'granturismo', name: 'MASERATI GRANTURISMO TROFEO', hookT: 'Nettuno<br><span style="color:var(--y)">V6</span>', accent: '#6fa8ff',
  L: 4.959, W: 1.957, H: 1.353, WB: 2.929, fo: 0.95, tf: [265, 30, 20], tr: [295, 30, 21], layout: 'front',
  hoodLen: 1.25, cowlY: 0.96, hoodY: 0.85, noseY: 0.55, tailTopY: 1.02, roofLen: 0.95, backLen: 0.80, cabinW: 0.80,
  body: { fenderF: 0.05, fenderR: 0.06, nTop: 3.6, noseW: 0.80 },
  colors: { paint: '#18305c', metal: 0.6, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' },
  head: 'hook', headW: 0.40, headH: 0.16, grille: 'oval', grilleW: 0.70, grilleH: 0.28, tail: 'boomerang', tailW: 0.42, tailH: 0.14,
  tips: [[0.30, 0.52, 0.045], [0.30, 0.40, 0.045], [0.30, -0.52, 0.045], [0.30, -0.40, 0.045]],
  engine: { type: 'V', bank: 90, cyl: 6, turbos: 2, prechamber: true }, drive: 'AWD',
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.0 V6', l: ['<b>550 PS</b> · <b>650 Nm</b>', 'Biturbo, Name: <b>Nettuno</b>'] },
    { part: 'prechamber', n: '02 · ZÜNDUNG', h: 'Vorkammer', l: ['Gleiche Motorfamilie wie im <b>MC20</b>'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Gang', l: ['<b>Automatik</b>'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Allrad', l: ['Vorderachse wird <b>bei Bedarf</b> zugeschaltet'] },
  ],
  stats: [{ to: 550, unit: 'PS', lab: 'Leistung' }, { to: 650, unit: 'Nm', lab: 'Drehmoment' }, { to: 320, unit: 'km/h', lab: 'Spitze' }, { to: 3.5, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":900,"max":7500,"lump":0.10,"bright":1.25,"turbo":1}, "seed":118, "key":2, "prog":0, "bpm":122' });
