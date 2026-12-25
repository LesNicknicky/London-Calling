import { useMemo, useRef, type ReactNode } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"
import { cn } from "@/lib/utils"
import { Pen, fit } from "./pen"
import { Sketch } from "./Sketch"
import { ICONS, ROUNDEL, laptop, penTool, roundel, type IconKey } from "./icons"
import { useTitleLayout } from "./useTitleLayout"
import { fillers, useBleed } from "./fillers"

gsap.registerPlugin(useGSAP, DrawSVGPlugin)

type Tone = "blue" | "red"
type From = "left" | "right" | "top" | "bottom"
type Doodle = "laptop" | "roundel" | "pen"
type Slot = {
  id: string
  x: number
  y: number
  w: number
  h: number
  tone: Tone
  from: From
  icon: IconKey
  href?: string
  label?: string
}

const GAP = 4
const VIEW = { w: 680, h: 550 }

const FILL: Record<Tone, string> = {
  blue: "fill-london-blue",
  red: "fill-london-red",
}
const CHALK: Record<Tone, string> = {
  blue: "text-chalk-blue",
  red: "text-chalk-red",
}
const seedOf = (s: string) =>
  [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 100003, 7) + 1

const rng = (seed: number) => {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

const SLOTS: Slot[] = [
  {
    id: "tea",
    x: 10,
    y: 10,
    w: 100,
    h: 120,
    tone: "blue",
    from: "top",
    icon: "tea",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "bus",
    x: 120,
    y: 10,
    w: 120,
    h: 120,
    tone: "red",
    from: "top",
    icon: "bus",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "bridge",
    x: 250,
    y: 10,
    w: 210,
    h: 120,
    tone: "blue",
    from: "top",
    icon: "bridge",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "ben",
    x: 470,
    y: 10,
    w: 90,
    h: 120,
    tone: "blue",
    from: "top",
    icon: "ben",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "phone",
    x: 570,
    y: 10,
    w: 100,
    h: 120,
    tone: "red",
    from: "right",
    icon: "phone",
    href: "#projects",
    label: "Projects",
  },
  {
    id: "busSide",
    x: 10,
    y: 422,
    w: 190,
    h: 118,
    tone: "blue",
    from: "bottom",
    icon: "busSide",
  },
  {
    id: "jack",
    x: 210,
    y: 422,
    w: 100,
    h: 54,
    tone: "red",
    from: "bottom",
    icon: "jack",
  },
  {
    id: "umbrella",
    x: 210,
    y: 484,
    w: 100,
    h: 56,
    tone: "blue",
    from: "bottom",
    icon: "umbrella",
  },
  {
    id: "eye",
    x: 320,
    y: 422,
    w: 170,
    h: 118,
    tone: "blue",
    from: "bottom",
    icon: "eye",
  },
]

/** Global coordinates of a point inside an icon's design box. */
function anchor(id: string, dx: number, dy: number) {
  const s = SLOTS.find((x) => x.id === id)!
  const i = ICONS[s.icon]
  const f = fit(s.x, s.y, s.w, s.h, i.w, i.h)
  return { x: f.ox + dx * f.k, y: f.oy + dy * f.k, k: f.k }
}
const BEN = anchor("ben", 45, 84)
const EYE = anchor("eye", 85, 58)

function Speckle({
  x,
  y,
  w,
  h,
  tone,
  seed,
}: {
  x: number
  y: number
  w: number
  h: number
  tone: Tone
  seed: number
}) {
  const dots = useMemo(() => {
    const r = rng(seed)
    return Array.from({ length: Math.round((w * h) / 650) }, () => ({
      cx: +(x + 3 + r() * (w - 6)).toFixed(1),
      cy: +(y + 3 + r() * (h - 6)).toFixed(1),
      r: +(0.5 + r() * 0.6).toFixed(1),
    }))
  }, [x, y, w, h, seed])
  return (
    <g className={CHALK[tone]} fill="currentColor" opacity={0.3}>
      {dots.map((d, i) => (
        <circle key={i} {...d} />
      ))}
    </g>
  )
}

type PanelProps = {
  id: string
  x: number
  y: number
  w: number
  h: number
  tone: Tone
  from: From
  depth: number
  seed: number
  icon?: string
  href?: string
  label?: string
  children?: ReactNode
}

function Panel({
  x,
  y,
  w,
  h,
  tone,
  from,
  depth,
  seed,
  icon,
  href,
  label,
  children,
}: PanelProps) {
  const body = (
    <>
      <rect x={x} y={y} width={w} height={h} className={FILL[tone]} />
      <Speckle x={x} y={y} w={w} h={h} tone={tone} seed={seed} />
      <g className={cn("art", CHALK[tone])}>{children}</g>
    </>
  )
  const common = {
    className: "panel cursor-pointer",
    "data-from": from,
    "data-depth": depth,
    "data-icon": icon,
  }
  return href ? (
    <a href={href} aria-label={label} {...common}>
      {body}
    </a>
  ) : (
    <g {...common}>{body}</g>
  )
}

function IconArt({ slot }: { slot: Slot }) {
  const pen = useMemo(() => {
    const i = ICONS[slot.icon]
    const p = new Pen(
      seedOf(slot.id),
      fit(slot.x, slot.y, slot.w, slot.h, i.w, i.h)
    )
    i.draw(p)
    return p
  }, [slot])
  return <Sketch pen={pen} />
}

function DoodleArt({ kind, seed }: { kind: Doodle; seed: number }) {
  const pen = useMemo(() => {
    const p = new Pen(seed, { ox: 0, oy: 0, k: 1 })
    if (kind === "laptop") laptop(p, 110, 350)
    if (kind === "roundel") roundel(p, ROUNDEL.x, ROUNDEL.y)
    if (kind === "pen") penTool(p, 615, 200)
    return p
  }, [kind, seed])
  return <Sketch pen={pen} />
}

function Hands() {
  const { x, y, k } = BEN
  return (
    <g
      className="hands"
      data-cx={x}
      data-cy={y}
      stroke="currentColor"
      strokeLinecap="round"
      fill="none"
    >
      <line
        className="hand-h"
        x1={x}
        y1={y}
        x2={x}
        y2={y - 8 * k}
        strokeWidth={2.4 * k}
      />
      <line
        className="hand-m"
        x1={x}
        y1={y}
        x2={x}
        y2={y - 12 * k}
        strokeWidth={1.8 * k}
      />
      <circle cx={x} cy={y} r={1.6 * k} fill="currentColor" />
    </g>
  )
}

export function LondonCover() {
  const rootRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const { aRef, bRef, layout } = useTitleLayout(VIEW.w)
  const bleed = useBleed(rootRef)
  const ex = bleed?.ex ?? 0
  const ey = bleed?.ey ?? 0
  const extra = useMemo(() => fillers(ex, ey), [ex, ey])
  const ready = !!layout && !!bleed
  const introDone = useRef(false)

  /** Title-band panels: dividers fall exactly between letters. */
  const bands = useMemo(() => {
    if (!layout) return []
    const a = [layout.a[2], layout.a[4]]
    const b = [layout.b[1], layout.b[3], layout.b[5]]
    const row = (
      y: number,
      from: From,
      cells: [number, number, Tone, Doodle?][]
    ) =>
      cells.map(([x, x2, tone, doodle], i) => ({
        id: `band-${y}-${i}`,
        x,
        y,
        w: x2 - x,
        h: 130,
        tone,
        from,
        doodle,
      }))
    return [
      ...row(140, "left", [
        [10, a[0] - GAP, "blue"],
        [a[0] + GAP, a[1] - GAP, "red"],
        [a[1] + GAP, 550, "blue", "roundel"],
        [560, 670, "red", "pen"],
      ]),
      ...row(282, "right", [
        [10, b[0] - GAP, "red", "laptop"],
        [b[0] + GAP, b[1] - GAP, "blue"],
        [b[1] + GAP, b[2] - GAP, "red"],
        [b[2] + GAP, 670, "blue"],
      ]),
    ]
  }, [layout])

  useGSAP(
    (_ctx, contextSafe) => {
      if (!ready) return
      const safe = contextSafe!
      const svg = svgRef.current!
      const $ = gsap.utils.selector(svg)
      const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches
      const canHover = matchMedia("(hover: hover)").matches
      const panels = Array.from(svg.querySelectorAll<SVGGElement>(".panel"))
      const cleanups: Array<() => void> = []
      let leaving = false
      svg.style.pointerEvents = ""

      /* Big Ben shows real London time */
      const hands = svg.querySelector<SVGGElement>(".hands")
      if (hands) {
        const cx = +hands.dataset.cx!,
          cy = +hands.dataset.cy!
        const hH = hands.querySelector(".hand-h")!,
          hM = hands.querySelector(".hand-m")!
        const fmt = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Europe/London",
          hour: "numeric",
          minute: "numeric",
          second: "numeric",
          hourCycle: "h23",
        })
        const setClock = () => {
          const p = Object.fromEntries(
            fmt.formatToParts(new Date()).map((x) => [x.type, x.value])
          )
          const h = +p.hour,
            m = +p.minute,
            s = +p.second
          hH.setAttribute(
            "transform",
            `rotate(${((h % 12) * 30 + m * 0.5 + s / 120).toFixed(2)} ${cx} ${cy})`
          )
          hM.setAttribute(
            "transform",
            `rotate(${(m * 6 + s * 0.1).toFixed(2)} ${cx} ${cy})`
          )
        }
        setClock()
        const id = window.setInterval(setClock, 1000)
        cleanups.push(() => clearInterval(id))
      }

      const spin = (
        el: Element | undefined,
        cx: number,
        cy: number,
        seconds: number
      ) => {
        if (!el) return null
        const o = { a: 0 }
        return gsap.to(o, {
          a: 360,
          duration: seconds,
          repeat: -1,
          ease: "none",
          onUpdate: () =>
            el.setAttribute(
              "transform",
              `rotate(${o.a.toFixed(2)} ${cx} ${cy})`
            ),
        })
      }
      let eyeSpin: gsap.core.Tween | null = null

      /* ambient loops */
      if (!reduce) {
        eyeSpin = spin($(".wheel")[0], EYE.x, EYE.y, 90)
        spin($(".ring")[0], ROUNDEL.x, ROUNDEL.y, 50)
        gsap.to($(".steam"), {
          y: -4,
          opacity: 0.5,
          duration: 1.6,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        })
        gsap.to($(".mugsteam"), {
          y: -3,
          opacity: 0.4,
          duration: 1.2,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        })
        gsap.to($(".cursor"), {
          x: 3,
          y: 4,
          duration: 0.9,
          yoyo: true,
          repeat: -1,
          ease: "sine.inOut",
        })
        gsap.to($(".caret"), {
          opacity: 0,
          duration: 0.5,
          repeat: -1,
          yoyo: true,
          ease: "steps(1)",
        })
        gsap.to($(".wifi path"), {
          opacity: 0.12,
          duration: 0.5,
          stagger: { each: 0.22, repeat: -1, yoyo: true },
        })
        gsap.to($(".wag"), {
          rotation: 22,
          transformOrigin: "0% 100%",
          duration: 0.22,
          yoyo: true,
          repeat: -1,
        })
        gsap.to($(".glow"), {
          opacity: 0.2,
          duration: 0.7,
          yoyo: true,
          repeat: -1,
          stagger: 0.3,
        })
      }

      /* intro */
      const ORIGIN = {
        left: "0% 50%",
        right: "100% 50%",
        top: "50% 0%",
        bottom: "50% 100%",
      } as const
      const dir = (el: Element) =>
        (el as SVGGElement).dataset.from as keyof typeof ORIGIN
      gsap.set(panels, {
        transformOrigin: (_i: number, el: Element) => ORIGIN[dir(el)],
      })
      gsap.set($(".art"), { autoAlpha: 0 })

      const intro = gsap
        .timeline({
          defaults: { ease: "power3.out" },
          onComplete: () => {
            introDone.current = true
            gsap.set(panels, { transformOrigin: "50% 50%" })
          },
        })
        .from(
          panels,
          {
            scaleX: (_i: number, el: Element) =>
              ["left", "right"].includes(dir(el)) ? 0 : 1,
            scaleY: (_i: number, el: Element) =>
              ["top", "bottom"].includes(dir(el)) ? 0 : 1,
            duration: 0.8,
            ease: "power4.inOut",
            stagger: { amount: 0.9, from: "random" },
          },
          0
        )
        .to($(".art"), { autoAlpha: 1, duration: 0.01 }, 0.6)
        .fromTo(
          $(".art .sk"),
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1,
            ease: "power2.inOut",
            stagger: { amount: 1.1, from: "random" },
          },
          0.6
        )
        .from($(".art .lbl"), { opacity: 0, duration: 0.4, stagger: 0.05 }, 1.4)
        .from(
          $(".name-copy"),
          { autoAlpha: 0, y: 10, duration: 0.5, stagger: 0.08 },
          1.6
        )
        .from(
          $(".ltr-a"),
          { y: 150, duration: 0.9, ease: "back.out(1.6)", stagger: 0.07 },
          1.2
        )
        .from(
          $(".ltr-b"),
          { y: -150, duration: 1, ease: "bounce.out", stagger: 0.06 },
          1.45
        )
        .fromTo(
          $(".title"),
          { scale: 1.03, transformOrigin: "50% 50%" },
          { scale: 1, duration: 0.6, ease: "elastic.out(1,0.35)" },
          2.3
        )
      if (reduce) intro.timeScale(2.5)
      if (introDone.current) intro.progress(1) // no replay on resize

      /* hover and focus */
      const fx = new WeakMap<Element, gsap.core.Animation>()

      const enter = safe((panel: SVGGElement) => {
        gsap.to(panel, {
          scale: 1.05,
          rotation: gsap.utils.random(-1.4, 1.4),
          duration: 0.45,
          ease: "back.out(2.2)",
          overwrite: "auto",
        })
        gsap.fromTo(
          panel.querySelectorAll(".art .sk"),
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 0.55,
            ease: "power2.out",
            stagger: { amount: 0.35, from: "random" },
            overwrite: "auto",
          }
        )
        $(".dest")[0].textContent = "London calls"
        const art = panel.querySelector(".art")
        switch (panel.dataset.icon) {
          case "phone":
            gsap.fromTo(
              panel.querySelector(".bubble"),
              { rotation: -14, scale: 0.7 },
              {
                rotation: 0,
                scale: 1,
                duration: 1.2,
                ease: "elastic.out(1,0.3)",
              }
            )
            break
          case "umbrella":
            fx.set(
              panel,
              gsap.fromTo(
                panel.querySelectorAll(".rain path"),
                { y: -8, opacity: 1 },
                {
                  y: 12,
                  opacity: 0,
                  duration: 0.55,
                  stagger: 0.1,
                  repeat: -1,
                  ease: "none",
                }
              )
            )
            break
          case "busSide":
            gsap.to(panel.querySelectorAll(".head"), {
              y: -2.5,
              duration: 0.22,
              yoyo: true,
              repeat: 5,
              stagger: 0.06,
              ease: "sine.inOut",
            })
            break
          case "bus":
            gsap.fromTo(
              art,
              { x: -3 },
              { x: 0, duration: 0.7, ease: "elastic.out(1,0.2)" }
            )
            break
          case "jack":
            gsap.fromTo(
              art,
              { skewX: -7 },
              { skewX: 0, duration: 0.9, ease: "elastic.out(1,0.25)" }
            )
            break
          case "ben":
            gsap.fromTo(
              panel.querySelector(".cursor"),
              { scale: 0.7 },
              { scale: 1, duration: 0.5, ease: "back.out(3)" }
            )
            break
          case "eye":
            if (eyeSpin)
              gsap.to(eyeSpin, {
                timeScale: 8,
                duration: 0.7,
                ease: "power2.out",
              })
            break
          default: {
            const part = panel.querySelector(".act")
            if (part)
              gsap.fromTo(
                part,
                { y: -9, rotation: -10, transformOrigin: "50% 100%" },
                { y: 0, rotation: 0, duration: 1.1, ease: "elastic.out(1,0.3)" }
              )
          }
        }
      })

      const leave = safe((panel: SVGGElement) => {
        gsap.to(panel, {
          scale: 1,
          rotation: 0,
          duration: 0.5,
          ease: "power3.out",
          overwrite: "auto",
        })
        fx.get(panel)?.kill()
        fx.delete(panel)
        if (panel.dataset.icon === "umbrella")
          gsap.set(panel.querySelectorAll(".rain path"), { y: 0, opacity: 1 })
        if (panel.dataset.icon === "eye" && eyeSpin)
          gsap.to(eyeSpin, { timeScale: 1, duration: 1, ease: "power2.out" })
        $(".dest")[0].textContent = ""
      })

      panels.forEach((p) => {
        const on = () => enter(p),
          off = () => leave(p)
        p.addEventListener("pointerenter", on)
        p.addEventListener("pointerleave", off)
        p.addEventListener("focus", on)
        p.addEventListener("blur", off)
        cleanups.push(() => {
          p.removeEventListener("pointerenter", on)
          p.removeEventListener("pointerleave", off)
          p.removeEventListener("focus", on)
          p.removeEventListener("blur", off)
        })
      })

      /* title: hop on hover */
      $(".ltr").forEach((l) => {
        const hop = safe(() =>
          gsap.fromTo(
            l,
            { y: 0 },
            {
              y: -7,
              duration: 0.16,
              yoyo: true,
              repeat: 1,
              ease: "power2.out",
              overwrite: "auto",
            }
          )
        )
        l.addEventListener("pointerenter", hop)
        cleanups.push(() => l.removeEventListener("pointerenter", hop))
      })
      const title = $(".title")[0]

      /* click anywhere: scatter, then go to Projects */
      const disperse = safe((e: Event) => {
        e.preventDefault()
        if (leaving) return
        leaving = true
        intro.progress(1).kill()
        svg.style.pointerEvents = "none"
        svg
          .querySelectorAll("g[clip-path]")
          .forEach((g) => g.removeAttribute("clip-path"))

        const pieces = [
          ...panels,
          ...Array.from(
            svg.querySelectorAll<SVGGraphicsElement>(".ltr, .dest")
          ),
        ]
        const away = pieces.map((el) => {
          const b = el.getBBox()
          return {
            x: (b.x + b.width / 2 - VIEW.w / 2) * 2,
            y: (b.y + b.height / 2 - VIEW.h / 2) * 2,
          }
        })

        gsap.to(pieces, {
          x: (i: number) => away[i].x,
          y: (i: number) => away[i].y,
          rotation: () => gsap.utils.random(-45, 45),
          scale: 0.4,
          opacity: 0,
          transformOrigin: "50% 50%",
          duration: 0.7,
          ease: "power3.in",
          stagger: { amount: 0.2, from: "random" },
          overwrite: true,
          onComplete: () => {
            location.hash = "projects"
          },
        })
      })
      svg.addEventListener("click", disperse)
      cleanups.push(() => svg.removeEventListener("click", disperse))

      /* parallax and chalk dust (mouse only) */
      if (canHover && !reduce) {
        const qx = panels.map((p) =>
          gsap.quickTo(p, "x", { duration: 0.8, ease: "power3" })
        )
        const qy = panels.map((p) =>
          gsap.quickTo(p, "y", { duration: 0.8, ease: "power3" })
        )
        const tx = gsap.quickTo(title, "x", { duration: 0.8, ease: "power3" })
        const ty = gsap.quickTo(title, "y", { duration: 0.8, ease: "power3" })
        const dust = Array.from(svg.querySelectorAll<SVGCircleElement>(".dust"))
        const pt = svg.createSVGPoint()
        let di = 0,
          lx = -999,
          ly = -999

        const onMove = safe((e: PointerEvent) => {
          if (leaving) return
          const nx = e.clientX / innerWidth - 0.5,
            ny = e.clientY / innerHeight - 0.5
          panels.forEach((p, i) => {
            const d = +(p.dataset.depth ?? 3) * 2
            qx[i](-nx * d)
            qy[i](-ny * d)
          })
          tx(-nx * 12)
          ty(-ny * 12)

          pt.x = e.clientX
          pt.y = e.clientY
          const m = svg.getScreenCTM()
          if (!m) return
          const p = pt.matrixTransform(m.inverse())
          if (Math.hypot(p.x - lx, p.y - ly) < 16) return
          lx = p.x
          ly = p.y
          gsap.fromTo(
            dust[di++ % dust.length],
            { attr: { cx: p.x, cy: p.y, r: 2.6 }, x: 0, y: 0, opacity: 0.9 },
            {
              attr: { r: 0.4 },
              x: gsap.utils.random(-14, 14),
              y: gsap.utils.random(6, 24),
              opacity: 0,
              duration: 0.8,
              ease: "power2.out",
              overwrite: true,
            }
          )
        })
        window.addEventListener("pointermove", onMove)
        cleanups.push(() => window.removeEventListener("pointermove", onMove))
      }

      return () => cleanups.forEach((fn) => fn())
    },
    { scope: rootRef, dependencies: [ready, ex, ey], revertOnUpdate: true }
  )

  return (
    <div ref={rootRef} className="h-full w-full">
      <svg
        ref={svgRef}
        viewBox={`${-ex} ${-ey} ${VIEW.w + ex * 2} ${VIEW.h + ey * 2}`}
        role="group"
        aria-label="London Calling: click to see the projects"
        className={cn("block h-full w-full select-none", !ready && "invisible")}
      >
        <defs>
          <clipPath id="clipA">
            <rect x="10" y="140" width="660" height="130" />
          </clipPath>
          <clipPath id="clipB">
            <rect x="10" y="282" width="660" height="130" />
          </clipPath>
        </defs>
        <rect
          x={-ex}
          y={-ey}
          width={VIEW.w + ex * 2}
          height={VIEW.h + ey * 2}
          className="fill-background"
        />

        {/* invisible copies that measure where each letter lands */}
        <text
          ref={aRef}
          x={16}
          y={268}
          fontSize={160}
          letterSpacing={4}
          opacity={0}
          aria-hidden="true"
          className="font-display"
        >
          LONDON
        </text>
        <text
          ref={bRef}
          x={664}
          y={402}
          fontSize={160}
          letterSpacing={4}
          textAnchor="end"
          opacity={0}
          aria-hidden="true"
          className="font-display"
        >
          CALLING
        </text>

        <text
          x="585"
          y="534"
          fontSize="10"
          letterSpacing="1"
          className="fill-white motion-safe:animate-pulse"
        >
          POP IN, WON'T YOU?
        </text>

        {layout && ready && (
          <>
            {SLOTS.map((s) => (
              <Panel key={s.id} {...s} depth={3} seed={seedOf(s.id)}>
                <IconArt slot={s} />
                {s.id === "ben" && <Hands />}
              </Panel>
            ))}

            {extra.map((s) => (
              <Panel key={s.id} {...s} depth={3} seed={seedOf(s.id)}>
                <IconArt slot={s} />
              </Panel>
            ))}

            {bands.map(({ doodle, ...b }) => (
              <Panel key={b.id} {...b} depth={6} seed={seedOf(b.id)}>
                {doodle && <DoodleArt kind={doodle} seed={seedOf(b.id)} />}
              </Panel>
            ))}

            <Panel
              id="name"
              x={500}
              y={422}
              w={170}
              h={118}
              tone="red"
              from="right"
              depth={3}
              seed={5}
            >
              <g
                className="name-copy font-ui"
                textAnchor="middle"
                fontWeight={600}
                fill="currentColor"
              >
                <text x="585" y="439" fontSize="11" letterSpacing="2">
                  A PORTFOLIO BY
                </text>
                <text
                  x="585"
                  y="464"
                  fontSize="24"
                  letterSpacing="5"
                  className="fill-white"
                >
                  RAHIEM
                </text>
                <text
                  x="585"
                  y="487"
                  fontSize="24"
                  letterSpacing="5"
                  className="fill-white"
                >
                  REYEL
                </text>
                <text x="585" y="503" fontSize="10" letterSpacing="1">
                  FRONTEND &amp; ASPIRING
                </text>
                <text x="585" y="515" fontSize="10" letterSpacing="1">
                  FULLSTACK
                </text>
                <text
                  x="585"
                  y="532"
                  fontSize="10"
                  letterSpacing="1"
                  className="fill-white motion-safe:animate-pulse"
                >
                  POP IN, WON'T YOU?
                </text>
              </g>
            </Panel>

            {/* station sign on the white bar, shown on hover */}
            <text
              className="dest fill-london-red font-display"
              x={VIEW.w / 2}
              y="279.4"
              fontSize="10"
              letterSpacing="3"
              textAnchor="middle"
              aria-hidden="true"
            />

            {/* one <text> per letter so GSAP can move each one */}
            <g className="title cursor-pointer" aria-hidden="true">
              <g clipPath="url(#clipA)">
                {"LONDON".split("").map((c, i) => (
                  <text
                    key={i}
                    x={layout.a[i]}
                    y={268}
                    fontSize={160}
                    className="ltr ltr-a fill-white font-display"
                  >
                    {c}
                  </text>
                ))}
              </g>
              <g clipPath="url(#clipB)">
                {"CALLING".split("").map((c, i) => (
                  <text
                    key={i}
                    x={layout.b[i]}
                    y={402}
                    fontSize={160}
                    className="ltr ltr-b fill-white font-display"
                  >
                    {c}
                  </text>
                ))}
              </g>
            </g>

            <g pointerEvents="none" aria-hidden="true">
              {Array.from({ length: 16 }, (_, i) => (
                <circle key={i} className="dust fill-white" r="2" opacity="0" />
              ))}
            </g>
          </>
        )}
      </svg>
    </div>
  )
}
