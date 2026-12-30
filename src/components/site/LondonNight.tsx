import { useEffect, useRef } from "react"

export function LondonNight() {
  const layer = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const add = (className: string, style = "") => {
      const el = document.createElement("span")
      el.className = className
      el.style.cssText = style
      el.onanimationend = () => el.remove()
      layer.current?.append(el)
      return el
    }
    const play = (e: MouseEvent) => {
      if (!document.documentElement.classList.contains("dark")) return
      const target = e.target as Element
      if (target.closest('[aria-label="Toggle theme"]')) return
      if (target.closest(".tile")) add("flash")
      for (let i = 0; i < 6; i++) {
        add(
          "love",
          `left:${e.clientX}px;top:${e.clientY}px;--x:${(i - 2.5) * 22}px;animation-delay:${i * 40}ms`
        ).textContent = "♥\uFE0E"
      }
    }
    addEventListener("click", play)
    return () => removeEventListener("click", play)
  }, [])

  return (
    <div ref={layer} aria-hidden="true" className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden dark:block">
      <span className="dots" />
      <span className="postcard">
        Wish you were here
        <small>(I don't. I'm busy.)</small>
      </span>
    </div>
  )
}