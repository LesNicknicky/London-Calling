import type { RefObject } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

const { random, toArray } = gsap.utils;

export function useShellMotion(ref: RefObject<HTMLDivElement | null>, page: string) {
  /* navbar drops once */
  useGSAP(
    () => {
      gsap.from('.nav-cell', { yPercent: -130, rotation: () => random(-8, 8), duration: 0.9, ease: 'bounce.out', stagger: 0.07 });
    },
    { scope: ref },
  );

  /* everything else replays on each page */
  useGSAP(
    (_ctx, contextSafe) => {
      const root = ref.current!;
      const safe = contextSafe!;
      const q = gsap.utils.selector(root);
      const tiles = toArray<HTMLElement>('.tile', root);
      const loops = !matchMedia('(prefers-reduced-motion: reduce)').matches;
      const off: Array<() => void> = [];
      const on = (el: EventTarget, type: string, fn: (e: Event) => void) => {
        const f = safe(fn);
        el.addEventListener(type, f);
        off.push(() => el.removeEventListener(type, f));
      };

      gsap.set(tiles, { transformPerspective: 700 });

      /* entrance: colour shutters, tiles flip in, lines draw, title slams down */
      gsap.timeline()
        .fromTo(q('.wipe'), { scaleY: 1 }, { scaleY: 0, transformOrigin: (i: number) => (i % 2 ? '50% 100%' : '50% 0%'), duration: 0.7, ease: 'power4.inOut', stagger: 0.07 })
        .from(tiles, { rotationY: 100, scale: 0.4, autoAlpha: 0, duration: 0.9, ease: 'back.out(1.8)', stagger: { amount: 0.5, from: 'random' } }, 0.35)
        .fromTo(q('.tile .sk'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 1, stagger: { amount: 0.8, from: 'random' } }, 0.5)
        .from(q('.ch'), { yPercent: -180, rotation: () => random(-45, 45), autoAlpha: 0, duration: 1, ease: 'bounce.out', stagger: 0.07 }, 0.45)
        .from(q('.page-body'), { x: -80, autoAlpha: 0, duration: 0.6, ease: 'power3.out' }, 1.1);

      /* tile hover and click */
      tiles.forEach((t) => {
        on(t, 'pointerenter', () => {
          gsap.to(t, { scale: 1.07, rotation: random(-3, 3), zIndex: 10, duration: 0.4, ease: 'back.out(3)' });
          gsap.fromTo(t.querySelectorAll('.sk'), { drawSVG: '0%' }, { drawSVG: '100%', duration: 0.6, stagger: 0.01, overwrite: true });
        });
        on(t, 'pointerleave', () => gsap.to(t, { scale: 1, rotation: 0, zIndex: 0, duration: 0.6, ease: 'elastic.out(1,0.4)' }));
        on(t, 'click', () => {
          gsap.timeline()
            .to(t, { rotationY: 90, duration: 0.18, ease: 'power2.in' })
            .add(() => { t.toggleAttribute('data-red'); })
            .fromTo(t, { rotationY: -90 }, { rotationY: 0, duration: 0.7, ease: 'back.out(2.5)', immediateRender: false });
        });
      });

      /* confetti burst on every click */
      const bits = q('.bit');
      on(root, 'click', (e) => {
        const { clientX: x, clientY: y } = e as MouseEvent;
        gsap.fromTo(bits,
          { x, y, scale: 1, rotation: 0, autoAlpha: 1 },
          { x: () => x + random(-160, 160), y: () => y + random(-120, 180), rotation: () => random(-540, 540), scale: 0, autoAlpha: 0, duration: 1, ease: 'power3.out', overwrite: true });
      });

      /* title letters jump */
      q('.ch').forEach((c: Element) =>
        on(c, 'pointerenter', () => gsap.fromTo(c, { y: 0 }, { y: -24, duration: 0.2, yoyo: true, repeat: 1, ease: 'power2.out' })),
      );

      /* nav labels spring */
      q('nav a').forEach((a: Element) =>
        on(a, 'pointerenter', () =>
          gsap.fromTo(a.querySelector('span:last-child'), { rotation: -12, scale: 1.4 }, { rotation: 0, scale: 1, duration: 0.9, ease: 'elastic.out(1,0.3)' }),
        ),
      );

      /* mouse parallax on the drawings */
      const movers = q('.tile .art').map((a: Element, i: number) => ({
        x: gsap.quickTo(a, 'x', { duration: 0.6, ease: 'power3' }),
        y: gsap.quickTo(a, 'y', { duration: 0.6, ease: 'power3' }),
        d: i % 2 ? -18 : 18,
      }));
      on(window, 'pointermove', (e) => {
        const { clientX, clientY } = e as PointerEvent;
        movers.forEach((m) => {
          m.x((clientX / innerWidth - 0.5) * m.d);
          m.y((clientY / innerHeight - 0.5) * m.d);
        });
      });

      if (loops) {
        gsap.to(q('.float'), { y: -5, duration: 1.8, yoyo: true, repeat: -1, ease: 'sine.inOut', stagger: 0.3 });
        gsap.to(q('.steam'), { y: -7, opacity: 0.2, duration: 1.1, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.fromTo(q('.rain path'), { y: -10, opacity: 1 }, { y: 14, opacity: 0, duration: 0.6, ease: 'none', stagger: { each: 0.12, repeat: -1 } });
        gsap.to(q('.cursor'), { x: -7, y: 9, duration: 0.7, yoyo: true, repeat: -1, ease: 'sine.inOut' });
        gsap.to(q('.bubble'), { rotation: 10, scale: 1.15, transformOrigin: '80% 100%', duration: 0.3, yoyo: true, repeat: -1, repeatDelay: 0.7 });
        gsap.to(q('.hand-m'), { rotation: 360, svgOrigin: '45 84', duration: 5, repeat: -1, ease: 'none' });
        gsap.to(q('.hand-h'), { rotation: 360, svgOrigin: '45 84', duration: 60, repeat: -1, ease: 'none' });
        gsap.to(q('.wheel'), { rotation: 360, svgOrigin: '85 58', duration: 12, repeat: -1, ease: 'none' });
        gsap.to(q('[data-icon="jack"] .float'), { skewY: 7, duration: 0.5, yoyo: true, repeat: -1, ease: 'sine.inOut' });

        /* title ripple */
        gsap.timeline({ repeat: -1, repeatDelay: 3, delay: 2.5 })
          .to(q('.ch'), { keyframes: { scaleY: [1, 1.2, 1] }, transformOrigin: '50% 100%', duration: 0.4, stagger: 0.06 });

        /* the bus drives across; click to floor it */
        const bus = q('.bus')[0] as HTMLElement;
        const drive = gsap.fromTo(bus, { x: -240 }, { x: () => bus.parentElement!.clientWidth, duration: 11, repeat: -1, repeatDelay: 1, ease: 'none', repeatRefresh: true });
        gsap.to(q('.bus svg'), { y: -3, duration: 0.14, yoyo: true, repeat: -1 });
        gsap.to(q('.bus .head'), { y: -3, duration: 0.25, stagger: { each: 0.07, yoyo: true, repeat: -1 } });
        on(bus, 'click', () => gsap.fromTo(drive, { timeScale: 7 }, { timeScale: 1, duration: 1.6 }));

        /* a random tile shows off */
        const show = safe(() => {
          const visible = tiles.filter((t) => t.offsetParent);
          gsap.fromTo(random(visible), { rotationY: 0 }, { rotationY: 360, duration: 1, ease: 'back.inOut(1.4)' });
        });
        const id = window.setInterval(show, 2800);
        off.push(() => clearInterval(id));
      }

      return () => off.forEach((fn) => fn());
    },
    { scope: ref, dependencies: [page], revertOnUpdate: true },
  );
}