import { ell, rect, dots } from '../art.js';
const XF = 1.96, XR = -1.955, WF = 1.16, WR = WF - 2.31;
export default {
  id: 'mx5rf', hook: { k: 'MAZDA MX-5 RF', t: 'Leicht<br><span style="color:var(--y)">statt stark</span>' }, ui: { accent: '#ff4d5e' },
  dim: { XF, XR, WF, WR, RF: 0.308, RR: 0.308, WZF: 0.74, WZR: 0.74, TWF: 0.205, TWR: 0.205, RIMF: 0.216, RIMR: 0.216, DISCF: 0.15, DISCR: 0.14 },
  body: { XF, XR, W: 1.735, sill: 0.14, noseY: 0.50, noseTopY: 0.64, hoodY: 0.76, hoodBulge: 0.01, cowlX: 0.14, cowlY: 0.88, deckPts: [[-0.8, 0.90], [-1.4, 0.92]], tailTopY: 0.93, tailY: 0.75, rearBotY: 0.32, fenderF: 0.07, fenderR: 0.06, hoodDip: 0.03, noseW: 0.80, rf: 0.12, rr: 0.10, nTop: 3.4, waistW: 0.93 },
  cabin: { ROOF: [[-1.30, 0.93], [-1.05, 1.02], [-0.75, 1.14], [-0.45, 1.22], [-0.25, 1.235], [-0.08, 1.21], [0.03, 1.10], [0.10, 0.96], [0.16, 0.89]], GWB: [[-1.30, 0.45], [-0.9, 0.62], [-0.4, 0.66], [0.0, 0.66], [0.16, 0.58]],
    ws: { x0: -0.20, x1: 0.14, th: 0.45 }, side: { x0: -0.72, x1: 0.05, top: 0.92, rearTaper: 0.15, frontTaper: 0.08 }, roof: { x0: -0.72, x1: -0.15, th: 0.95, color: 'black' }, sail: { x0: -1.30, x1: -0.70, th: 1.0 }, base: 'black', roofPart: 'roof' },
  colors: { paint: '#9b0f1e', metal: 0.6, rough: 0.26, caliper: '#c9cdd3', rim: 'dark', spring: '#c9cdd3' }, spokes: 10,
  decals: [
    { side: 'front', y: 0.42, z: 0, w: 0.62, h: 0.22, art: [{ p: [[0.05, 0.05], [0.95, 0.05], [1.0, 0.45], [0.75, 1.0], [0.25, 1.0], [0.0, 0.45]], r: 0.12, fill: '#06070a', mesh: 'hex', meshSize: 0.04 }] },
    { side: 'front', y: 0.62, z: 0.60, pair: true, w: 0.42, h: 0.12, glowColor: '#eaf4ff', art: [{ p: [[0.0, 0.35], [0.95, 0.05], [1.0, 0.45], [0.40, 0.95], [0.05, 0.90]], r: 0.05, fill: '#05060a' }, { line: [[0.10, 0.70], [0.45, 0.55], [0.92, 0.25]], lw: 0.03, glow: '#e8f4ff' }] },
    { side: 'rear', y: 0.80, z: 0.56, pair: true, w: 0.30, h: 0.13, glowColor: '#ff2a14', art: [{ p: ell(0.5, 0.5, 0.48, 0.45), fill: '#14040a' }, { circle: [0.35, 0.5, 0.15], fill: '#ff2a18', glow: '#ff2a14' }, { circle: [0.35, 0.5, 0.09], fill: '#14040a' }, { circle: [0.72, 0.5, 0.12], fill: '#ff2a18', glow: '#ff2a14' }, { circle: [0.72, 0.5, 0.07], fill: '#14040a' }] },
    { side: 'rear', y: 0.30, z: 0, w: 1.30, h: 0.10, art: [{ p: [[0.0, 0.0], [1, 0.0], [0.95, 1], [0.05, 1]], r: 0.05, fill: '#0a0a0c' }] },
  ],
  mirror: { x: 0.02, y: 0.95, z: 0.80 }, mirrorColor: 'black', skirt: false,
  engine: { layout: 'front', type: 'inline', cyl: 4, x: 0.72, y: 0.33, turbos: 0 },
  trans: { x: 0.05, len: 0.50, y: 0.38 }, shifter: { x: -0.10, y: 0.55 }, drive: 'RWD',
  radiators: [[[1.72, 0.40, 0], [0.04, 0.28, 0.70]]],
  exhaust: { tips: [[0.30, 0.45, 0.04], [0.30, -0.45, 0.04]], mufY: 0.28 }, seatX: -0.45,
  chapters: [
    { part: 'engine', n: '01 · MOTOR', h: '2.0 R4', l: ['<b>184 PS</b> · <b>205 Nm</b>', 'Vierzylinder-Saugmotor', 'Höchstleistung bei <b>7.000 U/min</b>'] },
    { part: 'trans', n: '02 · GETRIEBE', h: '6-Gang', l: ['Klassische <b>Handschaltung</b>', 'Kurze, knackige Schaltwege'] },
    { part: 'drive', n: '03 · ANTRIEB', h: 'Hinterrad', l: ['Motor sitzt <b>hinter</b> der Vorderachse', 'Nur rund <b>1,1 Tonnen</b> leicht'] },
    { part: 'roof', solid: true, n: '04 · DACH', h: 'RF-Hardtop', l: ['Elektrisches <b>Klapp-Hardtop</b>', 'Öffnet auf Knopfdruck'], cam: { dir: [0.35, 0.75, 0.55], dist: 6.5 } },
  ],
  stats: [{ to: 184, unit: 'PS', lab: 'Leistung' }, { to: 205, unit: 'Nm', lab: 'Drehmoment' }, { to: 220, unit: 'km/h', lab: 'Spitze' }, { to: 6.8, dec: 1, unit: 's', lab: '0–100 km/h' }],
  music: '"sound":{"cyl":4,"idle":850,"max":7500,"lump":0.15,"bright":1.2}, "seed":91, "key":5, "prog":2, "bpm":122',
};
