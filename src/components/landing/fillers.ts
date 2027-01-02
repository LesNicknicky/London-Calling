import { useLayoutEffect, useState, type RefObject } from "react"
import type { LONDON } from "./londonIcons"

type Tone = "blue" | "red"
type From = "left" | "right" | "top" | "bottom"
type Filler = {
  id: string
  x: number
  y: number
  w: number
  h: number
  tone: Tone
  from: From
  icon: keyof typeof LONDON
}

const ORDER: Filler["icon"][] = [
  "cake",
  "postbox",
  "guard",
  "corgi",
  "bowler",
  "cupcake",
  "crown",
  "lamp",
  "dome",
  "cab",
  "chips",
  "books",
]
const ROWS = [
  [10, 120],
  [140, 130],
  [282, 130],
  [422, 118],
]
const G = 10

/** How far the viewBox must grow (per side) to match the screen shape. */
export function useBleed(ref: RefObject<HTMLDivElement | null>) {
  const [bleed, setBleed] = useState<{ ex: number; ey: number } | null>(null)

  useLayoutEffect(() => {
    const el = ref.current!
    const measure = () => {
      const { width, height } = el.getBoundingClientRect()
      if (!width || !height) return
      const r = width / height
      const ex = Math.max(0, Math.round((550 * r - 680) / 2))
      const ey = Math.max(0, Math.round((680 / r - 550) / 2))
      setBleed((p) => (p && p.ex === ex && p.ey === ey ? p : { ex, ey }))
    }
    measure()
    // wait for resizing to settle, since every change rebuilds the cover
    let timer = 0
    const ro = new ResizeObserver(() => {
      clearTimeout(timer)
      timer = window.setTimeout(measure, 150)
    })
    ro.observe(el)
    return () => {
      clearTimeout(timer)
      ro.disconnect()
    }
  }, [ref])

  return bleed
}

export function fillers(ex: number, ey: number): Filler[] {
  const out: Filler[] = []

  const row = (
    x: number,
    y: number,
    w: number,
    h: number,
    n: number,
    from: From,
    red: boolean
  ) => {
    const weights = Array.from({ length: n }, (_, i) =>
      (i + (red ? 1 : 0)) % 2 ? 1.3 : 1
    )
    const unit = (w - G * (n - 1)) / weights.reduce((a, b) => a + b, 0)
    let cx = x
    weights.forEach((wt, i) => {
      const fromCenter = from === "left" ? n - 1 - i : i
      const isRed = fromCenter % 2 ? !red : red
      out.push({
        id: `fill-${out.length}`,
        x: cx,
        y,
        w: wt * unit,
        h,
        from,
        tone: isRed ? "red" : "blue",
        icon: ORDER[out.length % ORDER.length],
      })
      cx += wt * unit + G
    })
  }

  if (ex >= 50) {
    const w = ex - G
    const cells = (i: number) =>
      Math.max(1, Math.round(w / 115) - (i === 1 || i === 2 ? 1 : 0))
    ROWS.forEach(([y, h], i) =>
      row(-ex + G, y, w, h, cells(i), "left", i !== 2)
    )
    ROWS.forEach(([y, h], i) => row(680, y, w, h, cells(i), "right", i === 2))
  }

  if (ey >= 50) {
    const total = ey - G
    const n = Math.max(1, Math.round(total / 135))
    const h = (total - G * (n - 1)) / n
    for (let i = 0; i < n; i++) {
      row(10, -ey + G + i * (h + G), 660, h, i % 2 ? 3 : 4, "top", i % 2 === 0)
      row(10, 550 + i * (h + G), 660, h, i % 2 ? 4 : 3, "bottom", i % 2 === 1)
    }
  }

  return out
}