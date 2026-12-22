import { useLayoutEffect, useRef, useState } from "react"

export type TitleLayout = { a: number[]; b: number[]; w: number }

export function useTitleLayout(width: number) {
  const aRef = useRef<SVGTextElement>(null)
  const bRef = useRef<SVGTextElement>(null)
  const [layout, setLayout] = useState<TitleLayout | null>(null)

  useLayoutEffect(() => {
    let alive = true
    const xs = (t: SVGTextElement) =>
      Array.from(
        { length: t.getNumberOfChars() },
        (_, i) => t.getExtentOfChar(i).x
      )

    ;(async () => {
      try {
        await document.fonts.load('160px "League Gothic"')
        await document.fonts.ready
      } catch {
        /* use whatever font rendered */
      }
      if (alive && aRef.current && bRef.current)
        setLayout({ a: xs(aRef.current), b: xs(bRef.current), w: width })
    })()

    return () => {
      alive = false
    }
  }, [width])

  return { aRef, bRef, layout }
}
