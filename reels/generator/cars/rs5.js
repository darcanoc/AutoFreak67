import { ell, rect, dots } from '../art.js';
const XF = 2.36, XR = -2.363, WF = 1.44, WR = WF - 2.766;
const hexGrille = [[0.12, 0.0], [0.88, 0.0], [1.0, 0.35], [0.85, 1.0], [0.15, 1.0], [0.0, 0.35]];
export default {
  id: 'rs5', hook: { k: 'AUDI RS 5 COUPÉ', t: 'quattro<br><span style="color:var(--y)">450 PS</span>' }, ui: { accent: '#ff3b3b' },
  dim: { XF, XR, WF, WR, RF: 0.336, RR: 0.336, WZF: 0.80, WZR: 0.79, TWF: 0.275, TWR: 0.275, RIMF: 0.254, RIMR: 0.254, DISCF: 0.21, DISCR: 0.18 },
  body: { XF, XR, W: 1.861, sill: 0.16, noseY: 0.55, noseTopY: 0.74, hoodY: 0.85, cowlX: 0.62, cowlY: 0.96, deckPts: [[-0.5, 0.99], [-1.4, 1.01]], tailTopY: 1.02, deckEndY: 1.03, tailY: 0.86, rearBotY: 0.36, frontBotY: 0.24, fenderF: 0.04, fenderR: 0.04, noseW: 0.84, rf: 0.10, rr: 0.10, nTop: 4.0, crease: { y: 0.45, amt: 0.012 } },
  cabin: { ROOF: [[-1.95, 1.02], [-1.6, 1.10], [-1.2, 1.25], [-0.75, 1.345], [-0.4, 1.36], [0.0, 1.33], [0.3, 1.20], [0.55, 1.04], [0.72, 0.96]], GWB: [[-1.95, 0.60], [-1.4, 0.74], [-0.6, 0.78], [0.2, 0.78], [0.55, 0.72], [0.72, 0.62]],
    ws: { x0: 0.05, x1: 0.70, th: 0.45 }, side: { x0: -1.30, x1: 0.52, top: 0.88, rearTaper: 0.40 }, rear: { x0: -1.90, x1: -1.25, th: 0.62 }, roof: { x0: -1.22, x1: 0.06, th: 1.0, color: 'black' }, base: 'black' },
  colors: { paint: '#5d6063', metal: 0.15, rough: 0.45, caliper: '#d0141b', rim: 'dark', spring: '#d0141b' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.50, z: 0, w: 0.88, h: 0.36, art: [{ p: hexGrille, r: 0.03, fill: '#07080a', mesh: 'hex', meshSize: 0.035, stroke: '#2b2d33', lw: 0.012 }] },
    { side: 'front', y: 0.70, z: 0.66, pair: true, w: 0.46, h: 0.12, glowColor: '#eaf4ff', art: [{ p: [[0.0, 0.25], [0.95, 0.10], [1.0, 0.75], [0.35, 0.95], [0.05, 0.85]], r: 0.03, fill: '#05060a' }, { line: [[0.08, 0.80], [0.40, 0.78], [0.92, 0.40]], lw: 0.03, glow: '#e8f4ff' }, ...dots([[0.55, 0.45], [0.68, 0.40], [0.81, 0.35]], 0.025, '#dff0ff')] },
    { side: 'front', y: 0.38, z: 0.68, pair: true, w: 0.30, h: 0.20, art: [{ p: [[0.1, 0.0], [1.0, 0.1], [0.9, 1.0], [0.0, 0.8]], r: 0.06, fill: '#060608', mesh: 'hex', meshSize: 0.06 }] },
    { side: 'rear', y: 0.93, z: 0.62, pair: true, w: 0.46, h: 0.10, glowColor: '#ff2a14', art: [{ p: [[0.0, 0.15], [1, 0.0], [0.95, 0.9], [0.05, 0.95]], r: 0.05, fill: '#1a0405' }, { line: [[0.08, 0.6], [0.92, 0.35]], lw: 0.03, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.32, z: 0, w: 1.55, h: 0.16, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.95, 1], [0.05, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  mirror: { x: 0.55, y: 1.03, z: 0.87 }, mirrorColor: 'black',
  engine: { layout: 'front', type: 'V', bank: 90, cyl: 6, x: 1.35, y: 0.45, turbos: 2, hotV: true },
  trans: { x: 0.55, len: 0.55, y: 0.40 }, drive: 'AWD',
  radiators: [[[2.10, 0.42, 0], [0.04, 0.32, 0.9]]],
  exhaust: { tips: [[0.33, 0.62, 0.06], [0.33, -0.62, 0.06]], mufY: 0.30 }, seatX: -0.30,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '2.9 V6', l: ['<b>450 PS</b> · <b>600 Nm</b>', 'Biturbo'] },
    { part: 'turbo', n: '02 · TURBOS', h: 'Heißes V', l: ['Beide Turbos sitzen <b>im V</b>', 'Kurze Wege = schnelles Ansprechen'], cam: { dist: 5.0 } },
    { part: 'trans', n: '03 · GETRIEBE', h: '8-Stufen', l: ['<b>tiptronic</b>-Automatik', 'Schaltwippen am Lenkrad'] },
    { part: 'drive', n: '04 · ANTRIEB', h: 'quattro', l: ['Permanenter <b>Allradantrieb</b>'] },
  ],
  stats: [{ to: 450, unit: 'PS', lab: 'Leistung' }, { to: 600, unit: 'Nm', lab: 'Drehmoment' }, { to: 250, unit: 'km/h', lab: 'Spitze (abgeregelt)' }, { to: 3.9, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":6,"idle":800,"max":6800,"lump":0.18,"bright":1.0,"turbo":1}, "seed":41, "key":1, "prog":2, "bpm":122',
};
