import { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { DrawSVGPlugin } from 'gsap/DrawSVGPlugin';
import { cn } from '@/lib/utils';
import { Doodle } from '@/components/site/Tile';
import type { IconKey } from '@/components/landing/icons';

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

type Project = { title: string; tag?: string; date?: string; points: string[]; stack?: string[]; href?: string };

const PROJECTS: Project[] = [
  {
    title: 'BINHI',
    tag: 'A reforestation offset for reforestation and rainfall',
    date: 'Sep 2026 – Oct 2026',
    points: [
      'Designed and developed a system based on the 2023 DENR report of trees cut and the top regions for wood and forestry products, which simulates rain and flooding probability.',
      'Built in PAGASA 1991–2020 rainfall normals.',
    ],
    stack: ['React', 'TypeScript', 'FastAPI'],
  },
  {
    title: 'AI Factory Growth Equity Engine',
    date: 'Jun 2026 – Aug 2026',
    points: [
      'Designed and built an 8-agent pipeline that scores about 30 public companies on AI-factory and data-center exposure and produces a ranked Top 20 investor report.',
      'Developed a composite scoring model (moat, operating margin, 3-year revenue CAGR and risk multiplier) weighted across five value-chain segments.',
      'Verified company data against primary sources, correcting 12 of 30 entries.',
      'Calibrated agent outputs against a golden set, measuring MAE and run-to-run stability, and improved growth-forecast MAE from 3.08 to 1.50.',
      'Built a Streamlit front end that runs the pipeline and shows ranked results with company profiles.',
    ],
    stack: ['LangGraph', 'Streamlit', 'Python', 'Gemini'],
  },
  {
    title: 'MMG CPs Log Monitoring',
    tag: 'Radio advertisement monitoring. Full-Stack Developer, internship at MBC Media Group',
    date: 'May 2026 – Aug 2026',
    points: [
      'Built a full-stack system, deployed on a department’s local network, that monitors daily changes in the airing of radio ads.',
      'Developed a Slim 4 REST backend with MySQL for airing logs, and a React 19 + TypeScript dashboard to view them.',
      'Managed server and client state with TanStack Query and Zustand, with TanStack Router for navigation.',
    ],
    stack: ['Slim 4', 'MySQL', 'React 19', 'TypeScript', 'TanStack', 'Zustand'],
  },
  {
    title: 'Heated Rivalry: Ice Bound Duel',
    tag: 'Fan-made hockey arcade game',
    date: 'Feb 2026 – Apr 2026',
    points: [
      'Designed and developed a 5-stage hockey arcade game with all visual assets self-made, with no AI or stock assets.',
      'Inspired by Rachel Reid’s Game Changers novel series.',
    ],
    stack: ['JavaScript', 'Tailwind CSS'],
  },
  {
    title: 'Aerosaur',
    tag: 'Smart air purifier and air quality monitoring system',
    date: 'Jun 2025 – Mar 2026',
    points: [
      'Architected REST APIs and webhook integrations for the premium subscription system, enabling real-time event handling and automated billing.',
      'Led backend development across two semesters in Agile/Scrum, contributing to architecture decisions, DynamoDB schema design and sprint planning.',
    ],
    stack: ['REST APIs(Express)', 'Webhooks', 'AWS',],
  },
  {
    title: 'NeowSap',
    tag: 'HR management system',
    date: 'Sep 2025 – Oct 2025',
    points: [
      'Engineered a BIR-compliant payroll and tax deduction system applying Philippine law brackets and statutory deductions per compensation tier.',
      'Interviewed HR practitioners to define requirements and ran QA testing across three user roles (HR, Employee, Guest).',
    ],
  },
];

const SHOWN = 'inset(0% 0% 0% 0%)';
const HIDDEN = 'inset(0% 0% 100% 0%)';

function Card({ project, red, className }: { project: Project; red?: boolean; className?: string }) {
  return (
    <article tabIndex={0} className={cn('pj pj-card group relative overflow-hidden outline-none', red ? 'bg-hm-red text-white' : 'bg-paper text-ink', className)}>
      <div aria-hidden="true" className={cn('pj-wipe absolute inset-0', red ? 'bg-hm-blue' : 'bg-hm-red')} />
      {red && <div aria-hidden="true" className="pointer-events-none absolute inset-3 border-4 border-white" />}
      <div className="relative flex h-full flex-col gap-3 p-8 transition-colors duration-300 group-hover:text-white group-focus-visible:text-white">
        {project.date && <p className="text-xs font-semibold">{project.date}</p>}
        <h2 className={cn('font-display leading-none tracking-wide', red ? 'text-5xl md:text-6xl' : 'text-3xl md:text-4xl')}>
          {project.title.split(' ').map((word, i) => (
            <span key={i} className="mr-[0.25em] inline-block overflow-hidden align-bottom">
              <span className="pj-word inline-block">{word}</span>
            </span>
          ))}
        </h2>
        {project.tag && <p className="text-sm font-semibold">{project.tag}</p>}
        <span aria-hidden="true" className="pj-rule h-0.5 w-20 shrink-0 origin-left bg-current" />
        <ul className="max-w-prose list-disc space-y-1 pl-4 text-sm">
          {project.points.map((p) => <li key={p}>{p}</li>)}
        </ul>
        {project.stack && (
          <ul className="mt-auto flex flex-wrap gap-2 pt-2">
            {project.stack.map((s) => <li key={s} className="border border-current px-2 py-1 text-xs">{s}</li>)}
          </ul>
        )}
        {project.href && <a href={project.href} target="_blank" rel="noreferrer" className="font-display text-xl tracking-wider underline underline-offset-4">Open project</a>}
      </div>
    </article>
  );
}

function Art({ icon, className }: { icon: IconKey; className?: string }) {
  return (
    <div aria-hidden="true" className={cn('pj relative min-h-52 bg-paper text-hm-red [&_.sk]:[stroke-width:1.2]', className)}>
      <Doodle icon={icon} className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]" />
    </div>
  );
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null);

  useGSAP(
    (_ctx, contextSafe) => {
      const root = ref.current!;
      const safe = contextSafe!;
      const q = gsap.utils.selector(root);
      const off: Array<() => void> = [];
      const on = (el: Element, type: string, fn: (e: Event) => void) => {
        const f = safe(fn);
        el.addEventListener(type, f);
        off.push(() => el.removeEventListener(type, f));
      };

      gsap.set(q('.pj'), { autoAlpha: 0 });
      gsap.set(q('.pj-wipe'), { xPercent: -101 });

      const reveal = safe((el: Element, i: number) => {
        const tl = gsap.timeline({ delay: i * 0.12 })
        .set(el, { autoAlpha: 1 })
        .fromTo(el, { clipPath: HIDDEN }, { clipPath: SHOWN, duration: 1.2, ease: 'expo.inOut', clearProps: 'clipPath' }, 0);
        const words = el.querySelectorAll('.pj-word');
        const rule = el.querySelector('.pj-rule');
        const lines = el.querySelectorAll('.sk');
        if (words.length) tl.from(words, { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.07 }, 0.6);
        if (rule) tl.from(rule, { scaleX: 0, duration: 0.8, ease: 'expo.out' }, 0.9);
        if (lines.length) tl.fromTo(lines, { drawSVG: '50% 50%' }, { drawSVG: '0% 100%', duration: 1.6, ease: 'power2.inOut', stagger: { amount: 1, from: 'random' } }, 0.5);
      });
      const io = new IntersectionObserver((entries) => {
        entries.filter((e) => e.isIntersecting).forEach((e, i) => { io.unobserve(e.target); reveal(e.target, i + 2); });
      }, { threshold: 0.1 });
      q('.pj').forEach((el: Element) => io.observe(el));

      const edge = (card: Element, e: Event) => {
        const r = card.getBoundingClientRect();
        const { clientX, clientY } = e as PointerEvent;
        const x = (clientX - r.left) / r.width - 0.5;
        const y = (clientY - r.top) / r.height - 0.5;
        return Math.abs(x) > Math.abs(y) ? { xPercent: x > 0 ? 101 : -101, yPercent: 0 } : { xPercent: 0, yPercent: y > 0 ? 101 : -101 };
      };
      const cover = { xPercent: 0, yPercent: 0, duration: 0.7, ease: 'expo.out', overwrite: true };

      q('.pj-card').forEach((card: HTMLElement) => {
        const wipe = card.querySelector('.pj-wipe');
        on(card, 'pointerenter', (e) => gsap.fromTo(wipe, edge(card, e), { ...cover }));
        on(card, 'pointerleave', (e) => {
          if (!card.matches(':focus-visible')) gsap.to(wipe, { ...edge(card, e), duration: 0.6, ease: 'expo.inOut', overwrite: true });
        });
        on(card, 'focus', () => {
          if (card.matches(':focus-visible')) gsap.to(wipe, { ...cover });
        });
        on(card, 'blur', () => gsap.to(wipe, { xPercent: -101, duration: 0.5, overwrite: true }));
      });

      if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
        gsap.to(q('.rose'), { rotation: 360, svgOrigin: '50 60', duration: 30, repeat: -1, ease: 'none' });
        gsap.to(q('.heart'), { scale: 1.2, transformOrigin: '50% 50%', duration: 0.5, yoyo: true, repeat: -1, repeatDelay: 0.4 });
      }

      return () => { io.disconnect(); off.forEach((fn) => fn()); };
    },
    { scope: ref },
  );

  const [feature, ...rest] = PROJECTS;
  const odd = PROJECTS.length % 2 === 1;

  return (
    <div ref={ref} className="grid grid-cols-1 gap-2 bg-hm-blue p-2 md:grid-cols-6">
      <Card project={feature} red className="md:col-span-4" />
      <Art icon="arch" className="md:col-span-2" />
      {rest.map((p, i) => (
        <Card key={p.title} project={p} className={odd && i === rest.length - 1 ? 'md:col-span-4' : 'md:col-span-3'} />
      ))}
      <Art icon="tier" className={odd ? 'md:col-span-2' : 'md:col-span-6'} />
    </div>
  );
}