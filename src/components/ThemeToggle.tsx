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

  function toggle(e: MouseEvent<HTMLElement>) {
    const next = dark ? "light" : "dark"
    if (!document.startViewTransition) return setTheme(next)

    // Start from the button's centre, so keyboard presses work too
    const box = e.currentTarget.getBoundingClientRect()
    const x = box.left + box.width / 2
    const y = box.top + box.height / 2
    const origin = `${x}px ${y}px`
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
              `circle(0px at ${origin})`,
              `circle(${radius}px at ${origin})`,
            ],
            scale: ["1.12", "1"], // the "pop"
            transformOrigin: [origin, origin],
          },
          {
            duration: 900,
            easing: "cubic-bezier(0.7, 0, 0.2, 1)",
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