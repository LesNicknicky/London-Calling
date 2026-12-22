import { useMemo } from "react"
import { cn } from "@/lib/utils"
import { ICONS, type IconKey } from "@/components/landing/icons"
import { Pen } from "@/components/landing/pen"
import { Sketch } from "@/components/landing/Sketch"

export function Doodle({
  icon,
  className,
}: {
  icon: IconKey
  className?: string
}) {
  const art = useMemo(() => {
    const { w, h, draw } = ICONS[icon]
    const pen = new Pen(icon.length * 977, { ox: 0, oy: 0, k: 1 })
    draw(pen)
    return { pen, w, h }
  }, [icon])

  return (
    <svg
      viewBox={`0 0 ${art.w} ${art.h}`}
      overflow="visible"
      className={className}
    >
      <g className="float">
        <Sketch pen={art.pen} />
        {icon === "ben" && (
          <g stroke="currentColor" strokeLinecap="round">
            <line
              className="hand-h"
              x1="45"
              y1="84"
              x2="45"
              y2="77"
              strokeWidth="2.4"
            />
            <line
              className="hand-m"
              x1="45"
              y1="84"
              x2="45"
              y2="73"
              strokeWidth="1.8"
            />
          </g>
        )}
      </g>
    </svg>
  )
}

export function Tile({ icon, red }: { icon: IconKey; red?: boolean }) {
  return (
    <div
      aria-hidden="true"
      data-red={red ? "" : undefined}
      className="tile hm hm-in relative min-h-0 min-w-0 cursor-pointer overflow-hidden bg-paper text-hm-red data-red:bg-hm-red data-red:text-white"
    >
      <div
        className={cn(
          "fill absolute inset-0 [clip-path:inset(100%_0_0_0)]",
          red ? "bg-hm-blue" : "bg-hm-red"
        )}
      />
      {red && <div className="inner absolute inset-2 border-4 border-white" />}
      <Doodle
        icon={icon}
        className="art absolute inset-4 h-[calc(100%-2rem)] w-[calc(100%-2rem)]"
      />
    </div>
  )
}
