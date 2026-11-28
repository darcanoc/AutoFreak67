import { ell, rect, dots } from '../art.js';
const XF = 2.385, XR = -2.385, WF = 1.465, WR = WF - 2.87;
const spindle = [[0.05, 0.0], [0.95, 0.0], [0.72, 0.45], [1.0, 1.0], [0.0, 1.0], [0.28, 0.45]];
export default {
  id: 'lc500', hook: { k: 'LEXUS LC 500', t: 'V8<br><span style="color:var(--y)">ohne Turbo</span>' }, ui: { accent: '#ffb02e' },
  dim: { XF, XR, WF, WR, RF: 0.364, RR: 0.363, WZF: 0.82, WZR: 0.81, TWF: 0.245, TWR: 0.275, RIMF: 0.267, RIMR: 0.267, DISCF: 0.20, DISCR: 0.18 },
  body: { XF, XR, W: 1.920, sill: 0.15, noseY: 0.50, noseTopY: 0.70, hoodY: 0.80, cowlX: 0.42, cowlY: 0.93, deckPts: [[-0.6, 0.98], [-1.5, 1.00]], tailTopY: 1.00, tailY: 0.82, rearBotY: 0.34, fenderF: 0.04, fenderR: 0.06, noseW: 0.80, rf: 0.10, rr: 0.10, nTop: 3.6, hipW: 1.0, waistW: 0.93 },
  cabin: { ROOF: [[-1.85, 1.00], [-1.5, 1.10], [-1.1, 1.25], [-0.75, 1.33], [-0.5, 1.345], [-0.15, 1.32], [0.12, 1.18], [0.35, 1.00], [0.46, 0.93]], GWB: [[-1.85, 0.55], [-1.3, 0.72], [-0.6, 0.76], [0.0, 0.76], [0.30, 0.70], [0.46, 0.60]],
    ws: { x0: -0.10, x1: 0.44, th: 0.45 }, side: { x0: -1.25, x1: 0.32, top: 0.88, rearTaper: 0.45 }, rear: { x0: -1.80, x1: -1.15, th: 0.62 }, roof: { x0: -1.12, x1: -0.08, th: 1.0, color: 'black' }, base: 'black' },
  colors: { paint: '#b9bdc4', metal: 0.7, rough: 0.28, caliper: '#e06010', rim: 'silver', spring: '#e06010' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.42, z: 0, w: 0.95, h: 0.42, art: [{ p: spindle, r: 0.03, fill: '#06070a', mesh: 'x', meshSize: 0.04, stroke: '#9aa0a8', lw: 0.012 }] },
    { side: 'front', y: 0.66, z: 0.68, pair: true, w: 0.40, h: 0.18, glowColor: '#eaf4ff', art: [{ p: [[0.0, 0.10], [1.0, 0.0], [0.9, 0.55], [0.1, 0.6]], r: 0.05, fill: '#05060a' }, ...dots([[0.55, 0.30], [0.70, 0.28], [0.85, 0.26]], 0.04, '#dff0ff'), { line: [[0.10, 0.70], [0.32, 0.95], [0.20, 0.55]], lw: 0.03, glow: '#e8f4ff' }] },
    { side: 'rear', y: 0.88, z: 0.62, pair: true, w: 0.50, h: 0.18, glowColor: '#ff2a14', art: [{ p: [[0.0, 0.1], [1, 0.0], [0.95, 0.9], [0.05, 0.95]], r: 0.04, fill: '#14040a' }, { line: [[0.10, 0.25], [0.60, 0.25], [0.75, 0.85]], lw: 0.03, glow: '#ff2a14' }, { line: [[0.20, 0.55], [0.55, 0.55]], lw: 0.025, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.34, z: 0, w: 1.55, h: 0.16, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.95, 1], [0.05, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  mirror: { x: 0.30, y: 1.00, z: 0.90 },
  engine: { layout: 'front', type: 'V', bank: 90, cyl: 8, x: 1.02, y: 0.50, turbos: 0 },
  trans: { x: 0.10, len: 0.70, y: 0.40 }, drive: 'RWD',
  radiators: [[[2.10, 0.42, 0], [0.04, 0.32, 0.9]]],
  exhaust: { tips: [[0.32, 0.55, 0.05], [0.32, -0.55, 0.05]], mufY: 0.30 }, seatX: -0.55,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.0 V8', l: ['<b>464 PS</b> · <b>530 Nm</b>', '<b>Saugmotor</b> – kein Turbo'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '10 Gänge', l: ['<b>10-Stufen</b>-Automatik', 'Immer im passenden Gang'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Kardanwelle zur <b>Hinterachse</b>'] },
    { part: 'engine', n: '04 · LAYOUT', h: 'Frontmittel', l: ['Der V8 sitzt <b>hinter</b> der Vorderachse', 'Für eine bessere Gewichtsverteilung'], cam: { dir: [0.05, 0.55, 0.83], dist: 8.5 } },
  ],
  stats: [{ to: 464, unit: 'PS', lab: 'Leistung' }, { to: 530, unit: 'Nm', lab: 'Drehmoment' }, { to: 270, unit: 'km/h', lab: 'Spitze' }, { to: 4.7, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":8,"idle":700,"max":7300,"lump":0.40,"bright":1.1}, "seed":51, "key":-3, "prog":0, "bpm":118',
};
