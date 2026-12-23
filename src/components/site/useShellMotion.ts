import type { RefObject } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(useGSAP, DrawSVGPlugin)

const { random, toArray } = gsap.utils
const OPEN = "inset(0% 0% 0% 0%)"
const SHUT = [
  "inset(0% 100% 0% 0%)",
  "inset(0% 0% 100% 0%)",
  "inset(0% 0% 0% 100%)",
  "inset(100% 0% 0% 0%)",
]

export function useShellMotion(
  ref: RefObject<HTMLDivElement | null>,
  page: string
) {
  useGSAP(
    (_ctx, contextSafe) => {
      const root = ref.current!
      const safe = contextSafe!
      const q = gsap.utils.selector(root)
      const off: Array<() => void> = []
      const on = (el: EventTarget, type: string, fn: (e: Event) => void) => {
        const f = safe(fn)
        el.addEventListener(type, f)
        off.push(() => el.removeEventListener(type, f))
      }

      const intro = gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          q(".sweep"),
          { xPercent: 0 },
          { xPercent: 101, duration: 0.8, ease: "power3.inOut", stagger: { each: 0.08, from: "end" } }
        )
        .fromTo(
          q(".hm-in"),
          { clipPath: (i: number) => SHUT[i % 4] },
          { clipPath: OPEN, duration: 0.8, stagger: 0.04, clearProps: "clipPath" },
          0.3
        )
        .from(q(".stripe"), { scaleX: 0, duration: 0.8, stagger: 0.08 }, 0.5)
        .from(q(".ch"), { yPercent: 110, duration: 0.7, stagger: 0.03 }, 0.5)
        .from(q(".page-body"), { y: 20, opacity: 0, duration: 0.6 }, 0.7)
        .fromTo(
          q(".hm .sk"),
          { drawSVG: "0%" },
          { drawSVG: "100%", duration: 0.9, ease: "power1.inOut", stagger: { amount: 0.6 } },
          1
        )

      toArray<HTMLElement>(".tile", root).forEach((t) => {
        const fill = t.querySelector(".fill")
        const art = t.querySelector(".art")
        const hover = (lit: boolean) => {
          t.toggleAttribute("data-lit", lit)
          gsap.to(fill, { clipPath: lit ? OPEN : SHUT[3], duration: 0.5, ease: "power3.out", overwrite: true })
          gsap.to(art, { scale: lit ? 1.08 : 1, duration: 0.5, ease: "power3.out", overwrite: "auto" })
        }
        on(t, "pointerenter", () => hover(true))
        on(t, "pointerleave", () => hover(false))
        gsap.set(t, { transformPerspective: 800 })
        on(t, "click", () =>
          gsap.fromTo(t, { rotationY: 0 }, { rotationY: 360, duration: 0.9, ease: "power3.inOut", overwrite: "auto" })
        )
      })

      const movers = q(".tile .art").map((a: Element, i: number) => ({
        x: gsap.quickTo(a, "x", { duration: 0.8, ease: "power3" }),
        y: gsap.quickTo(a, "y", { duration: 0.8, ease: "power3" }),
        d: i % 2 ? -10 : 10,
      }))
      on(window, "pointermove", (e) => {
        const { clientX, clientY } = e as PointerEvent
        movers.forEach((m: { x: (n: number) => void; y: (n: number) => void; d: number }) => {
          m.x((clientX / innerWidth - 0.5) * m.d)
          m.y((clientY / innerHeight - 0.5) * m.d)
        })
      })

      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        intro.progress(1)
        gsap.set(q(".petal"), { autoAlpha: 0 })
      } else {
        // float the whole drawing, which is much cheaper than moving shapes inside it
        gsap.to(q(".tile .art"), {
          yPercent: -3,
          duration: 2.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: 0.3,
          force3D: true,
        })
        gsap.to(q(".hand-m"), { rotation: 360, svgOrigin: "45 84", duration: 6, repeat: -1, ease: "none" })
        q(".petal").forEach((p: Element) =>
          gsap.fromTo(
            p,
            { x: () => random(0, innerWidth), y: () => innerHeight + 30, scale: () => random(0.6, 1.4), opacity: 0.9 },
            {
              x: `+=${random(-90, 90)}`,
              y: -40,
              opacity: 0,
              duration: random(11, 18),
              delay: random(0, 8),
              ease: "none",
              repeat: -1,
              repeatRefresh: true,
              force3D: true,
            }
          )
        )
      }

      return () => off.forEach((fn) => fn())
    },
    { scope: ref, dependencies: [page], revertOnUpdate: true }
  )
}