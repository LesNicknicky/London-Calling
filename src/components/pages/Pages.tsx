import { useRef } from "react"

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
          loading="lazy"
          decoding="async"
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
              loading="lazy"
              decoding="async"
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