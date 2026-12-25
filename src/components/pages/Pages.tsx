import { useRef, useState, type ReactNode } from "react"
import { cn } from "@/lib/utils"
import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"

const GRID = "grid gap-2 md:auto-rows-[minmax(16rem,auto)] md:grid-cols-2"

function Panel({
  title,
  red,
  children,
}: {
  title: string
  red?: boolean
  children: ReactNode
}) {
  return (
    <article
      className={cn(
        "hm-in group relative flex flex-col justify-center overflow-hidden p-8",
        red ? "bg-hm-red text-white" : "bg-paper text-hm-blue dark:text-white"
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

function Art({ icon }: { icon: IconKey }) {
  return (
    <div className="hm hm-in flex min-h-64 flex-col bg-paper p-5 text-hm-red">
      <div aria-hidden="true" className="relative flex-1">
        <Doodle icon={icon} className="absolute inset-0 h-full w-full" />
      </div>
      <p className="pt-3 text-center font-display text-3xl tracking-wide">
        Fancy a tea? Contact me
      </p>
    </div>
  )
}

// fill in "by" with the issuer and year; it stays hidden while empty
const CERTS = [
  { title: "AI for Beginners", by: "HP LIFE · 2026", image: "/certs/AIForBeginners.jpg" },
  { title: "Data Analytics", by: "HP LIFE · 2026", image: "/certs/DataAnalytics.jpg" },
  { title: "Digital Business", by: "2025", image: "/certs/Digital Business.jpg" },
  { title: "DSA in JavaScript", by: "freeCodeCamp · 2026", image: "/certs/DSAJavaScript.jpg" },
  { title: "Leadership", by: "2025", image: "/certs/LeaderShip.jpg" },
  { title: "Responsive Web Design", by: "freeCodeCamp · 2025", image: "/certs/ResponsiveWebDesign.jpg" },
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
            <img
              src={image}
              alt={title}
              className="max-h-[88svh] max-w-[90vw]"
            />
          </button>
        </form>
      </dialog>
    </article>
  )
}
const GROUPS = [
  { heading: "Hire Material", titles: ["AI for Beginners", "Data Analytics", "DSA in JavaScript", "Responsive Web Design"] },
  { heading: "Team Material", titles: ["Leadership", "Digital Business"] },
]

export function Certs() {
  return (
    <div className="flex flex-col gap-2">
      {GROUPS.map((g) => (
        <section key={g.heading} className="flex flex-col gap-2">
          <h2 className="hm-in bg-hm-red px-6 py-3 text-center font-display text-4xl tracking-wide text-white">
            {g.heading}
          </h2>
          <div className="grid gap-2 md:grid-cols-2">
            {CERTS.filter((c) => g.titles.includes(c.title)).map((c) => (
              <Cert key={c.image} {...c} />
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}

const LINKS = [
  {
    name: "EMAIL",
    href: "mailto:rahiemreyel@gmail.com",
    text: "rahiemreyel@gmail.com",
  },
  {
    name: "GITHUB",
    href: "https://github.com/LesNicknicky",
    text: "github.com/LesNicknicky",
  },
  {
    name: "LINKEDIN",
    href: "https://www.linkedin.com/in/rahiem-reyel-29648a384/",
    text: "linkedin.com/in/rahiem-reyel",
  },
]

export function Contact() {
  const [copied, setCopied] = useState(false)

  return (
    <div className={GRID}>
      <Art icon="postbox" />
      {LINKS.map((l, i) => (
        <Panel key={l.name} title={l.name} red={i === 0}>
          <a
            className="break-all underline underline-offset-4 after:absolute after:-inset-[100vmax]"
            href={l.href}
            {...(l.href.startsWith("http") && {
              target: "_blank",
              rel: "noreferrer",
            })}
          >
            {l.text}
          </a>
          {i === 0 && (
            <button
              type="button"
              className="relative z-10 mt-3 block border-2 border-current px-3 py-2"
              onClick={() =>
                navigator.clipboard
                  .writeText(l.text)
                  .then(() => setCopied(true))
              }
            >
              {copied ? "Email copied" : "Copy email"}
            </button>
          )}
        </Panel>
      ))}
    </div>
  )
}
