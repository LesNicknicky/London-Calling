import { PI, TAU, type Pen } from "./pen"
import { LONDON } from "./londonIcons"
import { ORNAMENTS } from "./ornaments"

export type Draw = (p: Pen) => void

const tea: Draw = (p) => {
  const cx = 50
  p.group("steam")
  p.line(cx - 14, 8, cx - 24, 19, 1.6)
  p.line(cx - 24, 19, cx - 14, 30, 1.6)
  p.line(cx + 3, 8, cx - 4, 31, 1.6)
  p.line(cx + 14, 8, cx + 24, 19, 1.6)
  p.line(cx + 24, 19, cx + 14, 30, 1.6)
  p.group()
  p.arc(cx, 48, 20, 16, 0, PI)
  p.line(cx - 20, 48, cx + 20, 48)
  p.arc(cx + 21, 52, 7, 7, -1.3, 1.3)
  p.arc(cx, 66, 32, 6, 0, PI)
  p.line(cx - 9, 54, cx - 5, 60, 1.2)
  p.line(cx + 1, 53, cx + 5, 59, 1.2)
  p.arc(cx - 4, 112, 28, 24, 0, TAU)
  p.arc(cx - 3, 88, 11, 6, PI, TAU)
  p.line(cx - 14, 88, cx + 8, 88)
  p.arc(cx - 3, 80, 3, 3, 0, TAU)
  p.line(cx + 22, 106, cx + 38, 92)
  p.line(cx + 26, 114, cx + 41, 98)
  p.arc(cx - 34, 110, 8, 14, PI / 2, (3 * PI) / 2)
  for (let i = 0; i < 6; i++)
    p.line(cx - 22 + i * 7, 102, cx - 14 + i * 7, 120, 1.2)
  p.line(cx - 22, 137, cx + 14, 137)
}

const busFront: Draw = (p) => {
  const bx = 18,
    bw = 84,
    by = 26,
    bh = 98,
    hw = 30,
    cx = 60
  p.rect(bx + 10, 6, bw - 20, 14, 1.5)
  p.text("UI/UX", cx, 17, 13, 1)
  p.rect(bx, by, bw, bh)
  p.rect(bx + 8, by + 8, hw, 22, 1.5)
  p.rect(bx + 16 + hw, by + 8, hw, 22, 1.5)
  p.line(bx, by + 36, bx + bw, by + 36)
  p.rect(bx + 8, by + 42, bw - 16, 26, 1.5)
  for (let i = 12; i < bw - 12; i += 7)
    p.line(bx + i, by + 45, bx + i - 4, by + 65, 1)
  p.line(bx + 12, by + 66, cx - 4, by + 50, 1.4)
  p.line(bx + bw - 12, by + 66, cx + 4, by + 50, 1.4)
  p.arc(bx + 14, by + 84, 6, 6, 0, TAU)
  p.arc(bx + bw - 14, by + 84, 6, 6, 0, TAU)
  p.rect(cx - 11, by + 78, 22, 10, 1.3)
  p.line(bx + 30, by + 72, bx + bw - 30, by + 72, 1.4)
  p.line(bx + 30, by + 93, bx + bw - 30, by + 93, 1.4)
  p.line(bx - 4, by + bh, bx + bw + 4, by + bh)
  p.line(bx - 7, by + 38, bx - 7, by + 54, 1.6)
  p.line(bx + bw + 7, by + 38, bx + bw + 7, by + 54, 1.6)
}

const bridge: Draw = (p) => {
  const w = 210,
    h = 150,
    a = 48,
    b = w - 48,
    cx = w / 2
  ;[a, b].forEach((t) => {
    p.line(t - 14, 30, t - 14, h - 16)
    p.line(t + 14, 30, t + 14, h - 16)
    p.line(t - 14, 30, t, 12)
    p.line(t + 14, 30, t, 12)
    p.line(t, 12, t, 4, 1.6)
    p.line(t, 4, t + 8, 7, 1.4)
    p.line(t + 8, 7, t, 10, 1.4)
    for (let k = -11; k <= 11; k += 4.4)
      p.line(t + k, 44, t + k, h - 24 - p.rand() * 8, 1.3)
  })
  p.line(a + 14, h - 44, b - 14, h - 44)
  p.line(a + 14, 46, b - 14, 46)
  p.arc(cx, 46, (b - a) / 2 - 14, 20, 0, PI)
  p.line(8, h - 24, a - 14, h - 44)
  p.line(b + 14, h - 44, w - 8, h - 24)
  p.group("wifi")
  for (let i = 1; i < 4; i++) p.arc(cx, 38, i * 6, i * 6, -2.36, -0.78, 1.8)
  p.arc(cx, 38, 1.6, 1.6, 0, TAU, 2.2)
  p.group()
  for (let k = 0; k < 5; k++) p.arc(26 + k * 40, h - 6, 14, 3, 0, PI, 1.2)
}

const ben: Draw = (p) => {
  const cx = 45,
    h = 150
  p.line(cx - 22, 62, cx - 22, h - 12)
  p.line(cx + 22, 62, cx + 22, h - 12)
  p.line(cx - 22, 62, cx, 20)
  p.line(cx + 22, 62, cx, 20)
  p.line(cx, 20, cx, 8)
  p.line(cx - 32, h - 12, cx + 32, h - 12)
  p.arc(cx, 84, 15, 15, 0, TAU)
  for (let i = 0; i < 12; i++) {
    const a = (i * PI) / 6
    p.line(
      cx + Math.cos(a) * 11,
      84 + Math.sin(a) * 11,
      cx + Math.cos(a) * 14,
      84 + Math.sin(a) * 14,
      1.2
    )
  }
  // clock hands are live SVG in LondonCover (they show real London time)
  p.line(cx - 10, 106, cx - 10, h - 30, 1.5)
  p.line(cx + 10, 106, cx + 10, h - 30, 1.5)
  for (let i = -17; i <= 17; i += 4.4)
    p.line(cx + i, 112, cx + i, h - 18 - p.rand() * 8, 1.2)
  p.group("cursor")
  const pts = [
    [16, 8],
    [16, 30],
    [21, 25],
    [25, 34],
    [28, 33],
    [24, 24],
    [31, 23],
    [16, 8],
  ]
  for (let i = 0; i < 7; i++)
    p.line(cx + pts[i][0], pts[i][1], cx + pts[i + 1][0], pts[i + 1][1], 1.6)
}

const phone: Draw = (p) => {
  const bw = 48,
    bx = 40,
    h = 150
  p.line(bx, 34, bx, h - 14)
  p.line(bx + bw, 34, bx + bw, h - 14)
  p.arc(bx + bw / 2, 34, bw / 2, 14, PI, TAU)
  p.arc(bx + bw / 2, 20, 10, 6, PI, TAU, 1.6)
  p.line(bx + bw / 2 - 10, 20, bx + bw / 2 + 10, 20, 1.4)
  p.line(bx - 6, h - 14, bx + bw + 6, h - 14)
  p.line(bx + bw / 2, 44, bx + bw / 2, 104)
  p.line(bx + 8, 44, bx + 8, 104)
  p.line(bx + bw - 8, 44, bx + bw - 8, 104)
  for (let i = 0; i < 5; i++)
    p.line(bx + 8, 44 + i * 15, bx + bw - 8, 44 + i * 15, 1.6)
  p.group("bubble")
  p.rect(3, 16, 34, 18, 1.5)
  p.line(14, 34, 12, 42, 1.5)
  p.line(12, 42, 22, 34, 1.5)
  p.text("Hello?", 20, 30, 14, 0.5)
}

const busSide: Draw = (p) => {
  const w = 190,
    h = 140,
    bx = 14,
    bw = w - 28,
    by = 22,
    bh = h - 54,
    ww = (bw - 16) / 6
  p.rect(bx, by, bw, bh)
  p.line(bx, by + bh * 0.5, bx + bw, by + bh * 0.5)
  for (let i = 0; i < 6; i++) {
    const wx = bx + 8 + i * ww,
      wh = bh * 0.5 - 16
    p.rect(wx, by + 8, ww - 7, wh, 1.6)
    p.rect(wx, by + bh * 0.5 + 8, ww - 7, bh * 0.5 - 20, 1.6)
    if (i !== 1 && i !== 4) {
      // passengers
      p.group(`head h${i}`)
      p.arc(wx + (ww - 7) / 2, by + 8 + wh * 0.45, 3.4, 3.4, 0, TAU, 1.4)
      p.arc(wx + (ww - 7) / 2, by + 8 + wh, 6, 5, PI, TAU, 1.4)
      p.group()
    }
  }
  p.line(bx + bw - 30, by + bh * 0.5, bx + bw - 30, by + bh, 1.4)
  p.arc(44, by + bh + 4, 11, 11, 0, TAU)
  p.arc(w - 44, by + bh + 4, 11, 11, 0, TAU)
  p.arc(44, by + bh + 4, 16, 16, PI, TAU, 1.4)
  p.arc(w - 44, by + bh + 4, 16, 16, PI, TAU, 1.4)
  p.line(bx + bw + 6, by + bh * 0.7, bx + bw + 6, by + bh, 1.6)
}

const jack: Draw = (p) => {
  const w = 100,
    h = 66,
    cx = 50
  p.rect(10, 8, w - 20, h - 16)
  p.line(10, 8, w - 10, h - 8, 1.6)
  p.line(w - 10, 8, 10, h - 8, 1.6)
  p.line(10, h / 2 - 5, w - 10, h / 2 - 5, 1.6)
  p.line(10, h / 2 + 5, w - 10, h / 2 + 5, 1.6)
  p.line(cx - 5, 8, cx - 5, h - 8, 1.6)
  p.line(cx + 5, 8, cx + 5, h - 8, 1.6)
  for (let k = 14; k < w - 14; k += 8) {
    p.line(k, 3, k + 3, 3, 1)
    p.line(k, h - 3, k + 3, h - 3, 1)
  }
}

const umbrella: Draw = (p) => {
  const h = 64,
    cx = 44,
    cy = 30
  p.arc(cx, cy, 28, 24, PI, TAU)
  for (let i = 0; i < 3; i++) p.arc(cx - 18.7 + i * 18.7, cy, 9.3, 6, 0, PI)
  p.line(cx, cy - 24, cx - 12, cy, 1.4)
  p.line(cx, cy - 24, cx + 12, cy, 1.4)
  p.line(cx, cy + 4, cx, cy + 22)
  p.arc(cx - 6, cy + 22, 6, 6, 0, PI)
  p.group("rain")
  ;(
    [
      [34, -18],
      [42, -6],
      [32, 6],
      [-40, -12],
    ] as const
  ).forEach(([dx, dy]) =>
    p.line(cx + dx, cy + dy, cx + dx - 3, cy + dy + 7, 1.4)
  )
  p.group()
  p.arc(cx + 22, h - 6, 15, 3, 0, TAU, 1.2)
  p.arc(cx + 22, h - 6, 8, 1.6, 0, TAU, 1)
}

const eye: Draw = (p) => {
  const cx = 85,
    cy = 58,
    h = 140
  p.group("wheel")
  p.arc(cx, cy, 42, 42, 0, TAU)
  p.arc(cx, cy, 37, 37, 0, TAU, 1.4)
  p.arc(cx, cy, 7, 7, 0, TAU)
  for (let i = 0; i < 16; i++) {
    const a = (i * PI) / 8
    p.line(cx, cy, cx + Math.cos(a) * 37, cy + Math.sin(a) * 37, 1)
    p.rect(cx + Math.cos(a) * 47 - 3.5, cy + Math.sin(a) * 47 - 3, 7, 6, 1.3)
  }
  p.group()
  p.line(cx - 3, cy + 7, cx - 30, h - 12)
  p.line(cx + 3, cy + 7, cx + 30, h - 12)
  p.line(cx - 18, 100, cx + 18, 100, 1.6)
  p.line(cx - 44, h - 12, cx + 44, h - 12)
  for (let i = 0; i < 9; i++)
    p.line(cx - 40 + i * 10, h - 12, cx - 44 + i * 10, h - 6, 1.2)
}

export const ICONS = {
  ...LONDON,
  ...ORNAMENTS,
  tea: { w: 100, h: 150, draw: tea },
  bus: { w: 120, h: 150, draw: busFront },
  bridge: { w: 210, h: 150, draw: bridge },
  ben: { w: 90, h: 150, draw: ben },
  phone: { w: 100, h: 150, draw: phone },
  busSide: { w: 190, h: 140, draw: busSide },
  jack: { w: 100, h: 66, draw: jack },
  umbrella: { w: 100, h: 64, draw: umbrella },
  eye: { w: 170, h: 140, draw: eye },
} satisfies Record<string, { w: number; h: number; draw: Draw }>

export type IconKey = keyof typeof ICONS

/* ---- doodles that live in the title band (absolute coordinates) ---- */
export const ROUNDEL = { x: 476, y: 206 }

export const laptop = (p: Pen, cx: number, cy: number) => {
  p.rect(cx - 48, cy - 46, 96, 62, 2)
  p.rect(cx - 42, cy - 40, 84, 50, 1.2)
  p.text("</>", cx - 6, cy - 4, 34, 2)
  p.group("caret")
  p.line(cx + 29, cy - 2, cx + 39, cy - 2, 2.4)
  p.group()
  p.line(cx - 64, cy + 24, cx + 64, cy + 24, 2.2)
  p.line(cx - 64, cy + 24, cx - 52, cy + 16, 1.8)
  p.line(cx + 64, cy + 24, cx + 52, cy + 16, 1.8)
  p.line(cx - 12, cy + 20, cx + 12, cy + 20, 1.4)
  p.rect(cx + 80, cy - 2, 24, 26, 1.8)
  p.arc(cx + 106, cy + 10, 7, 8, -1.4, 1.4, 1.8)
  p.group("mugsteam")
  p.line(cx + 88, cy - 6, cx + 84, cy - 16, 1.4)
  p.line(cx + 98, cy - 6, cx + 102, cy - 16, 1.4)
  p.group()
  for (let i = 0; i < 3; i++)
    p.line(cx + 84 + i * 8, cy + 4, cx + 86 + i * 8, cy + 20, 1)
}

export const roundel = (p: Pen, cx: number, cy: number) => {
  p.group("ring")
  p.arc(cx, cy, 36, 36, 0, TAU, 2.4)
  p.arc(cx, cy, 30, 30, 0, TAU, 1.4)
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4 + 0.4
    p.line(
      cx + Math.cos(a) * 42,
      cy + Math.sin(a) * 42,
      cx + Math.cos(a) * 47,
      cy + Math.sin(a) * 47,
      1.2
    )
  }
  p.group()
  p.rect(cx - 50, cy - 9, 100, 18, 2)
  p.text("PORTFOLIO", cx, cy + 5, 15, 2)
}

export const penTool = (p: Pen, cx: number, cy: number) => {
  p.line(cx, cy - 40, cx + 20, cy - 8, 2)
  p.line(cx + 20, cy - 8, cx, cy + 40, 2)
  p.line(cx, cy + 40, cx - 20, cy - 8, 2)
  p.line(cx - 20, cy - 8, cx, cy - 40, 2)
  p.line(cx, cy - 8, cx, cy + 34, 1.4)
  p.arc(cx, cy - 8, 4, 4, 0, TAU, 1.6)
  p.line(cx - 26, cy + 52, cx + 26, cy + 52, 1.6)
  p.arc(cx, cy + 60, 5, 5, 0, TAU, 1.6)
  p.line(cx - 26, cy + 60, cx - 8, cy + 60, 1.4)
  p.line(cx + 8, cy + 60, cx + 26, cy + 60, 1.4)
}
