import { ThemeToggle } from "@/components/ThemeToggle"
import { LondonCover } from "./LondonCover"

export default function Landing() {
  return (
    <main
      id="home"
      className="relative h-svh w-full overflow-hidden bg-background text-foreground"
    >
      <h1 className="sr-only">
        London Calling: the portfolio of Rahiem Reyel, frontend developer
      </h1>
      <LondonCover />
      <div className="absolute top-3 right-3">
        <ThemeToggle />
      </div>
    </main>
  )
}
