import { useState } from "react"
import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"

const EMAIL = "rahiemreyel@gmail.com"

const AIRMAIL = {
  background:
    "repeating-linear-gradient(135deg, var(--hm-red) 0 16px, #fff 16px 28px, var(--hm-blue) 28px 44px, #fff 44px 56px)",
}

const STOPS: { title: string; line: string; text: string; href: string; icon: IconKey }[] = [
  {
    title: "Catch the bus",
    line: "Next stop: my code.",
    text: "github.com/LesNicknicky",
    href: "https://github.com/LesNicknicky",
    icon: "busSide",
  },
  {
    title: "Give us a ring",
    line: "Professionally, of course.",
    text: "linkedin.com/in/rahiem-reyel",
    href: "https://www.linkedin.com/in/rahiem-reyel-29648a384/",
    icon: "phone",
  },
]

const SKYLINE: IconKey[] = ["ben", "bridge", "umbrella", "busSide", "phone"]

export function Contact() {
  const [copied, setCopied] = useState(false)

  return (
    <div className="grid gap-2 md:grid-cols-6">
      {/* pillar box */}
      <div className="hm-in relative flex flex-col items-center justify-center gap-4 bg-hm-red p-8 text-center text-white md:col-span-2">
        <span aria-hidden="true" className="absolute inset-3 border-4 border-white" />
        <span aria-hidden="true" className="hm h-60 w-48">
          <Doodle icon="postbox" className="size-full" />
        </span>
        <p className="font-display text-4xl tracking-wide">Fancy a tea?</p>
        <p className="max-w-56 text-sm font-semibold">
          Pop a letter in. I'll be perfectly calm about it.
        </p>
      </div>

      {/* airmail postcard */}
      <article className="hm-in p-4 md:col-span-4" style={AIRMAIL}>
        <div className="grid h-full gap-6 bg-white p-8 text-hm-blue sm:grid-cols-[1fr_auto]">
          <div className="self-center">
            <h2 className="font-display text-5xl tracking-wide md:text-6xl">Send a letter</h2>
            <span className="stripe my-4 block h-1 w-20 origin-left bg-hm-red" />
            <p className="text-sm font-semibold">To: Rahiem, somewhere near a kettle</p>
            <a
              href={`mailto:${EMAIL}`}
              className="mt-2 block break-all font-display text-3xl tracking-wide underline underline-offset-4"
            >
              {EMAIL}
            </a>
            <button
              type="button"
              className="mt-5 bg-hm-red px-5 py-3 text-sm font-bold text-white shadow-[4px_4px_0_var(--hm-blue)] active:translate-y-1 active:shadow-none"
              onClick={() =>
                navigator.clipboard.writeText(EMAIL).then(() => setCopied(true))
              }
            >
              {copied ? "Email copied" : "Copy email"}
            </button>
          </div>

          {/* stamp and postmark */}
          <div aria-hidden="true" className="relative hidden w-36 sm:block">
            <span className="hm absolute right-0 top-0 h-32 w-24 rotate-3 border-4 border-dashed border-hm-red p-2 text-hm-red">
              <Doodle icon="ben" className="size-full" />
            </span>
            <span className="absolute right-12 top-20 grid size-24 -rotate-12 place-items-center rounded-full border-4 border-double border-current text-center font-display text-xl leading-none opacity-70">
              LONDON
              <br />
              POST
            </span>
          </div>
        </div>
      </article>

      {STOPS.map((s) => (
        <article
          key={s.title}
          className="hm-in relative flex items-center gap-5 bg-paper p-8 text-hm-blue transition-transform hover:-rotate-1 md:col-span-3 dark:text-white"
        >
          <span aria-hidden="true" className="hm h-28 w-28 shrink-0 text-hm-red">
            <Doodle icon={s.icon} className="size-full" />
          </span>
          <div className="min-w-0 border-l-4 border-dashed border-hm-red pl-5">
            <h2 className="font-display text-4xl tracking-wide">{s.title}</h2>
            <p className="text-sm font-semibold">{s.line}</p>
            <a
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="mt-2 block break-all text-sm font-semibold underline underline-offset-4 after:absolute after:inset-0"
            >
              {s.text}
            </a>
          </div>
        </article>
      ))}

      {/* skyline */}
      <div
        aria-hidden="true"
        className="hm hm-in flex flex-wrap items-end justify-around gap-4 bg-hm-blue px-6 pt-8 pb-4 text-white md:col-span-6"
      >
        {SKYLINE.map((icon) => (
          <Doodle key={icon} icon={icon} className="h-24 w-28" />
        ))}
      </div>
    </div>
  )
}