import { useMemo, useState } from "react"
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
            <line className="hand-h" x1="45" y1="84" x2="45" y2="77" strokeWidth="2.4" />
            <line className="hand-m" x1="45" y1="84" x2="45" y2="73" strokeWidth="1.8" />
          </g>
        )}
      </g>
    </svg>
  )
}

// the night-time costume, one per side tile
function Outfit({ icon }: { icon: IconKey }) {
  return (
    <svg viewBox="0 0 40 40" className="outfit">
      {icon === "ben" ? (
        <>
          <path d="M20 0V11" stroke="#fff" strokeWidth="2" />
          <circle cx="20" cy="24" r="13" fill="#e6ffff" />
          <path d="M8 20H32M8 28H32M15 12V36M25 12V36" stroke="#0b6e72" />
        </>
      ) : icon === "phone" ? (
        <path
          d="M10 28C-4 18 4 8 10 15C16 8 24 18 10 28ZM30 28C16 18 24 8 30 15C36 8 44 18 30 28ZM15 17H25"
          fill="#ff4d5a"
          stroke="#fff"
          strokeWidth="1.5"
        />
      ) : icon === "tier" ? (
        <>
          <path d="M20 20L3 9V31ZM20 20L37 9V31Z" fill="#ff4d5a" />
          <circle cx="20" cy="20" r="5" fill="#fff" />
        </>
      ) : (
        <path
          d="M20 3L24 16L37 20L24 24L20 37L16 24L3 20L16 16Z"
          fill="#ffe27a"
        />
      )}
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
          "fill absolute inset-0 [clip-path:inset(100%_0_0_0)]",
          red ? "bg-hm-blue" : "bg-hm-red"
        )}
      />
      {red && <div className="inner absolute inset-2 border-4 border-white" />}
      <div className="pose absolute inset-4" data-pose={pose}>
        <Doodle icon={icon} className="art size-full" />
        <Outfit icon={icon} />
      </div>
    </div>
  )
}