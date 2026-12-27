import { useRef } from "react"
import gsap from "gsap"
import { useGSAP } from "@gsap/react"
import { cn } from "@/lib/utils"

gsap.registerPlugin(useGSAP)

type Project = {
  title: string
  tag?: string
  date?: string
  points: string[]
  stack?: string[]
  href?: string
}

const PROJECTS: Project[] = [
  {
    title: "BINHI",
    tag: "A reforestation offset for reforestation and rainfall",
    date: "Sep 2026 – Oct 2026",
    points: [
      "Designed and developed a system based on the 2023 DENR report of trees cut and the top regions for wood and forestry products, which simulates rain and flooding probability.",
      "Built in PAGASA 1991–2020 rainfall normals.",
    ],
    stack: ["React", "TypeScript", "FastAPI"],
  },
  {
    title: "AI Factory Growth Equity Engine",
    date: "Jun 2026 – Aug 2026",
    points: [
      "Designed and built an 8-agent pipeline that scores about 30 public companies on AI-factory and data-center exposure and produces a ranked Top 20 investor report.",
      "Developed a composite scoring model (moat, operating margin, 3-year revenue CAGR and risk multiplier) weighted across five value-chain segments.",
      "Verified company data against primary sources, correcting 12 of 30 entries.",
      "Calibrated agent outputs against a golden set, measuring MAE and run-to-run stability, and improved growth-forecast MAE from 3.08 to 1.50.",
      "Built a Streamlit front end that runs the pipeline and shows ranked results with company profiles.",
    ],
    stack: ["LangGraph", "Streamlit", "Python", "Gemini"],
  },
  {
    title: "MMG CPs Log Monitoring",
    tag: "Radio advertisement monitoring. Frontend Developer and Designer, internship at MBC Media Group",
    date: "May 2026 – Aug 2026",
    points: [
      "Designed the interface and built the React 19 + TypeScript dashboard for viewing airing logs, and presented the system.",
      "Worked in a team on a full-stack system, deployed on a department’s local network, that monitors daily changes in the airing of radio ads.",
      "Managed server and client state with TanStack Query and Zustand, with TanStack Router for navigation.",
    ],
    stack: ["Slim 4", "MySQL", "React 19", "TypeScript", "TanStack", "Zustand"],
  },
  {
    title: "Heated Rivalry: Ice Bound Duel",
    tag: "Fan-made hockey arcade game",
    date: "Feb 2026 – Apr 2026",
    points: [
      "Designed and developed a 5-stage hockey arcade game with all visual assets self-made, with no AI or stock assets.",
      "Inspired by Rachel Reid’s Game Changers novel series.",
    ],
    stack: ["JavaScript", "Tailwind CSS"],
  },
  {
    title: "Aerosaur",
    tag: "Smart air purifier and air quality monitoring system",
    date: "Jun 2025 – Mar 2026",
    points: [
      "Architected REST APIs and webhook integrations for the premium subscription system, enabling real-time event handling and automated billing.",
      "Led backend development across two semesters in Agile/Scrum, contributing to architecture decisions, DynamoDB schema design and sprint planning.",
    ],
    stack: ["REST APIs(Express)", "Webhooks", "AWS"],
  },
  {
    title: "NeowSap",
    tag: "HR management system",
    date: "Sep 2025 – Oct 2025",
    points: [
      "Engineered a BIR-compliant payroll and tax deduction system applying Philippine law brackets and statutory deductions per compensation tier.",
      "Interviewed HR practitioners to define requirements and ran QA testing across three user roles (HR, Employee, Guest).",
    ],
    stack: ['PHP', 'Laravel', 'React', 'Tailwind CSS'],
  },
]

function Card({ project, red }: { project: Project; red: boolean }) {
  const summary = project.tag ?? project.points[0]
  const details = project.tag ? project.points : project.points.slice(1)

  return (
    <article
      className={cn(
        "pj flex flex-col gap-3 p-8",
        red ? "bg-hm-red text-white" : "bg-paper text-hm-blue dark:text-white"
      )}
    >
      {project.date && <p className="text-xs font-semibold">{project.date}</p>}
      <h2 className="font-display text-4xl leading-none tracking-wide">
        {project.title}
      </h2>
      <span
        aria-hidden="true"
        className="pj-rule h-0.5 w-20 origin-left bg-current"
      />
      <p className="text-sm font-semibold">{summary}</p>
      <details className="text-sm">
        <summary className="cursor-pointer py-2 font-semibold underline underline-offset-4">
          More about this
        </summary>
        <ul className="list-disc space-y-1 pl-4">
          {details.map((p) => (
            <li key={p}>{p}</li>
          ))}
        </ul>
      </details>
      {project.stack && (
        <ul className="mt-auto flex flex-wrap gap-2 pt-2">
          {project.stack.map((s) => (
            <li key={s} className="border border-current px-2 py-1 text-xs">
              {s}
            </li>
          ))}
        </ul>
      )}
      {project.href && (
        <a
          href={project.href}
          target="_blank"
          rel="noreferrer"
          className="font-display text-xl tracking-wider underline"
        >
          Open project
        </a>
      )}
    </article>
  )
}

export default function Projects() {
  const ref = useRef<HTMLDivElement>(null)

  useGSAP(
    (_ctx, contextSafe) => {
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) return
      const cards = gsap.utils.toArray<HTMLElement>(".pj", ref.current)
      gsap.set(cards, { autoAlpha: 0 })

      const reveal = contextSafe!((el: Element, i: number) => {
        gsap
          .timeline({ delay: 0.3 + i * 0.12 })
          .set(el, { autoAlpha: 1 })
          .fromTo(
            el,
            { clipPath: "inset(0% 0% 100% 0%)" },
            {
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.1,
              ease: "expo.inOut",
              clearProps: "clipPath",
            },
            0
          )
          .from(
            el.querySelector(".pj-rule"),
            { scaleX: 0, duration: 0.8, ease: "expo.out" },
            0.7
          )
      })
      const io = new IntersectionObserver(
        (entries) => {
          entries
            .filter((e) => e.isIntersecting)
            .forEach((e, i) => {
              io.unobserve(e.target)
              reveal(e.target, i)
            })
        },
        { threshold: 0.1 }
      )
      cards.forEach((c) => io.observe(c))
      return () => io.disconnect()
    },
    { scope: ref }
  )

  return (
    <div ref={ref} className="grid gap-2 md:grid-cols-2">
      {PROJECTS.map((p, i) => (
        <Card key={p.title} project={p} red={[0, 3, 4].includes(i)} />
      ))}
    </div>
  )
}
