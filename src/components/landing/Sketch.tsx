import { memo } from "react"
import { cn } from "@/lib/utils"
import type { Pen } from "./pen"

export const Sketch = memo(function Sketch({ pen }: { pen: Pen }) {
  const names = [
    "",
    ...new Set(
      [...pen.strokes, ...pen.labels].map((s) => s.grp).filter(Boolean)
    ),
  ]
  return (
    <>
      {names.map((name) => {
        const content = (
          <>
            {pen.strokes
              .filter((s) => s.grp === name)
              .map((s, i) => (
                <path key={i} d={s.d} strokeWidth={s.w} className="sk" />
              ))}
            {pen.labels
              .filter((l) => l.grp === name)
              .map((l, i) => (
                <text
                  key={i}
                  x={l.x}
                  y={l.y}
                  fontSize={l.size}
                  letterSpacing={l.ls}
                  textAnchor="middle"
                  className="lbl"
                >
                  {l.t}
                </text>
              ))}
          </>
        )
        return name ? (
          <g key={name} className={cn("grp", name)}>
            {content}
          </g>
        ) : (
          <g key="loose">{content}</g>
        )
      })}
    </>
  )
})
