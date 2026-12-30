import { flushSync } from "react-dom"
import { Moon, Sun } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTheme } from "@/components/theme-provider"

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
    <Button variant="outline" size="icon" className={className} aria-label="Toggle theme" onClick={toggle}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  )
}