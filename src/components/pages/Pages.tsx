import { useRef, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"

// two rows always fill the screen, level with the side tiles
const GRID =
  "grid gap-2 md:auto-rows-[minmax(calc(50cqh-4px),auto)] md:grid-cols-2"

function Panel({
  title,
  red,
  className,
  children,
}: {
  title: string
  red?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <article
      className={cn(
        "hm-in group relative flex flex-col justify-center overflow-hidden p-8",
        red ? "bg-hm-red text-white" : "bg-paper text-hm-blue dark:text-white",
        className
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-0 origin-bottom scale-y-0 transition-transform duration-500 group-hover:scale-y-100",
          red ? "bg-hm-blue" : "bg-hm-red"
        )}
      />
      {red && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 border-4 border-white"
        />
      )}
      <div className="relative transition-colors duration-500 group-hover:text-white">
        <h2 className="font-display text-4xl tracking-wide md:text-5xl">
          {title}
        </h2>
        <span className="stripe my-3 block h-0.5 w-20 origin-left bg-current" />
        <div className="text-sm font-semibold">{children}</div>
      </div>
    </article>
  )
}

function Art({ icon, className }: { icon: IconKey; className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={cn("hm hm-in relative min-h-52 bg-paper text-hm-red", className)}
    >
      <Doodle
        icon={icon}
        className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]"
      />
    </div>
  )
}

function Photo() {
  return (
    <figure className="hm-in group relative min-h-96 bg-paper md:row-span-2">
      <div className="absolute inset-3 overflow-hidden border-4 border-hm-red">
        <img
          src="/RahiemFormal.jpg"
          alt="Rahiem Reyel"
          className="size-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
        />
      </div>
    </figure>
  )
}

export function About() {
  return (
    <div className={GRID}>
      <Photo />
      <Panel title="RAHIEM REYEL" red>
        <p>
          An Aspiring Software Engineer & Full-Stack Developer, Future MSCS
          Graduate, Professor of Computer Science, and Physician specializing in
          Emergency Medicine.
        </p>
        <p className="mt-4 font-display text-3xl tracking-wide">
          {"I'll tell you about me"}
        </p>
      </Panel>
      <Panel title="CASE FILE">
        <p>Mid-May to late August 2026</p>
        <p className="mt-2">Full-Stack Developer intern at MBC Media Group</p>
        <p className="mt-2">
          Built a radio advertisement monitoring system with a Slim 4 and MySQL
          backend and a React dashboard.
        </p>
      </Panel>
    </div>
  )
}

// fill in "by" with the issuer and year; it stays hidden while empty
const CERTS = [
  { title: "AI for Beginners", by: "", image: "/certs/AIForBeginners.jpg" },
  { title: "Data Analytics", by: "", image: "/certs/DataAnalytics.jpg" },
  { title: "Digital Business", by: "", image: "/certs/Digital Business.jpg" },
  { title: "DSA in JavaScript", by: "", image: "/certs/DSAJavaScript.jpg" },
  { title: "Leadership", by: "", image: "/certs/LeaderShip.jpg" },
  { title: "Responsive Web Design", by: "", image: "/certs/ResponsiveWebDesign.jpg" },
]

function Cert({ title, by, image }: (typeof CERTS)[number]) {
  const dialog = useRef<HTMLDialogElement>(null)

  return (
    <article className="hm-in flex min-h-72 flex-col bg-paper p-3 text-hm-blue md:min-h-52 dark:text-white">
      <button
        type="button"
        aria-label={`View ${title}`}
        onClick={() => dialog.current?.showModal()}
        className="group relative min-h-0 flex-1 cursor-zoom-in overflow-hidden border-4 border-hm-red"
      >
        <img
          src={image}
          alt=""
          className="absolute inset-0 size-full object-contain p-2 transition-transform duration-500 group-hover:scale-105"
        />
      </button>
      <h2 className="mt-2 font-display text-3xl tracking-wide">{title}</h2>
      {by && <p className="text-sm font-semibold">{by}</p>}

      <dialog
        ref={dialog}
        aria-label={title}
        onClick={(e) => e.currentTarget.close()}
        className="m-auto cursor-zoom-out bg-white p-2 backdrop:bg-hm-blue/90"
      >
        <form method="dialog">
          <button aria-label="Close">
            <img src={image} alt={title} className="max-h-[88svh] max-w-[90vw]" />
          </button>
        </form>
      </dialog>
    </article>
  )
}

export function Certs() {
  return (
    <div className={cn(GRID, "md:grid-cols-3")}>
      {CERTS.map((c) => (
        <Cert key={c.image} {...c} />
      ))}
    </div>
  )
}

const LINKS = [
  { name: "EMAIL", href: "", text: "rahiemreyel@gmail.com" },
  { name: "GITHUB", href: "", text: "github.com/LesNicknicky" },
  { name: "LINKEDIN", href: "", text: "https://www.linkedin.com/in/rahiem-reyel-29648a384/" },
]

export function Contact() {
  return (
    <div className={GRID}>
      <Art icon="postbox" />
      {LINKS.map((l, i) => (
        <Panel key={l.name} title={l.name} red={i === 0}>
          {l.href ? (
            <a className="underline underline-offset-4" href={l.href}>
              {l.text}
            </a>
          ) : (
            <p>{l.text}</p>
          )}
        </Panel>
      ))}
    </div>
  )
}