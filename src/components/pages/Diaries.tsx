import { Doodle } from "@/components/site/Tile"
import type { IconKey } from "@/components/landing/icons"
import { cn } from "@/lib/utils"

type Entry = {
  title: string
  when: string
  summary: string
  story: string[] // one string per paragraph
  photos: string[] // files in public/stories/
  crop?: boolean // cuts off the right side of the photos
  href?: string
  // the quick read for recruiters; the story then folds away underneath
  brief?: {
    problem: string
    solution: string
    contribution: string
    result: string
  }
}

const ENTRIES: Entry[] = [
  {
    title: "Mentor Material",
    when: "Final year, first semester",
    summary: "Someone let me be a role model. Frankly, that's on them.",
    story: [
      "It began, as most of my disasters do, with mid-terms. The third years had software, they had papers, and they needed someone to have a look at both. Someone wise. Someone senior. I checked over my shoulder for this poor sod and discovered, with genuine horror, that it was me.",
      "So there I was, their work in front of me, their little faces waiting, trying to remember what seniors actually do. Nod slowly? Say 'interesting' in a voice that ruins someone's entire week? Absolutely not. Read the thing, Rahiem. Make yourself useful. It won't kill you.",
      "It didn't, as it happens. I guided, I corrected, I left comments on the software and the writing so they'd know what to do next. And somewhere in the middle of it, while I wasn't looking, I had the appalling thought that I might be rather good at this. We shan't be speaking of it.",
    ],
    photos: ["/stories/Technical_guidance_for_Juniors.jpg"],
    crop: true,
  },
  {
    title: "Intern Material",
    when: "August 18, 2026",
    summary: "Last day at MMG. I was absolutely fine, thanks ever so much for asking.",
    brief: {
      problem: "Daily changes in how radio ads were airing needed to be monitored.",
      solution: "A full-stack monitoring system on the department's local network: a React 19 and TypeScript dashboard backed by Slim 4 and MySQL.",
      contribution: "I designed the interface, built the dashboard with TanStack Query, TanStack Router and Zustand, and presented the system.",
      result: "A working system deployed on the local network, and a final presentation to close the internship.",
    },
    story: [
      "Right, let's be honest from the off: Anthony, the one with the glasses, was the actual brains of the operation. I was the presenter, the designer and the frontend developer. Which is to say, he made it think, I made it presentable, and then I stood in front of it looking as though I had a clue.",
      "We were building something to keep track of radio ads going out, and every day came with a small miracle: coffee packets, in the drawers, that we were allowed to have. Allowed! I'd love to tell you a passion for software got me through. It was the drawer.",
      "At some point we got rather above our station. We started recommending tools and libraries, open-source ones like Better Auth, so that if they ever fancied building another app they could crack on quickly and spend their time on the UI and the backend. Us. Giving advice. Like people who own blazers.",
      "Fun fact: we honestly thought 'normalisation' was a made-up word, the sort of thing people say to sound clever. It is not made up. We do it now. Badly at first, with a great deal of suffering, but we do it.",
      "For Ma'am Dory and Sir Ryan it was home turf. They could look at a heap of fields and simply see where everything went. Meanwhile the whiteboards on Ma'am Dory's desk sat there staring at us, clearly trying to teach us something, and we stared back, clearly not getting a word of it.",
      "Did we learn anything? Yes. Was it hard? Bloody hard. Normalisation still isn't a thing I can just do. I have to sit and analyse it for hours, as though it's insulted me and I'm working out how.",
      "Another fun fact: when our Intelligent Systems professor (AI, data mining, LLM fundamentals) got on to 'normalisation', I strung together some words more or less at random. I believe they were correct. I have not looked into it, and I'm not about to start.",
      "And then, without so much as asking me, it was the last day. Lovely sunny afternoon. Splendid, I thought, I shall leave with dignity. By night it was chucking it down. Everyone was there: Ma'am Dory, our in-charge; Sir Ryan and Sir Alvin, the supervisors we mostly had around; Sir Jaime. All of them, being appallingly nice.",
      "The thing is, I'd expected them to be strict. I'd braced myself. I had a whole serious face ready to go. Instead they'd told us what they'd been through and why software accuracy matters, as if they actually wanted us to do well. The cheek. I'd made plans around being terrified.",
      "They also looked after the office NAS. I mention this because it's true, and because while I'm banging on about the NAS, I am not talking about missing anyone.",
      "Fine. FINE. What we miss is the server. The absolute racket of it. That's how we knew it was processing: it got loud. Silence meant nothing was happening, and a din meant our work was. It's very quiet now. Anthony and I are not discussing it.",
    ],
    photos: [
      "/stories/Final_presentation_of_Software_for_MMG.jpg",
      "/stories/Final_day_in_MMG.jpg",
    ],
  },
  {
    title: "Engineer Material",
    when: "Third year",
    summary: "I met Software Engineering. It did not go gently.",
    brief: {
      problem: "Air quality is hard to see, so an air purifier needs monitoring built in.",
      solution: "Aerosaur, a smart air purifier with air quality monitoring and a premium subscription system.",
      contribution: "I led backend development across two semesters: REST APIs in Express, webhook integrations, DynamoDB schema design and sprint planning.",
      result: "Subscriptions with real-time event handling and automated billing, taken through to the final defence.",
    },
    story: [
      "Picture the final defence. There's Aerosaur, our smart air purifier, and there's us, struggling. I'd love to say we struggled with a certain elegance, but I try not to tell fibs on my own website.",
      "Stood there, I kept thinking: are we doing this right? Probably not. Is this what learning is? Scratching at the surface of something enormous with one tiny, useless fingernail while people watch? Because nobody put that in the brochure.",
      "Turns out, yes, that's precisely what it is. And the truly offensive part came later, at my internship, when I caught myself using it. All of it had mattered. I hate it when that happens.",
    ],
    photos: ["/stories/AEROSAUR_FinalDefense.jpg"],
  },
  {
    title: "Passing the Torch",
    when: "Second year",
    summary: "Democracy, certificates and the ongoing menace of team building.",
    story: [
      "There was a time, in my second year, when I was trusted with democracy. The club needed new officers, and there I was, helping elect them. Terribly civic. Practically a grown-up. Who was this responsible person, and could he please come back and do my washing?",
      "Then came the certificates, which I accepted with enormous humility (I was chuffed to bits). And just when I thought we could all go home feeling distinguished: team building. Why is there always team building? Aren't we already a team? Have we not been built?",
    ],
    photos: ["/stories/PE_CLUB_Torch_passing.jpg"],
  },
  {
    title: "On the Record",
    when: "",
    summary: "There's a documentary. I'm not ready. Don't push.",
    story: [],
    photos: [],
    href: "",
  },
]

const STAMPS: IconKey[] = ["tea", "bus", "ben", "phone", "eye"]

const STEPS = ["problem", "solution", "contribution", "result"] as const

function Story({ paragraphs }: { paragraphs: string[] }) {
  return paragraphs.map((p) => (
    <p key={p} className="mt-3 max-w-prose text-sm leading-7">
      {p}
    </p>
  ))
}

export function Diaries() {
  return (
    <div className="flex flex-col gap-2">
      {ENTRIES.map((e, i) => {
        const red = i % 2 === 1
        const stamp = STAMPS[i % STAMPS.length]

        return (
          <article
            key={e.title}
            className={cn(
              "hm-in relative grid grid-cols-1 items-center gap-10 p-6 md:p-10 lg:grid-cols-2",
              red ? "bg-hm-red text-white" : "bg-paper text-hm-blue dark:text-white"
            )}
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-3 border-4 border-current opacity-30"
            />

            <div className={cn("relative min-w-0", red && "lg:order-2")}>
              {/* street sign */}
              <header className="inline-block -rotate-1 border-4 border-hm-blue bg-white px-5 py-2 text-hm-blue shadow-[6px_6px_0_rgba(0,0,0,0.3)]">
                <h2 className="font-display text-4xl tracking-wide md:text-6xl">
                  {e.title}
                </h2>
                {e.when && (
                  <p className="text-xs font-bold text-hm-red">{e.when}</p>
                )}
              </header>

              <p className="mt-6 max-w-prose font-display text-3xl leading-tight tracking-wide">
                {e.summary}
              </p>
              <span className="stripe my-3 block h-1 w-20 origin-left bg-current" />
              {e.brief ? (
                <>
                  <dl className="mt-3 grid gap-3 sm:grid-cols-2">
                    {STEPS.map((step, n) => (
                      <div key={step} className="border-2 border-current p-4">
                        <dt className="font-display text-2xl tracking-wide capitalize">
                          {n + 1}. {step}
                        </dt>
                        <dd className="mt-1 text-sm leading-6 font-semibold">
                          {e.brief![step]}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <details className="mt-5">
                    <summary className="cursor-pointer py-2 font-semibold underline underline-offset-4">
                      Read the diary version
                    </summary>
                    <Story paragraphs={e.story} />
                  </details>
                </>
              ) : (
                <Story paragraphs={e.story} />
              )}
              {e.href && (
                <a
                  href={e.href}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-block font-display text-2xl tracking-wider underline"
                >
                  Watch the documentary
                </a>
              )}
            </div>

           <div className="relative flex min-h-56 min-w-0 flex-col justify-center gap-8 lg:sticky lg:top-6 lg:self-start">
              {e.photos.map((src, n) => (
                <figure
                  key={src}
                  className={cn(
                    "relative bg-white p-3 pb-10 shadow-[10px_10px_0_rgba(0,0,0,0.3)] transition-transform duration-300 hover:rotate-0",
                    (i + n) % 2 ? "-rotate-2" : "rotate-2"
                  )}
                >
                  {/* tape */}
                  <span
                    aria-hidden="true"
                    className="absolute -top-3 left-1/2 z-10 h-7 w-28 -translate-x-1/2 -rotate-3 bg-[#ffd9c2]/80"
                  />
                  <div
                    className={cn(
                      "overflow-hidden",
                      e.crop ? "aspect-5/4" : "aspect-video"
                    )}
                  >
                    <img
                      src={src}
                      alt={`${e.title}, photo ${n + 1}`}
                      loading="lazy"
                      className={
                        e.crop
                          ? "aspect-video h-full max-w-none object-cover"
                          : "size-full object-cover"
                      }
                    />
                  </div>
                </figure>
              ))}

              {/* stamp, or a big doodle when there are no photos */}
              <span
                aria-hidden="true"
                className={cn(
                  "hm",
                  e.photos.length
                    ? "absolute -bottom-6 -right-3 h-28 w-24 rotate-6 border-4 border-dashed border-hm-red bg-white p-2 text-hm-red"
                    : "mx-auto h-56 w-48"
                )}
              >
                <Doodle icon={stamp} className="size-full" />
              </span>
            </div>
          </article>
        )
      })}
    </div>
  )
}