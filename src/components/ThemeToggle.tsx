import { flushSync } from "react-dom"
import type { MouseEvent } from "react"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

export function ThemeToggle({ className }: { className?: string }) {
  const { theme, setTheme } = useTheme()
  const dark =
    theme === "dark" ||
    (theme === "system" && matchMedia("(prefers-color-scheme: dark)").matches)

  function toggle({ clientX: x, clientY: y }: MouseEvent) {
    const next = dark ? "light" : "dark"
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches
    if (!document.startViewTransition || calm) return setTheme(next)

    const radius = Math.hypot(
      Math.max(x, innerWidth - x),
      Math.max(y, innerHeight - y)
    )
    document
      .startViewTransition(() => {
        flushSync(() => setTheme(next))
        document.documentElement.classList.toggle("dark", next === "dark")
      })
      .ready.then(() =>
        document.documentElement.animate(
          {
            clipPath: [
              `circle(0px at ${x}px ${y}px)`,
              `circle(${radius}px at ${x}px ${y}px)`,
            ],
          },
          {
            duration: 700,
            easing: "ease-in-out",
            pseudoElement: "::view-transition-new(root)",
          }
        )
      )
  }

  return (
    <Button
      variant="outline"
      size="icon"
      className={className}
      aria-label="Toggle theme"
      onClick={toggle}
    >
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}
