// Tiny helpers that turn perfect geometry into "drawn by hand" SVG paths.
// Everything is seeded so a doodle looks the same on every render.

export function seeded(seed: number) {
  let s = (seed * 9301 + 49297) % 233280 || 1
  return () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
}

const f = (n: number) => Math.round(n * 10) / 10

/** A ruler-and-pencil line: slightly bent, overshooting the ends. */
export function wobblyLine(x1: number, y1: number, x2: number, y2: number, seed: number, wobble = 2.5) {
  const r = seeded(seed)
  const j = () => (r() - 0.5) * wobble
  const mx = (x1 + x2) / 2 + j() * 1.6
  const my = (y1 + y2) / 2 + j() * 1.6
  return `M${f(x1 + j())},${f(y1 + j())} Q${f(mx)},${f(my)} ${f(x2 + j())},${f(y2 + j())}`
}

/** Catmull-Rom spline through points, emitted as cubic beziers. */
function smoothPath(pts: [number, number][]) {
  let d = `M${f(pts[0][0])},${f(pts[0][1])}`
  for (let i = 0; i < pts.length - 1; i++) {
    const p0 = pts[i - 1] ?? pts[i]
    const p1 = pts[i]
    const p2 = pts[i + 1]
    const p3 = pts[i + 2] ?? p2
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += ` C${f(c1x)},${f(c1y)} ${f(c2x)},${f(c2y)} ${f(p2[0])},${f(p2[1])}`
  }
  return d
}

/** A loopy hand-drawn circle that doesn't quite close (it overshoots). */
export function handCircle(cx: number, cy: number, rx: number, ry: number, seed: number, overshoot = 0.45) {
  const r = seeded(seed)
  const start = r() * Math.PI * 2
  const total = Math.PI * 2 + overshoot
  const steps = 14
  const pts: [number, number][] = []
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const a = start + total * t
    const drift = 1 + (r() - 0.5) * 0.09 + t * 0.06
    pts.push([cx + Math.cos(a) * rx * drift, cy + Math.sin(a) * ry * drift])
  }
  return smoothPath(pts)
}

/** A five point star with a little hand wobble. */
export function handStar(cx: number, cy: number, R: number, seed: number) {
  const r = seeded(seed)
  const pts: string[] = []
  for (let i = 0; i < 10; i++) {
    const rad = (i % 2 === 0 ? R : R * 0.45) * (1 + (r() - 0.5) * 0.12)
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    pts.push(`${f(cx + Math.cos(a) * rad)},${f(cy + Math.sin(a) * rad)}`)
  }
  return `M${pts.join(' L')} Z`
}

/** A scribbly zig-zag fill line, like shading with the side of a pencil. */
export function scribble(x: number, y: number, w: number, h: number, seed: number, rows = 5) {
  const r = seeded(seed)
  let d = `M${f(x)},${f(y + r() * 2)}`
  for (let i = 1; i <= rows; i++) {
    const yy = y + (h * i) / rows
    d += ` L${f(i % 2 ? x + w + (r() - 0.5) * 3 : x + (r() - 0.5) * 3)},${f(yy + (r() - 0.5) * 2)}`
  }
  return d
}
