import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"

// add your personal lines here; the section stays hidden while empty
const ABOUT_ME: string[] = []

const BLUE = "bg-[#2350a5]"
const RED = "bg-[#d9252f]"
const AIRMAIL =
  "bg-[repeating-linear-gradient(135deg,#d9252f_0_16px,#fff_16px_26px,#2350a5_26px_42px,#fff_42px_52px)] p-3"

function Stamp({
  icon,
  label,
  color,
  tilt,
}: {
  icon: IconKey
  label: string
  color: string
  tilt: string
}) {
  return (
    <div
      className={`hm flex h-28 w-20 flex-col items-center border-[5px] border-dotted border-white p-1 text-white shadow-md ${color} ${tilt}`}
    >
      <Doodle icon={icon} className="min-h-0 w-full flex-1" />
      <span className="font-display text-sm tracking-wider">{label}</span>
    </div>
  )
}

function Scene({ icon, color }: { icon: IconKey; color: string }) {
  return (
    <div
      aria-hidden="true"
      className={`hm hm-in flex h-36 items-center justify-center p-4 ${color}`}
    >
      <Doodle icon={icon} className="h-full w-full" />
    </div>
  )
}

export function About() {
  return (
    <div className={`flex flex-col gap-2 bg-white ${BLUE}`}>
      <div className="grid gap-2 bg-white md:grid-cols-[2fr_3fr]">
        <figure className={`hm-in flex flex-col p-5 ${BLUE}`}>
          <div className="flex-1 -rotate-2 bg-white p-3 shadow-xl transition-transform duration-500 hover:rotate-0">
            <img
              src="/RahiemFormal.jpg"
              alt="Rahiem Reyel"
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <figcaption className="pt-2 text-center font-display text-3xl tracking-wide text-[#d9252f]">
              Greetings from Rahiem
            </figcaption>
          </div>
        </figure>

        <article className={`hm-in ${AIRMAIL}`}>
          <div className="flex h-full flex-col gap-5 bg-white p-6 text-[#2350a5]">
            <div className="flex flex-wrap items-center justify-end gap-3">
              <div
                aria-hidden="true"
                className="mr-auto flex size-24 -rotate-12 flex-col items-center justify-center rounded-full border-4 border-double border-[#2350a5] font-display tracking-widest"
              >
                <span className="text-2xl">LONDON</span>
                <span className="text-sm">CALLING 2026</span>
              </div>
              <Stamp
                icon="bridge"
                label="BRIDGE"
                color={BLUE}
                tilt="rotate-3"
              />
              <Stamp icon="guard" label="GUARD" color={RED} tilt="-rotate-3" />
            </div>

            <h2 className="font-display text-5xl tracking-wide text-[#d9252f]">
              Dear reader,
            </h2>
            <p className="max-w-prose bg-[repeating-linear-gradient(transparent_0_31px,#2350a533_31px_32px)] text-base leading-8 font-semibold">
              I'm Rahiem Reyel, an aspiring software engineer and full-stack
              developer, and a future MSCS graduate.
            </p>
            <p className="mt-auto text-right font-display text-4xl tracking-wide">
              Yours, Rahiem
            </p>
          </div>
        </article>
      </div>

      <article className={`hm-in p-8 text-white ${RED}`}>
        <h2 className="font-display text-5xl tracking-wide">
          P.S. My case file
        </h2>
        <p className="mt-3 font-semibold">Mid-May to late August 2026</p>
        <p className="mt-2 font-semibold">
          Full-Stack Developer intern at MBC Media Group
        </p>
        <p className="mt-2 max-w-prose font-semibold">
          Built a radio advertisement monitoring system with a Slim 4 and MySQL
          backend and a React dashboard.
        </p>
      </article>

      {ABOUT_ME.length > 0 && (
        <article className={`hm-in p-8 text-white ${BLUE}`}>
          <h2 className="font-display text-5xl tracking-wide">
            I'll tell you about me
          </h2>
          {ABOUT_ME.map((line) => (
            <p key={line} className="mt-3 max-w-prose font-semibold">
              {line}
            </p>
          ))}
        </article>
      )}

      <div className="grid grid-cols-2 gap-2 bg-white md:grid-cols-4">
        <Scene icon="crown" color={`${RED} text-white`} />
        <Scene icon="cab" color="bg-white text-[#2350a5]" />
        <Scene icon="bus" color={`${BLUE} text-white`} />
        <Scene icon="postbox" color="bg-white text-[#d9252f]" />
      </div>

      <p className="bg-white p-4 text-center text-xs text-[#2350a5]">
        P.P.S. In another life, or a later one: Professor of Computer Science,
        and a physician in emergency medicine.
      </p>
    </div>
  )
}
