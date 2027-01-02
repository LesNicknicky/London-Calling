import { flushSync } from "react-dom"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"
import { Pen, TAU } from "@/components/landing/pen"
import { Sketch } from "@/components/landing/Sketch"

// drawn with the same pen as the rest of the site, once
const draw = (paint: (p: Pen) => void) => {
  const pen = new Pen(7, { ox: 0, oy: 0, k: 1 }, 0.2)
  paint(pen)
  return pen
}
const SUN = draw((p) => {
  p.arc(20, 20, 7.5, 7.5, 0, TAU, 3.2)
  for (let i = 0; i < 8; i++) {
    const a = (i * TAU) / 8
    const x = Math.cos(a),
      y = Math.sin(a)
    p.line(20 + x * 13, 20 + y * 13, 20 + x * 17, 20 + y * 17, 3.2)
  }
})
const MOON = draw((p) => {
  p.arc(20, 20, 14, 14, 0.3, 4.56, 3.2) // outer edge
  p.arc(27, 14, 12, 12, 1.01, 3.85, 3.2) // inner bite
})

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)

  function toggle() {
    const next = dark ? "light" : "dark"
    if (!document.startViewTransition) return setTheme(next)

    document
      .startViewTransition(() => {
        flushSync(() => setTheme(next))
        document.documentElement.classList.toggle("dark", next === "dark")
      })
      .ready.then(() => {
        const root = document.documentElement
        // the wobble
        root.animate(
          { translate: ["0", "-14px 0", "12px 0", "-9px 0", "6px 0", "0"] },
          { duration: 400, pseudoElement: "::view-transition-old(root)" }
        )
        // the gatecrash
        root.animate(
          {
            clipPath: [
              "polygon(50% 0, 54% 25%, 47% 50%, 54% 75%, 50% 100%, 50% 100%, 54% 75%, 47% 50%, 54% 25%, 50% 0)",
              "polygon(130% 0, 115% 25%, 130% 50%, 115% 75%, 130% 100%, -30% 100%, -15% 75%, -30% 50%, -15% 25%, -30% 0)",
            ],
          },
          {
            duration: 700,
            delay: 350,
            fill: "backwards",
            easing: "cubic-bezier(0.8, 0, 0.2, 1)",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      })
  }

  return (
    <Button
      variant="outline"
      size="icon"
      className={className}
      aria-label="Toggle theme"
      onClick={toggle}
    >
      <svg
        viewBox="0 0 40 40"
        aria-hidden="true"
        className="size-8 dark:text-(--gold)"
      >
        <Sketch pen={dark ? SUN : MOON} />
      </svg>
    </Button>
  )
}