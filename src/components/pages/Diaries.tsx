type Entry = {
  title: string
  when: string
  summary: string
  story: string[] // one string per paragraph
  photos: string[] // files in public/stories/
  href?: string
}

const ENTRIES: Entry[] = [
  {
    title: "Mentor Material",
    when: "Senior year, first semester",
    summary: "Someone let me be a role model. Nobody stopped them.",
    story: [
      "Right. Midterms. The juniors need someone to look at their software and their papers, and that someone is me. Me. Had anyone checked? Apparently not.",
      "Be wise, I told myself. Be a senior. What does a senior even do? Nod slowly? Say 'interesting' in a worrying voice? No. Read the thing, Rahiem. Actually help.",
      "So I did. I guided, I corrected, I commented on the software and the writing, so they'd know what to do next. And somewhere in there I had the horrifying thought that I might be good at this. We won't be discussing it.",
    ],
    photos: ["/stories/Technical_guidance_for_Juniors.jpg"],
  },
  {
    title: "Intern Material",
    when: "August 18, 2026",
    summary: "Last day at MMG. I had no feelings about it whatsoever.",
    story: [
      "The thing about a bright, sunny afternoon on your last day is that it lulls you. Look at that, you think. How nice. I am going to leave with dignity. And then by night it's raining, because of course it is.",
      "But everyone was there. All of them. Ma'am Dory, our in-charge. Sir Ryan and Sir Alvin, the supervisors we mostly had around. Sir Jaime. Which was lovely, and also deeply inconvenient for someone trying to be casual.",
      "And here's the embarrassing part: I thought our supervisors were going to be strict. I had braced. I had a whole serious face prepared. Instead there they were, telling us what they'd been through and why software accuracy matters, like people who actually wanted us to do well. Rude. I'd made plans around being scared.",
      "Don't get soft, I told myself. Just nod. Professional nod. Except they were right, weren't they? Those weren't just numbers on a screen. Someone was relying on them.",
      "They also managed the office NAS. I mention this because it's true, and because if I keep talking about the NAS, I don't have to talk about missing anyone.",
    ],
    photos: [
      "/stories/Final_presentation_of_Software_for_MMG.jpg",
      "/stories/Final_day_in_MMG.jpg",
    ],
  },
  {
    title: "Engineer Material",
    when: "Junior year",
    summary: "In which I met Software Engineering, and it won.",
    story: [
      "Final defense. Aerosaur. Us, struggling. I'd love to tell you we were struggling gracefully, but I try not to lie on my own website.",
      "Are we even doing this right? Probably not. Is this what learning feels like? Like scratching at the very top of something enormous with one tiny fingernail?",
      "Yes, as it turns out. And the really rude part is that I used it at my internship. All of it mattered. I hate it when that happens.",
    ],
    photos: ["/stories/AEROSAUR_FinalDefense.jpg"],
  },
  {
    title: "Passing the Torch",
    when: "Sophomore year",
    summary: "Democracy, certificates and the menace of team building.",
    story: [
      "Picture me, a sophomore CS student, helping elect new officers to run our club. Very civic. Very grown up. Who is this person, and where have they been all my life?",
      "Then there were certificates, which I accepted humbly (I was thrilled), and then team building. Why is there always team building? Aren't we a team? Have we not been built?",
    ],
    photos: ["/stories/PE_CLUB_Torch_passing.jpg"],
  },
  {
    title: "On the Record",
    when: "",
    summary: "There's a documentary. I'm working up to it.",
    story: [],
    photos: [],
    href: "",
  },
]

export function Diaries() {
  return (
    <div className="flex flex-col gap-2">
      {ENTRIES.map((e) => (
        <article key={e.title} className="hm-in bg-paper p-8 text-hm-blue dark:text-white">
          {e.when && <p className="text-xs font-semibold">{e.when}</p>}
          <h2 className="font-display text-5xl tracking-wide">{e.title}</h2>
          <span className="stripe my-3 block h-0.5 w-20 origin-left bg-current" />
          <p className="max-w-prose font-semibold">{e.summary}</p>
          {e.story.map((p) => (
            <p key={p} className="mt-3 max-w-prose text-sm leading-7">
              {p}
            </p>
          ))}
          {e.photos.length > 0 && (
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              {e.photos.map((src, i) => (
                <img
                  key={src}
                  src={src}
                  alt={`${e.title}, photo ${i + 1}`}
                  loading="lazy"
                  className="aspect-video w-full border-4 border-hm-red object-cover"
                />
              ))}
            </div>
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
        </article>
      ))}
    </div>
  )
}