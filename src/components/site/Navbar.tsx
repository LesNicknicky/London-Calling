import { cn } from "@/lib/utils"
import { ThemeToggle } from "@/components/ThemeToggle"
import { LABELS } from "./labels"

export type Page = "about" | "projects" | "diaries" | "certs" | "contact"
const LINKS = ["home", "about", "projects", "diaries", "certs", "contact"]

export function Navbar({ current }: { current: Page }) {
  return (
    <header className="flex flex-wrap gap-2 md:grid md:grid-cols-[170px_1fr_170px]">
      <a
        href="#home"
        className="flex flex-1 items-center justify-center whitespace-nowrap bg-paper px-2 py-2 font-display text-3xl tracking-wide text-hm-red md:text-2xl"
      >
        RAHIEM REYEL
      </a>

      <nav aria-label="Main" className="order-last w-full bg-paper md:order-0 md:w-auto md:flex-1">
        <div className="grid h-full grid-cols-3 lg:grid-cols-6">
          {LINKS.map((id) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={id === current ? "page" : undefined}
              className={cn(
               "group flex items-center justify-center border-l-4 border-hm-blue py-3 text-center font-display text-base tracking-wider max-lg:[&:nth-child(3n+1)]:border-l-0 lg:first:border-l-0 md:text-xl xl:text-2xl",
                "text-hm-blue dark:text-white"
              )}
            >
              <span className="relative pb-1">
                {LABELS[id]}
                <span
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-x-0 bottom-0 h-0.75 origin-left bg-hm-red transition-transform duration-300 ease-out",
                    id === current
                      ? "scale-x-100"
                      : "scale-x-0 group-hover:scale-x-100 group-focus-visible:scale-x-100"
                  )}
                />
              </span>
            </a>
          ))}
        </div>
      </nav>

      <div className="flex bg-paper">
        <ThemeToggle className="h-full min-h-12 w-14 rounded-none border-0 bg-paper text-hm-blue md:w-full dark:bg-paper dark:text-white" />
      </div>
    </header>
  )
}