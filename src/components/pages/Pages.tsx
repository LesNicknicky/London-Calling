import type { ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"

const GRID =
  "grid gap-2 bg-hm-blue p-2 md:auto-rows-[minmax(200px,auto)] md:grid-cols-6"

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
        "hm-in group relative overflow-hidden p-8",
        red ? "bg-hm-red text-white" : "bg-paper text-ink",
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
      className={cn(
        "hm hm-in relative min-h-52 bg-paper text-hm-red",
        className
      )}
    >
      <Doodle
        icon={icon}
        className="absolute inset-5 h-[calc(100%-2.5rem)] w-[calc(100%-2.5rem)]"
      />
    </div>
  )
}

export function About() {
  return (
    <div className={GRID}>
      <Panel title="RAHIEM REYEL" red className="md:col-span-4">
        <p>
          Frontend and aspiring fullstack. I pay attention to details, mostly.
        </p>
      </Panel>
      <Art icon="guard" className="md:col-span-2" />
      <Art icon="books" className="md:col-span-2" />
      <Panel title="CASE FILE" className="md:col-span-4">
        <p>Mid-May to late August 2026</p>
        <p className="mt-2">Frontend Developer intern at MBC Media Group</p>
        <p className="mt-2">Built a radio advertisement monitoring system with a Slim 4 and MySQL backend and a React dashboard.</p>
      </Panel>
    </div>
  )
}

const CERTS = ["[Certificate one]", "[Certificate two]", "[Certificate three]"]

export function Certs() {
  return (
    <div className={GRID}>
      {CERTS.map((name, i) => (
        <Panel key={name} title={name} red={i === 0} className="md:col-span-2">
          <p>[Issuer], [year]</p>
        </Panel>
      ))}
      <Art icon="crown" className="md:col-span-6" />
    </div>
  )
}

const LINKS = [
  { name: "EMAIL", href: "", text: "[your email]" },
  { name: "GITHUB", href: "", text: "[your GitHub]" },
  { name: "LINKEDIN", href: "", text: "[your LinkedIn]" },
]

export function Contact() {
  return (
    <div className={GRID}>
      <Art icon="postbox" className="md:col-span-2 md:row-span-2" />
      {LINKS.map((l, i) => (
        <Panel
          key={l.name}
          title={l.name}
          red={i === 0}
          className="md:col-span-4"
        >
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
