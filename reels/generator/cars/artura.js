import { makeCar } from './_base.js';
export default makeCar({ id: 'artura', name: 'McLAREN ARTURA', hookT: 'Kein<br><span style="color:var(--y)">Rückwärtsgang</span>', accent: '#ff8a1f',
  L: 4.539, W: 1.913, H: 1.193, WB: 2.640, fo: 1.00, tf: [235, 35, 19], tr: [295, 35, 20], layout: 'mid',
  cowlY: 0.82, hoodY: 0.66, noseY: 0.38, tailTopY: 0.92, body: { fenderF: 0.07, fenderR: 0.07, hoodDip: 0.04, nTop: 4.6, noseW: 0.74, rf: 0.08, rr: 0.05 },
  colors: { paint: '#ff7300', caliper: '#1a1a1c', rim: 'black', spring: '#ffd000', ceramic: true },
  head: 'hook', headW: 0.40, headH: 0.16, grille: 'wide', grilleW: 0.80, grilleH: 0.12, tail: 'slim', tailW: 0.40, tailH: 0.10,
  tips: [[0.72, 0.06, 0.05], [0.72, -0.06, 0.05]], mufY: 0.55, roofColor: 'black',
  engine: { type: 'V', bank: 120, cyl: 6, y: 0.33, turbos: 2, hotV: true, hybrid: { rear: true, battery: { pos: [0.0, 0.24, 0], size: [0.55, 0.09, 0.45] } } },
  trans: { len: 0.38 }, drive: 'RWD',
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '3.0 V6', l: ['<b>585 PS</b> vom Verbrenner', 'Biturbo, Turbos sitzen <b>im V</b>'] },
    { part: 'hybrid', n: '02 · HYBRID', h: 'E-Motor', l: ['Zusammen: <b>680 PS</b> · <b>720 Nm</b>', 'Bis zu <b>33 km</b> rein elektrisch'] },
    { part: 'trans', n: '03 · GETRIEBE', h: 'Kein R-Gang', l: ['Das Getriebe hat <b>keinen Rückwärtsgang</b>', 'Rückwärts fährt der <b>E-Motor</b>'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Mittelmotor', l: ['Hinterradantrieb'] },
  ],
  stats: [{ to: 680, unit: 'PS', lab: 'Systemleistung' }, { to: 720, unit: 'Nm', lab: 'Drehmoment' }, { to: 330, unit: 'km/h', lab: 'Spitze' }, { to: 3.0, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":1000,"max":8500,"lump":0.08,"bright":1.4,"turbo":1,"hybrid":1}, "seed":101, "key":1, "prog":0, "bpm":126' });
