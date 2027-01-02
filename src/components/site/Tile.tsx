import { useState } from "react"
import { cn } from "@/lib/utils"
import { ICONS, type IconKey } from "@/components/landing/icons"
import { Pen } from "@/components/landing/pen"
import { Sketch } from "@/components/landing/Sketch"

function build(icon: IconKey) {
  const { w, h, draw } = ICONS[icon]
  const pen = new Pen(icon.length * 977, { ox: 0, oy: 0, k: 1 }, 0.2)
  draw(pen)
  return { pen, w, h }
}
// a drawing never changes, so every copy of an icon can share it
const drawn = new Map<IconKey, ReturnType<typeof build>>()

export function Doodle({
  icon,
  className,
}: {
  icon: IconKey
  className?: string
}) {
  let art = drawn.get(icon)
  if (!art) drawn.set(icon, (art = build(icon)))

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
            <line className="hand-h" x1="45" y1="84" x2="45" y2="77" strokeWidth="2.4" />
            <line className="hand-m" x1="45" y1="84" x2="45" y2="73" strokeWidth="1.8" />
          </g>
        )}
      </g>
    </svg>
  )
}

export function Tile({ icon, red }: { icon: IconKey; red?: boolean }) {
  const [pose, setPose] = useState(0)

  return (
    <div
      aria-hidden="true"
      data-red={red ? "" : undefined}
      onClick={() => setPose((p) => (p + 1) % 4)}
      className="tile hm hm-in relative min-h-0 min-w-0 cursor-pointer overflow-hidden bg-paper text-hm-red data-red:bg-hm-red data-red:text-white"
    >
      <div
        className={cn(
          "fill absolute inset-0",
          red ? "bg-hm-blue" : "bg-hm-red"
        )}
      />
      {red && <div className="inner absolute inset-2 border-4 border-white" />}
      <div className="pose absolute inset-4" data-pose={pose}>
        <Doodle icon={icon} className="art size-full" />
      </div>
    </div>
  )
}