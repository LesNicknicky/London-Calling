import gsap from "gsap"
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin"

gsap.registerPlugin(DrawSVGPlugin)

/** getBBox is costly, so each element is measured only once per animation. */
const measurer = () => {
  const seen = new Map<Element, ReturnType<typeof read>>()
  const read = (el: Element) => {
    const b = (el as SVGGraphicsElement).getBBox()
    return {
      x: b.x + b.width / 2,
      y: b.y + b.height / 2,
      w: b.width,
      h: b.height,
    }
  }
  return (el: Element) => {
    let m = seen.get(el)
    if (!m) seen.set(el, (m = read(el)))
    return m
  }
}
const centre = (svg: SVGSVGElement) => {
  const v = svg.viewBox.baseVal
  return { x: v.x + v.width / 2, y: v.y + v.height / 2 }
}

/** Enter: cards deal in, the title slams, then the chalk draws itself. */
export function playIntro(svg: SVGSVGElement, onComplete: () => void) {
  const q = gsap.utils.selector(svg)
  const c = centre(svg)
  const mid = measurer()
  const far = (el: Element) => Math.hypot(mid(el).x - c.x, mid(el).y - c.y)
  const panels: Element[] = q(".panel").sort(
    (a: Element, b: Element) => far(b) - far(a) // outside first
  )
  const strokes: Element[] = q(".art .sk").sort(
    (a: Element, b: Element) => mid(a).x + mid(a).y - (mid(b).x + mid(b).y)
  )
  gsap.set(q(".art"), { autoAlpha: 0 })

  return gsap
    .timeline({ onComplete })
    .fromTo(
      panels,
      {
        autoAlpha: 0,
        scale: 0.2,
        rotation: () => gsap.utils.random(-30, 30),
        xPercent: (_i, el: Element) => ((mid(el).x - c.x) / mid(el).w) * 70,
        yPercent: (_i, el: Element) => ((mid(el).y - c.y) / mid(el).h) * 70,
        transformOrigin: "50% 50%",
      },
      {
        autoAlpha: 1,
        scale: 1,
        rotation: 0,
        xPercent: 0,
        yPercent: 0,
        duration: 0.7,
        ease: "back.out(1.5)",
        stagger: 0.028,
      },
      0
    )
    // LONDON drops, squashes, and shakes the page
    .fromTo(
      q(".ltr-a"),
      { y: -170 },
      { y: 0, duration: 0.4, ease: "power3.in", stagger: 0.07 },
      0.75
    )
    .fromTo(
      q(".ltr-a"),
      { scaleY: 1 },
      {
        scaleY: 0.82,
        transformOrigin: "50% 100%",
        duration: 0.09,
        yoyo: true,
        repeat: 1,
        stagger: 0.07,
        immediateRender: false,
      },
      1.15
    )
    .fromTo(
      svg,
      { y: 7 },
      { y: 0, duration: 0.5, ease: "elastic.out(1,0.25)", immediateRender: false },
      1.55
    )
    // CALLING springs up to meet it
    .fromTo(
      q(".ltr-b"),
      { y: 170 },
      { y: 0, duration: 0.7, ease: "back.out(2)", stagger: 0.06 },
      1.35
    )
    .set(q(".art"), { autoAlpha: 1 }, 0.9)
    .fromTo(
      strokes,
      { drawSVG: "0%" },
      {
        drawSVG: "100%",
        duration: 0.7,
        ease: "power1.inOut",
        stagger: { amount: 1.1 },
      },
      0.9
    )
    .fromTo(
      q(".art .lbl"),
      { opacity: 0 },
      { opacity: 1, duration: 0.3, stagger: 0.05 },
      1.7
    )
    // name block stamps on
    .fromTo(
      q(".name-copy"),
      { autoAlpha: 0, scale: 1.8, transformOrigin: "50% 50%" },
      {
        autoAlpha: 1,
        scale: 1,
        duration: 0.35,
        ease: "power4.in",
        stagger: 0.12,
      },
      1.9
    )
}

/** Disperse: a shockwave from the click throws every card off the page. */
export function scatter(svg: SVGSVGElement, e: MouseEvent, done: () => void) {
  const q = gsap.utils.selector(svg)
  const mid = measurer()
  let from = centre(svg)
  const m = svg.getScreenCTM()
  // e.detail is 0 for keyboard presses, so those burst from the middle
  if (e.detail && m) {
    const p = new DOMPoint(e.clientX, e.clientY).matrixTransform(m.inverse())
    from = { x: p.x, y: p.y }
  }
  svg
    .querySelectorAll("g[clip-path]")
    .forEach((g) => g.removeAttribute("clip-path"))

  const tl = gsap.timeline({ onComplete: done })
  q(".panel, .ltr").forEach((el: Element) => {
    const dx = mid(el).x - from.x
    const dy = mid(el).y - from.y
    const d = Math.hypot(dx, dy) || 1
    const wait = d / 2200 // near cards react first

    tl.to(
      el,
      {
        scale: 0.86,
        transformOrigin: "50% 50%",
        duration: 0.14,
        ease: "power2.out",
        overwrite: true,
      },
      wait
    ).to(
      el,
      {
        x: `+=${(dx / d) * 900}`,
        y: `+=${(dy / d) * 900 + 150}`,
        rotation: gsap.utils.random(-160, 160),
        scale: 1.25,
        duration: 0.7,
        ease: "power2.in",
      },
      wait + 0.14
    )
  })
  return tl
}