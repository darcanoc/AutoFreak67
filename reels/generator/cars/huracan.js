import { ell, rect, dots } from '../art.js';
const XF = 2.29, XR = -2.277, WF = 1.23, WR = WF - 2.62;
export default {
  id: 'huracan', hook: { k: 'LAMBORGHINI HURACÁN TECNICA', t: 'V10<br><span style="color:var(--y)">ohne Turbo</span>' }, ui: { accent: '#ff8a1f' },
  dim: { XF, XR, WF, WR, RF: 0.328, RR: 0.346, WZF: 0.81, WZR: 0.80, TWF: 0.245, TWR: 0.305, RIMF: 0.254, RIMR: 0.254, DISCF: 0.20, DISCR: 0.19 },
  body: { XF, XR, W: 1.933, sill: 0.12, noseY: 0.38, noseTopY: 0.58, hoodY: 0.68, cowlX: 0.74, cowlY: 0.82, deckPts: [[-0.3, 0.90], [-1.0, 0.94], [-1.8, 0.96]], tailTopY: 0.97, tailY: 0.78, fenderF: 0.05, fenderR: 0.05, hoodDip: 0.02, noseW: 0.74, rf: 0.07, rr: 0.05, nTop: 5.5, nBot: 6, tumble: 0.12, waistW: 0.95, crease: { y: 0.38, amt: 0.016 } },
  cabin: { ROOF: [[-1.65, 0.97], [-1.2, 1.05], [-0.75, 1.13], [-0.35, 1.16], [0.0, 1.155], [0.30, 1.07], [0.55, 0.93], [0.76, 0.82]], GWB: [[-1.65, 0.45], [-1.0, 0.64], [-0.3, 0.70], [0.3, 0.68], [0.76, 0.52]], GE: 2.6,
    ws: { x0: 0.18, x1: 0.74, th: 0.45 }, side: { x0: -0.55, x1: 0.56, top: 0.92, rearTaper: 0.35, frontTaper: 0.18 }, rear: { x0: -1.55, x1: -0.85, th: 0.70, louver: true }, roof: { x0: -0.80, x1: 0.20, th: 1.0, color: 'body' }, sail: { x0: -1.65, x1: -0.53, th: 0.88 }, base: 'black' },
  colors: { paint: '#ff6a00', caliper: '#1a1a1c', rim: 'black', spring: '#ffd000', ceramic: true }, spokes: 5, twinSpokes: true,
  decals: [
    { side: 'front', y: 0.56, z: 0.68, pair: true, w: 0.44, h: 0.15, glowColor: '#eaf4ff', art: [{ p: [[0.02, 0.6], [0.30, 0.12], [0.98, 0.10], [0.92, 0.50], [0.30, 0.90]], r: 0.03, fill: '#05060a' }, { line: [[0.20, 0.30], [0.42, 0.50], [0.85, 0.30]], lw: 0.03, glow: '#e8f4ff' }, { line: [[0.42, 0.50], [0.40, 0.78]], lw: 0.03, glow: '#e8f4ff' }] },
    { side: 'front', y: 0.25, z: 0, w: 1.05, h: 0.12, art: [{ p: [[0.0, 0.1], [1.0, 0.1], [0.92, 0.95], [0.08, 0.95]], r: 0.03, fill: '#060608', mesh: 'hex', meshSize: 0.03 }] },
    { side: 'front', y: 0.32, z: 0.66, pair: true, w: 0.36, h: 0.22, art: [{ p: [[0.0, 0.0], [0.7, 0.05], [1.0, 0.45], [0.75, 1.0], [0.05, 0.9]], r: 0.04, fill: '#060608', mesh: 'hex', meshSize: 0.06 }] },
    { side: 'rear', y: 0.84, z: 0.60, pair: true, w: 0.42, h: 0.16, glowColor: '#ff2a14', art: [{ p: [[0.0, 0.2], [1, 0.1], [0.95, 0.9], [0.05, 0.8]], r: 0.04, fill: '#08080a' }, { line: [[0.15, 0.30], [0.45, 0.55], [0.85, 0.30]], lw: 0.03, glow: '#ff2a14' }, { line: [[0.45, 0.55], [0.45, 0.80]], lw: 0.03, glow: '#ff2a14' }] },
    { side: 'rear', y: 0.60, z: 0, w: 0.80, h: 0.14, art: [{ p: rect(0, 0.05, 1, 0.95), r: 0.03, fill: '#08080a', mesh: 'hex', meshSize: 0.04 }] },
    { side: 'rear', y: 0.30, z: 0, w: 1.60, h: 0.24, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.9, 1], [0.1, 1]], r: 0.03, fill: '#08080a', mesh: 'vslats', meshSize: 0.05 }] },
  ],
  sideDecals: [{ poly: [[-1.02, 0.42], [-0.52, 0.66], [-0.52, 0.82], [-1.02, 0.70]], style: { fill: '#060608', mesh: 'slats', meshSize: 0.06 } }],
  wing: { x: -2.08, y: 0.965, h: 0.06, chord: 0.30, span: 1.60, angle: 0.10, type: 'below', color: 'black', endplates: true, strutZ: [-0.55, 0.55] },
  mirror: { x: 0.50, y: 0.93, z: 0.88 }, mirrorColor: 'black',
  engine: { layout: 'mid', type: 'V', bank: 90, cyl: 10, x: -0.85, y: 0.42, turbos: 0 },
  trans: { x: -1.72, len: 0.38, y: 0.36 }, drive: 'RWD',
  radiators: [[[1.85, 0.34, 0.62], [0.04, 0.24, 0.34]], [[1.85, 0.34, -0.62], [0.04, 0.24, 0.34]]],
  exhaust: { tips: [[0.42, 0.11, 0.055], [0.42, -0.11, 0.055]], mufY: 0.40 }, seatX: 0.0,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '5.2 V10', l: ['<b>640 PS</b> · <b>565 Nm</b>', '10 Zylinder', '<b>Saugmotor</b> – kein Turbo'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '7-Gang DCT', l: ['<b>Doppelkupplung</b>', 'Hinter der Hinterachse'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Mittelmotor', 'Kraft nur an die <b>Hinterräder</b>'] },
    { part: 'rearWheels', steer: true, n: '04 · LENKUNG', h: 'Hinterachse', l: ['Die Hinterräder <b>lenken mit</b>', 'Wendiger in Kurven, stabil bei Tempo'] },
  ],
  stats: [{ to: 640, unit: 'PS', lab: 'Leistung' }, { to: 565, unit: 'Nm', lab: 'Drehmoment' }, { to: 325, unit: 'km/h', lab: 'Spitze' }, { to: 3.2, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":10,"idle":1000,"max":8500,"lump":0.12,"bright":1.4}, "seed":21, "key":3, "prog":0, "bpm":128',
};
