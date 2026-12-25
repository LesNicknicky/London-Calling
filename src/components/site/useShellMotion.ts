import type { RefObject } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(useGSAP, DrawSVGPlugin)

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
      const q = gsap.utils.selector(root)
      const off: Array<() => void> = []
      const on = (el: EventTarget, type: string, fn: (e: Event) => void) => {
        const f = contextSafe!(fn)
        el.addEventListener(type, f)
        off.push(() => el.removeEventListener(type, f))
      }

      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .fromTo(
          q(".sweep"),
          { xPercent: 0 },
          {
            xPercent: 101,
            duration: 0.8,
            ease: "power3.inOut",
            stagger: { each: 0.08, from: "end" },
          }
        )
        .fromTo(
          q(".hm-in"),
          { clipPath: (i: number) => SHUT[i % 4] },
          {
            clipPath: OPEN,
            duration: 0.8,
            stagger: 0.04,
            clearProps: "clipPath",
          },
          0.3
        )
        .from(q(".stripe"), { scaleX: 0, duration: 0.8, stagger: 0.08 }, 0.5)
        .from(
          q(".ch"),
          {
            yPercent: 110,
            duration: 0.9,
            ease: "back.out(2.5)",
            stagger: 0.05,
          },
          0.5
        )
        .from(q(".page-body"), { y: 30, opacity: 0, duration: 0.6 }, 0.7)
        .fromTo(
          q(".hm .sk"),
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 0.9,
            ease: "power1.inOut",
            stagger: { amount: 0.6 },
          },
          1
        )

      q(".ch").forEach((c: Element) =>
        on(c, "pointerenter", () =>
          gsap.fromTo(
            c,
            { scaleY: 1 },
            {
              scaleY: 0.65,
              transformOrigin: "50% 100%",
              duration: 0.14,
              yoyo: true,
              repeat: 1,
              overwrite: "auto",
            }
          )
        )
      )

      q(".tile").forEach((t: HTMLElement) => {
        const fill = t.querySelector(".fill")
        const art = t.querySelector(".art")
        const hover = (lit: boolean) => {
          t.toggleAttribute("data-lit", lit)
          gsap.to(fill, {
            clipPath: lit ? OPEN : SHUT[3],
            duration: 0.5,
            ease: "power3.out",
            overwrite: true,
          })
          gsap.to(art, {
            scale: lit ? 1.15 : 1,
            rotation: lit ? -6 : 0,
            duration: 0.6,
            ease: "back.out(3)",
            overwrite: "auto",
          })
        }
        on(t, "pointerenter", () => hover(true))
        on(t, "pointerleave", () => hover(false))
        gsap.set(t, { transformPerspective: 800 })
        on(t, "click", () =>
          gsap.fromTo(
            t,
            { rotationY: 0 },
            {
              rotationY: 360,
              duration: 0.9,
              ease: "power3.inOut",
              overwrite: "auto",
            }
          )
        )
      })

      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.to(q(".tile .art"), {
          yPercent: -4,
          duration: 2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: 0.3,
        })
        gsap.to(q(".hand-m"), {
          rotation: 360,
          svgOrigin: "45 84",
          duration: 6,
          repeat: -1,
          ease: "none",
        })
      }

      return () => off.forEach((fn) => fn())
    },
    { scope: ref, dependencies: [page], revertOnUpdate: true }
  )
}
