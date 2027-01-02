export const PI = Math.PI
export const TAU = Math.PI * 2

export type Fit = { ox: number; oy: number; k: number }
export type Stroke = { d: string; w: number; grp: string }
export type Label = {
  t: string
  x: number
  y: number
  size: number
  ls: number
  grp: string
}

/** Fit a design box (w0 x h0) into a panel: scaled by height, centred horizontally. */
export const fit = (
  x: number,
  y: number,
  w: number,
  h: number,
  w0: number,
  h0: number
): Fit => {
  const k = Math.min(h / h0, w / w0)
  return { ox: x + (w - w0 * k) / 2, oy: y + (h - h0 * k) / 2, k }
}

export class Pen {
  strokes: Stroke[] = []
  labels: Label[] = []
  private grp = ""
  private seed: number
  private f: Fit
  private rough: number

  /** rough: 1 is a scratchy chalk sketch, lower is a cleaner line. */
  constructor(seed: number, f: Fit, rough = 1) {
    this.seed = seed
    this.f = f
    this.rough = rough
  }

  rand() {
    this.seed = (this.seed * 16807) % 2147483647
    return this.seed / 2147483647
  }
  private jit(n: number) {
    return (this.rand() - 0.5) * 2 * n * this.rough
  }
  private X(x: number) {
    return (this.f.ox + x * this.f.k).toFixed(1)
  }
  private Y(y: number) {
    return (this.f.oy + y * this.f.k).toFixed(1)
  }
  private push(d: string, w: number) {
    this.strokes.push({ d, w: +(w * this.f.k).toFixed(2), grp: this.grp })
  }

  /** Everything drawn after this call belongs to the named group (a <g class="grp name">). */
  group(name = "") {
    this.grp = name
  }

  private wob(
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    w: number,
    a: number
  ) {
    const n = Math.max(2, Math.round(Math.hypot(x2 - x1, y2 - y1) / 18))
    let nx = -(y2 - y1),
      ny = x2 - x1
    const l = Math.hypot(nx, ny) || 1
    nx /= l
    ny /= l
    let d = ""
    for (let i = 0; i <= n; i++) {
      const t = i / n,
        o = this.jit(i === 0 || i === n ? a * 0.4 : a)
      d += `${i ? "L" : "M"}${this.X(x1 + (x2 - x1) * t + nx * o)} ${this.Y(y1 + (y2 - y1) * t + ny * o)}`
    }
    this.push(d, w)
  }

  line(x1: number, y1: number, x2: number, y2: number, w = 2) {
    this.wob(x1, y1, x2, y2, w, 1.2)
    if (this.rand() < 0.35 && this.rough === 1) this.wob(x1, y1, x2, y2, w * 0.5, 1.4) // pen overdraw
  }

  arc(
    cx: number,
    cy: number,
    rx: number,
    ry: number,
    a0: number,
    a1: number,
    w = 2
  ) {
    const n = Math.max(
      this.rough === 1 ? 6 : 24, // clean circles need more points
      Math.round((Math.abs(a1 - a0) * Math.max(rx, ry)) / 10)
    )
    let d = ""
    for (let i = 0; i <= n; i++) {
      const a = a0 + ((a1 - a0) * i) / n
      d += `${i ? "L" : "M"}${this.X(cx + Math.cos(a) * rx + this.jit(0.8))} ${this.Y(cy + Math.sin(a) * ry + this.jit(0.8))}`
    }
    this.push(d, w)
  }

  /** One smooth stroke through the points, like a single pen movement. Repeat a point for a sharp corner. */
  curve(pts: [number, number][], w = 2, closed = false) {
    const n = pts.length
    const at = (i: number) =>
      pts[closed ? (i + n) % n : Math.max(0, Math.min(n - 1, i))]
    let d = `M${this.X(pts[0][0])} ${this.Y(pts[0][1])}`
    for (let i = 0; i < (closed ? n : n - 1); i++) {
      const a = at(i - 1),
        b = at(i),
        c = at(i + 1),
        e = at(i + 2)
      d +=
        `C${this.X(b[0] + (c[0] - a[0]) / 6 + this.jit(0.7))} ${this.Y(b[1] + (c[1] - a[1]) / 6 + this.jit(0.7))} ` +
        `${this.X(c[0] - (e[0] - b[0]) / 6 + this.jit(0.7))} ${this.Y(c[1] - (e[1] - b[1]) / 6 + this.jit(0.7))} ` +
        `${this.X(c[0] + this.jit(0.5))} ${this.Y(c[1] + this.jit(0.5))}`
    }
    this.push(d, w)
  }

  rect(x: number, y: number, w: number, h: number, t = 2) {
    this.line(x, y, x + w, y, t)
    this.line(x + w, y, x + w, y + h, t)
    this.line(x + w, y + h, x, y + h, t)
    this.line(x, y + h, x, y, t)
  }

  text(t: string, x: number, y: number, size: number, ls = 0) {
    this.labels.push({
      t,
      x: +this.X(x),
      y: +this.Y(y),
      size: size * this.f.k,
      ls: ls * this.f.k,
      grp: this.grp,
    })
  }
}