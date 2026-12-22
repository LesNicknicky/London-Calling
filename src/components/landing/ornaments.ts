import { PI, type Pen } from "./pen"

type Pt = [number, number]
const ring = (p: Pen, cx: number, cy: number, r: number) =>
  p.curve(
    Array.from({ length: 10 }, (_, i): Pt => [
      cx + Math.cos((i * PI) / 5) * r,
      cy + Math.sin((i * PI) / 5) * r,
    ]),
    1.5,
    true
  )

const arch = (p: Pen) => {
  ;[1, -1].forEach((s) => {
    const x = (d: number) => 50 - s * d
    p.curve([
      [x(38), 174],
      [x(38), 76],
      [x(38), 76],
      [x(28), 40],
      [50, 6],
      [50, 6],
    ])
    p.curve(
      [
        [x(31), 170],
        [x(31), 80],
        [x(22), 48],
        [50, 18],
        [50, 18],
      ],
      1.2
    )
  })
  p.line(6, 174, 94, 174)
  p.line(6, 179, 94, 179)
  ring(p, 50, 60, 19)
  p.group("rose")
  ring(p, 50, 60, 4)
  for (let i = 0; i < 8; i++) {
    const at = (a: number, r: number): Pt => [
      50 + Math.cos(a) * r,
      60 + Math.sin(a) * r,
    ]
    const a = (i * PI) / 4
    p.curve([at(a, 5), at(a + 0.3, 12), at(a, 17), at(a - 0.3, 12)], 1.2, true)
  }
  p.group()
  ;[22, 53].forEach((x) => {
    p.curve(
      [
        [x, 170],
        [x, 106],
        [x, 106],
        [x + 12.5, 88],
        [x + 12.5, 88],
        [x + 25, 106],
        [x + 25, 106],
        [x + 25, 170],
      ],
      1.5
    )
    p.line(x + 12.5, 104, x + 12.5, 170, 1)
    p.line(x, 132, x + 25, 132, 1)
  })
}

const tier = (p: Pen) => {
  ;(
    [
      [36, 34, 28, 22],
      [27, 56, 46, 26],
      [17, 82, 66, 30],
    ] as const
  ).forEach(([x, y, w, h]) => {
    p.rect(x, y, w, h)
    const n = Math.round(w / 11) * 2
    p.curve(
      Array.from({ length: n + 1 }, (_, i): Pt => [
        x + (i * w) / n,
        y + 5 + (i % 2) * 6,
      ]),
      1.3
    )
  })
  p.curve([
    [10, 112],
    [50, 118],
    [90, 112],
  ])
  p.line(45, 118, 42, 132)
  p.line(55, 118, 58, 132)
  p.curve([
    [28, 135],
    [50, 130],
    [72, 135],
  ])
  p.group("heart")
  p.curve([
    [50, 32],
    [50, 32],
    [41, 23],
    [42, 16],
    [47, 15],
    [50, 20],
    [53, 15],
    [58, 16],
    [59, 23],
    [50, 32],
  ])
}

const car = (p: Pen) => {
  p.curve([
    [18, 74],
    [18, 56],
    [30, 50],
    [58, 48],
    [70, 24],
    [96, 20],
    [120, 24],
    [130, 46],
    [164, 52],
    [176, 62],
    [175, 74],
  ])
  p.line(68, 76, 122, 76)
  p.line(99, 48, 99, 74, 1.2)
  p.curve(
    [
      [72, 45],
      [78, 29],
      [95, 26],
      [95, 45],
      [95, 45],
      [72, 45],
    ],
    1.4
  )
  p.curve(
    [
      [103, 45],
      [103, 26],
      [117, 29],
      [124, 45],
      [124, 45],
      [103, 45],
    ],
    1.4
  )
  p.text("JUST SHIPPED", 43, 60, 7, 0.5)
  ring(p, 172, 59, 4)
  ;[48, 142].forEach((x, i) => {
    p.curve([
      [x - 20, 78],
      [x - 14, 64],
      [x, 60],
      [x + 14, 64],
      [x + 20, 78],
    ])
    ring(p, x, 78, 13)
    p.group(`spin ${i ? "b" : "a"}`)
    p.line(x - 12, 78, x + 12, 78, 1.2)
    p.line(x, 66, x, 90, 1.2)
    p.group()
  })
  p.group("cans")
  p.line(18, 72, 5, 86, 1)
  p.line(20, 76, 13, 90, 1)
  p.rect(1, 86, 7, 9, 1.3)
  p.rect(10, 90, 7, 9, 1.3)
}

export const ORNAMENTS = {
  arch: { w: 100, h: 180, draw: arch },
  tier: { w: 100, h: 140, draw: tier },
  car: { w: 190, h: 100, draw: car },
}
