import { makeCar } from './_base.js';
export default makeCar({ id: 'golfr', name: 'VOLKSWAGEN GOLF R', hookT: 'Golf mit<br><span style="color:var(--y)">333 PS</span>', accent: '#4d8dff',
  L: 4.290, W: 1.789, H: 1.458, WB: 2.628, fo: 0.86, tf: [235, 35, 19], tr: [235, 35, 19], layout: 'front', sedan: true,
  cowlX: 0.95, cowlY: 1.00, hoodY: 0.92, noseY: 0.62, noseTopY: 0.84, tailTopY: 1.16, tailY: 0.86, wsLen: 0.75, roofLen: 1.35, backLen: 0.35, cabinW: 0.86, deckY: 1.10,
  body: { fenderF: 0.03, fenderR: 0.03, nTop: 4.8, tumble: 0.07, noseW: 0.88, rf: 0.07, rr: 0.05, sill: 0.15 },
  colors: { paint: '#1b4fbf', metal: 0.5, caliper: '#1a3fa0', rim: 'dark', spring: '#1a3fa0' },
  head: 'bar', headY: 0.80, headZ: 0.66, headW: 0.42, headH: 0.12, grille: 'slot', grilleW: 0.70, grilleH: 0.08, grilleY: 0.80, tail: 'slim', tailW: 0.44, tailH: 0.10, tailLightY: 1.00,
  extraDecals: [{ side: 'front', y: 0.42, z: 0, w: 1.30, h: 0.20, art: [{ p: [[0, 0], [1, 0], [0.92, 1], [0.08, 1]], r: 0.04, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] }, { side: 'front', y: 0.80, z: 0, w: 1.40, h: 0.03, glowColor: '#eaf4ff', art: [{ line: [[0.02, 0.5], [0.98, 0.5]], lw: 0.01, glow: '#e8f4ff' }] }],
  tips: [[0.28, 0.50, 0.04], [0.28, 0.39, 0.04], [0.28, -0.50, 0.04], [0.28, -0.39, 0.04]],
  engine: { type: 'inline', cyl: 4, turbos: 1, rotY: Math.PI / 2, x: 1.30, y: 0.44 }, trans: { x: 1.00, len: 0.30, y: 0.38 }, drive: 'AWD',
  chapters: [
    { part: 'engine', extra: 'turbo', n: '01 · MOTOR', h: '2.0 TSI', l: ['<b>333 PS</b> · <b>420 Nm</b>', 'Vierzylinder-Turbo, <b>quer</b> eingebaut'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '7-Gang DSG', l: ['<b>Doppelkupplung</b>'] },
    { part: 'drive', n: '03 · ANTRIEB', h: '4MOTION', l: ['Allrad mit <b>Torque Vectoring</b>', 'verteilt Kraft zwischen den Hinterrädern'] },
  ],
  stats: [{ to: 333, unit: 'PS', lab: 'Leistung' }, { to: 420, unit: 'Nm', lab: 'Drehmoment' }, { to: 270, unit: 'km/h', lab: 'Spitze (mit Paket)' }, { to: 2.0, dec: 1, unit: 'L', lab: 'Hubraum' }],
  music: '"sound":{"cyl":4,"idle":850,"max":6800,"lump":0.25,"bright":1.05,"turbo":1}, "seed":115, "key":-1, "prog":0, "bpm":124' });
