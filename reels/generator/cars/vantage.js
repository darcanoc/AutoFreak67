import { ell, rect, dots } from '../art.js';
const XF = 2.25, XR = -2.245, WF = 1.33, WR = WF - 2.705;
export default {
  id: 'vantage', hook: { k: 'ASTON MARTIN VANTAGE', t: '800 Nm<br><span style="color:var(--y)">Biturbo</span>' }, ui: { accent: '#3fd19a' },
  dim: { XF, XR, WF, WR, RF: 0.363, RR: 0.364, WZF: 0.82, WZR: 0.81, TWF: 0.275, TWR: 0.325, RIMF: 0.267, RIMR: 0.267, DISCF: 0.20, DISCR: 0.18 },
  body: { XF, XR, W: 1.98, sill: 0.15, noseY: 0.50, noseTopY: 0.68, hoodY: 0.80, cowlX: 0.32, cowlY: 0.92, deckPts: [[-0.7, 0.98], [-1.5, 1.00]], tailTopY: 1.01, tailY: 0.80, rearBotY: 0.34, fenderF: 0.05, fenderR: 0.07, noseW: 0.80, rf: 0.11, rr: 0.08, nTop: 3.4, hipW: 1.0, waistW: 0.92 },
  cabin: { ROOF: [[-1.65, 1.00], [-1.3, 1.08], [-0.95, 1.20], [-0.6, 1.265], [-0.35, 1.275], [-0.05, 1.24], [0.15, 1.10], [0.30, 0.96], [0.36, 0.92]], GWB: [[-1.65, 0.55], [-1.1, 0.70], [-0.5, 0.74], [0.0, 0.73], [0.25, 0.66], [0.36, 0.58]],
    ws: { x0: -0.10, x1: 0.34, th: 0.45 }, side: { x0: -1.0, x1: 0.22, top: 0.90, rearTaper: 0.35 }, rear: { x0: -1.60, x1: -1.0, th: 0.62 }, roof: { x0: -0.98, x1: -0.08, th: 1.0, color: 'body' }, base: 'black' },
  colors: { paint: '#0f3d2e', metal: 0.55, rough: 0.28, caliper: '#d9b13b', rim: 'dark', spring: '#d9b13b' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.40, z: 0, w: 1.02, h: 0.30, art: [{ p: [[0.06, 0.0], [0.94, 0.0], [1.0, 0.45], [0.82, 1.0], [0.18, 1.0], [0.0, 0.45]], r: 0.12, fill: '#06070a', mesh: 'slats', meshSize: 0.05, meshColor: '#3a3d44', stroke: '#b9bdc4', lw: 0.01 }] },
    { side: 'front', y: 0.64, z: 0.70, pair: true, w: 0.42, h: 0.13, glowColor: '#eaf4ff', art: [{ p: ell(0.5, 0.5, 0.48, 0.40, 40, -0.12), fill: '#05060a' }, { line: [[0.10, 0.65], [0.50, 0.30], [0.90, 0.25]], lw: 0.03, glow: '#e8f4ff' }] },
    { side: 'rear', y: 0.90, z: 0, w: 1.70, h: 0.07, glowColor: '#ff2a14', art: [{ p: rect(0.0, 0.1, 1, 0.9), r: 0.02, fill: '#0b0204' }, { line: [[0.03, 0.5], [0.97, 0.5]], lw: 0.008, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.32, z: 0, w: 1.60, h: 0.18, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.92, 1], [0.08, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  sideDecals: [{ poly: [[0.82, 0.58], [1.06, 0.62], [1.04, 0.74], [0.84, 0.72]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.18, meshColor: '#b9bdc4' } }],
  mirror: { x: 0.22, y: 1.00, z: 0.92 }, mirrorColor: 'black',
  engine: { layout: 'front', type: 'V', bank: 90, cyl: 8, x: 1.00, y: 0.44, turbos: 2, hotV: true },
  trans: { x: -1.52, len: 0.45, y: 0.35, transaxle: true }, drive: 'RWD',
  radiators: [[[2.02, 0.42, 0], [0.04, 0.30, 0.9]]],
  exhaust: { tips: [[0.30, 0.52, 0.045], [0.30, 0.40, 0.045], [0.30, -0.52, 0.045], [0.30, -0.40, 0.045]], mufY: 0.30 }, seatX: -0.40,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '4.0 V8', l: ['<b>665 PS</b> · <b>800 Nm</b>', '8 Zylinder, Biturbo'] },
    { part: 'turbo', n: '02 · TURBOS', h: 'Heißes V', l: ['Beide Turbos sitzen <b>im V</b>', 'Kurze Wege für schnelles Ansprechen'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: 'Transaxle', l: ['8-Gang-Automatik sitzt <b>hinten</b>', 'Für eine bessere Gewichtsverteilung'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'Hinterrad', l: ['Mit elektronischem <b>Sperrdifferenzial</b>'] },
  ],
  stats: [{ to: 665, unit: 'PS', lab: 'Leistung' }, { to: 800, unit: 'Nm', lab: 'Drehmoment' }, { to: 325, unit: 'km/h', lab: 'Spitze' }, { to: 3.5, dec: 1, pre: '~', unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":750,"max":7000,"lump":0.42,"bright":1.0,"turbo":1}, "seed":71, "key":-1, "prog":2, "bpm":120',
};
