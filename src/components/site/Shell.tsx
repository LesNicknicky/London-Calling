import { useLayoutEffect, useRef, type ReactNode } from "react"
import { LondonNight } from "./LondonNight"
import { Navbar, type Page } from "./Navbar"
import { Tile } from "./Tile"
import { useShellMotion } from "./useShellMotion"
import { LABELS } from "./labels"

const SIDE =
  "sticky top-24 hidden h-[calc(100svh-7rem)] grid-rows-[120px_1fr_1fr] gap-2 self-start lg:grid"

export function Shell({
  current,
  children,
}: {
  current: Page
  children: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [current])
  useShellMotion(ref, current)

  return (
    <div ref={ref} className="min-h-svh overflow-x-clip bg-hm-blue px-2 pb-2">
      <div className="sticky top-0 z-30 mx-auto max-w-6xl bg-hm-blue py-2 2xl:max-w-[96rem]">
        <Navbar current={current} />
      </div>

      <div className="mx-auto grid max-w-6xl gap-2 lg:grid-cols-[130px_1fr_130px] 2xl:max-w-[96rem] 2xl:grid-cols-[170px_1fr_170px]">
        <aside className={SIDE}>
          <Tile icon="arch" />
          <Tile icon="tier" />
          <Tile icon="jack" red />
        </aside>

        <main className="hm-in min-w-0 bg-paper font-ui text-foreground">
          <h1
            aria-label={LABELS[current]}
            className="overflow-hidden px-6 py-1 text-center font-display text-5xl tracking-wide text-hm-blue md:text-6xl dark:text-white"
          >
            {LABELS[current].split("").map((c, i) => (
              <span
                key={`${current}-${i}`}
                aria-hidden="true"
                className="ch inline-block"
              >
                {c === " " ? "\u00a0" : c}
              </span>
            ))}
          </h1>
          <div className="stripe h-2 origin-left bg-hm-blue" />
          <div className="stripe mt-1 h-1 origin-right bg-hm-red" />
          <div key={current} className="page-body bg-hm-blue pt-2">
            {children}
          </div>
        </main>

        <aside className={SIDE}>
          <Tile icon="phone" />
          <Tile icon="ben" />
          <Tile icon="umbrella" red />
        </aside>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      >
        {["bg-hm-red", "bg-white", "bg-hm-blue"].map((c) => (
          <div key={c} className={`sweep absolute inset-0 ${c}`} />
        ))}
      </div>

      <LondonNight />
    </div>
  )
} 