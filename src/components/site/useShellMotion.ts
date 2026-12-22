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
        .timeline({ defaults: { ease: "expo.inOut" } })
        .fromTo(
          q(".sweep"),
          { xPercent: 0 },
          { xPercent: 101, duration: 1.1, stagger: { each: 0.12, from: "end" } }
        )
        .fromTo(
          q(".hm-in"),
          { clipPath: (i: number) => SHUT[i % 4] },
          {
            clipPath: OPEN,
            duration: 1.1,
            stagger: 0.07,
            clearProps: "clipPath",
          },
          0.35
        )
        .from(q(".stripe"), { scaleX: 0, duration: 1.3, stagger: 0.12 }, 0.7)
        .from(
          q(".ch"),
          {
            yPercent: 110,
            skewY: 12,
            duration: 1.1,
            ease: "expo.out",
            stagger: 0.05,
          },
          0.9
        )
        .fromTo(
          q(".hm .sk"),
          { drawSVG: "50% 50%" },
          {
            drawSVG: "0% 100%",
            duration: 1.8,
            ease: "power2.inOut",
            stagger: { amount: 1.2, from: "random" },
          },
          0.8
        )
        .from(q(".hm .lbl"), { opacity: 0, duration: 0.5 }, 2.2)
        .from(
          q(".inner"),
          { scale: 1.25, opacity: 0, duration: 1.2, ease: "expo.out" },
          1
        )
        .from(
          q(".page-body"),
          { y: 30, opacity: 0, duration: 0.9, ease: "expo.out" },
          1.3
        )

      toArray<HTMLElement>(".tile", root).forEach((t) => {
        const fill = t.querySelector(".fill")
        const art = t.querySelector(".art")
        on(t, "pointerenter", () => {
          t.setAttribute("data-lit", "")
          gsap.to(fill, {
            clipPath: OPEN,
            duration: 0.8,
            ease: "expo.out",
            overwrite: true,
          })
          gsap.to(art, { scale: 1.08, duration: 0.8, ease: "expo.out" })
          gsap.fromTo(
            t.querySelectorAll(".sk"),
            { drawSVG: "0%" },
            { drawSVG: "100%", duration: 1.1, stagger: 0.008, overwrite: true }
          )
        })
        on(t, "pointerleave", () => {
          t.removeAttribute("data-lit")
          gsap.to(fill, {
            clipPath: SHUT[3],
            duration: 0.6,
            ease: "expo.inOut",
            overwrite: true,
          })
          gsap.to(art, { scale: 1, duration: 0.6, ease: "expo.out" })
        })
        gsap.set(t, { transformPerspective: 800 }) // set once, never animated
        on(t, "click", () =>
          gsap.fromTo(
            t,
            { rotationY: 0 },
            {
              rotationY: 360,
              duration: 1.2,
              ease: "expo.inOut",
              overwrite: "auto",
            }
          )
        )
      })

      const movers = q(".tile .art").map((a: Element, i: number) => ({
        x: gsap.quickTo(a, "x", { duration: 1, ease: "power3" }),
        y: gsap.quickTo(a, "y", { duration: 1, ease: "power3" }),
        d: i % 2 ? -12 : 12,
      }))
      on(window, "pointermove", (e) => {
        const { clientX, clientY } = e as PointerEvent
        movers.forEach((m) => {
          m.x((clientX / innerWidth - 0.5) * m.d)
          m.y((clientY / innerHeight - 0.5) * m.d)
        })
      })

      if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
        intro.progress(1)
        gsap.set(q(".petal"), { autoAlpha: 0 })
      } else {
        gsap.to(q(".float"), {
          y: -5,
          duration: 2.4,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
          stagger: 0.3,
        })
        gsap.to(q(".rose"), {
          rotation: 360,
          svgOrigin: "50 60",
          duration: 30,
          repeat: -1,
          ease: "none",
        })
        gsap.to(q(".heart"), {
          scale: 1.2,
          transformOrigin: "50% 50%",
          duration: 0.5,
          yoyo: true,
          repeat: -1,
          repeatDelay: 0.4,
        })
        gsap.to(q(".hand-m"), {
          rotation: 360,
          svgOrigin: "45 84",
          duration: 6,
          repeat: -1,
          ease: "none",
        })
        gsap.to(q(".bubble"), {
          rotation: 8,
          scale: 1.1,
          transformOrigin: "80% 100%",
          duration: 0.4,
          yoyo: true,
          repeat: -1,
          repeatDelay: 1,
        })
        gsap.fromTo(
          q(".rain path"),
          { y: -10, opacity: 1 },
          {
            y: 14,
            opacity: 0,
            duration: 0.7,
            ease: "none",
            stagger: { each: 0.15, repeat: -1 },
          }
        )
        gsap
          .timeline({ repeat: -1, repeatDelay: 3, delay: 3 })
          .to(q(".ch"), {
            keyframes: { y: [0, -14, 0] },
            duration: 0.7,
            stagger: 0.07,
          })

        q(".petal").forEach((p: Element) =>
          gsap.fromTo(
            p,
            { x: () => random(0, innerWidth), y: 0, rotation: 0 },
            {
              x: `+=${random(-160, 160)}`,
              y: () => innerHeight + 40,
              rotation: random(-540, 540),
              duration: random(9, 16),
              delay: random(0, 7),
              ease: "none",
              repeat: -1,
              repeatRefresh: true,
            }
          )
        )
      }

      return () => off.forEach((fn) => fn())
    },
    { scope: ref, dependencies: [page], revertOnUpdate: true }
  )
}
