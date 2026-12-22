import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"
import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ThemeToggle"

export type Page = "about" | "projects" | "certs" | "contact"
const LINKS = ["home", "about", "projects", "certs", "contact"]
const ROW = "grid grid-cols-5 md:flex"
const CELL =
  "flex flex-1 items-center justify-center border-l-4 py-3 font-display text-lg tracking-[0.2em] first:border-l-0 md:text-2xl"

export function Navbar({ current }: { current: Page }) {
  const ref = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    const el = ref.current!
    const ribbon = el.querySelector(".ribbon")!
    const links = Array.from(el.querySelectorAll("a"))
    const active = links.find((a) => a.dataset.id === current)!
    const move = (a: HTMLAnchorElement, duration = 0.8) =>
      gsap.to(ribbon, {
        clipPath: `inset(4px ${el.clientWidth - a.offsetLeft - a.offsetWidth + 4}px 4px ${a.offsetLeft + a.clientLeft + 4}px)`,
        duration,
        ease: "expo.out",
        overwrite: true,
      })
    const back = () => move(active)
    const offs = links.map((a) => {
      const go = () => move(a)
      a.addEventListener("pointerenter", go)
      a.addEventListener("focus", go)
      return () => {
        a.removeEventListener("pointerenter", go)
        a.removeEventListener("focus", go)
      }
    })
    el.addEventListener("pointerleave", back)
    const resize = () => move(active, 0)
    window.addEventListener("resize", resize)
    back()
    return () => {
      offs.forEach((f) => f())
      el.removeEventListener("pointerleave", back)
      window.removeEventListener("resize", resize)
    }
  }, [current])

  return (
    <header className="flex flex-wrap gap-2 md:grid md:grid-cols-[170px_1fr_170px]">
      <a href="#home" className="hm-in flex flex-1 items-center justify-center whitespace-nowrap bg-paper px-2 py-2 font-display text-3xl tracking-wide text-hm-red md:text-2xl">
        RAHIEM REYEL
      </a>
      <nav
        ref={ref}
        aria-label="Main"
        className="hm-in relative order-last w-full bg-paper md:order-0 md:w-auto md:flex-1"
      >
        <div className={cn(ROW, "h-full")}>
          {LINKS.map((id) => (
            <a
              key={id}
              data-id={id}
              href={`#${id}`}
              aria-current={id === current ? "page" : undefined}
              className={cn(
                CELL,
                "border-hm-blue text-hm-blue dark:text-white"
              )}
            >
              {id.toUpperCase()}
            </a>
          ))}
        </div>
        {/* a red copy of the row, clipped to the marker, so text is never white on white */}
        <div
          aria-hidden="true"
          className={cn(
            ROW,
            "ribbon pointer-events-none absolute inset-0 bg-hm-red text-white [clip-path:inset(4px_9999px_4px_0px)]"
          )}
        >
          {LINKS.map((id) => (
            <span key={id} className={cn(CELL, "border-transparent")}>
              {id.toUpperCase()}
            </span>
          ))}
        </div>
      </nav>
      <div className="hm-in flex bg-paper">
        <ThemeToggle className="h-full min-h-12 w-14 md:w-full rounded-none border-0 bg-paper text-hm-blue dark:bg-paper dark:text-white" />
      </div>
    </header>
  )
}
