import { Doodle } from "@/components/site/Tile"

const LIGHTS = Array.from({ length: 18 }, (_, i) => ({
  left: `${(i * 43) % 97}%`,
  top: `${(i * 29) % 91}%`,
  animationDelay: `-${(i * 0.37) % 2.8}s`,
}))

export function LondonNight() {
  return (
    <div aria-hidden="true" className="london-night pointer-events-none hidden dark:block">
      <div className="fixed inset-0 z-20 overflow-hidden">
        {LIGHTS.map((style, i) => (
          <span key={i} className="star spark" style={style} />
        ))}
      </div>
      {/* a normal block at the end of the page, so it can't cover anything */}
      <div className="relative -mx-2 mt-2 -mb-2 h-32 overflow-hidden bg-(--night)">
        <div className="night-bus absolute bottom-0 left-0 text-(--gold)">
          <span className="headlight" />
          <Doodle icon="busSide" className="h-28 w-40" />
        </div>
      </div>
    </div>
  )
}