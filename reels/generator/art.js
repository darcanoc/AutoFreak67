// small helpers for decal artwork (normalized 0..1 coordinates, v points down)
export const ell = (cx, cy, rx, ry, n = 40, rot = 0) => Array.from({ length: n }, (_, i) => { const a = i / n * Math.PI * 2; const x = Math.cos(a) * rx, y = Math.sin(a) * ry; return [cx + x * Math.cos(rot) - y * Math.sin(rot), cy + x * Math.sin(rot) + y * Math.cos(rot)]; });
export const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
export const quad = (a, b, c, d) => [a, b, c, d];
export const dots = (pts, r, glow, fill = '#ffffff') => pts.map(([x, y]) => ({ circle: [x, y, r], glow, fill }));
