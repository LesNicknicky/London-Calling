import { useRef, type ReactNode } from "react"
import { Navbar, type Page } from "./Navbar"
import { Tile } from "./Tile"
import { useShellMotion } from "./useShellMotion"
import { LABELS } from "./labels"

const PETALS = ["text-hm-red", "text-[#ff9fb5]", "text-hm-red/50"]

export function Shell({
  current,
  children,
}: {
  current: Page
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useShellMotion(ref, current)

  return (
    <div ref={ref} className="flex h-svh flex-col gap-2 overflow-hidden bg-hm-blue p-2">
      <Navbar current={current} />

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-2 md:grid-cols-[170px_1fr_170px]">
        <aside className="hidden min-h-0 grid-rows-[120px_1fr_1fr] gap-2 md:grid">
          <Tile icon="arch" />
          <Tile icon="tier" />
          <Tile icon="jack" red />
        </aside>

        <main className="hm-in flex min-h-0 flex-col bg-paper font-ui text-foreground">
          <h1
            aria-label={LABELS[current]}
            className="shrink-0 overflow-hidden px-6 py-1 text-center font-display text-6xl tracking-wide text-hm-blue md:text-8xl dark:text-white"
          >
            {LABELS[current].split("").map((c, i) => (
              <span key={`${current}-${i}`} aria-hidden="true" className="ch inline-block">
                {c === " " ? "\u00a0" : c}
              </span>
            ))}
          </h1>
          <div className="stripe h-2 shrink-0 origin-left bg-hm-blue" />
          <div className="stripe mt-1 h-1 shrink-0 origin-right bg-hm-red" />
          <div
            key={current}
            className="page-body min-h-0 flex-1 overflow-y-auto bg-hm-blue pt-2 [container-type:size] [scrollbar-width:none]"
          >
            {children}
          </div>
        </main>

        <aside className="hidden min-h-0 grid-rows-[120px_1fr_1fr] gap-2 md:grid">
          <Tile icon="phone" />
          <Tile icon="ben" />
          <Tile icon="umbrella" red />
        </aside>
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50">
        {["bg-hm-red", "bg-white", "bg-hm-blue"].map((c) => (
          <div key={c} className={`sweep absolute inset-0 ${c}`} />
        ))}
      </div>

      {/* twinkling stars, dark mode only */}
      {Array.from({ length: 14 }, (_, i) => (
        <span
          key={`star-${i}`}
          aria-hidden="true"
          className="star pointer-events-none fixed z-40 hidden text-[#ffd9c2] dark:block"
          style={{
            left: `${(i * 37) % 100}%`,
            top: `${(i * 53) % 90}%`,
            animationDelay: `${(i % 7) * 0.4}s`,
          }}
        >
          {"\u2726"}
        </span>
      ))}

      {/* rising hearts */}
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className={`petal pointer-events-none fixed top-0 left-0 z-40 text-xl ${PETALS[i % 3]}`}
        >
          {"\u2665\uFE0E"}
        </span>
      ))}
    </div>
  )
}