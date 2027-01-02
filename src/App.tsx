import { lazy, startTransition, Suspense, useEffect, useState, type ReactNode } from "react"
import { Shell } from "@/components/site/Shell"
import type { Page } from "@/components/site/Navbar"

// each screen is downloaded only when it is first opened
const Landing = lazy(() => import("@/components/landing/Landing"))
const Projects = lazy(() => import("@/components/projects/Projects"))
const About = lazy(() =>
  import("@/components/pages/About").then((m) => ({ default: m.About }))
)
const Diaries = lazy(() =>
  import("@/components/pages/Diaries").then((m) => ({ default: m.Diaries }))
)
const Certs = lazy(() =>
  import("@/components/pages/Pages").then((m) => ({ default: m.Certs }))
)
const Contact = lazy(() =>
  import("@/components/pages/Contact").then((m) => ({ default: m.Contact }))
)

const PAGES: Page[] = ["about", "projects", "diaries", "certs", "contact"]
// built once, outside App, so nothing is chosen or created during render
const VIEWS: Record<Page, ReactNode> = {
  about: <About />,
  projects: <Projects />,
  diaries: <Diaries />,
  certs: <Certs />,
  contact: <Contact />,
}

export default function App() {
  const [hash, setHash] = useState(location.hash)

  useEffect(() => {
    // a transition keeps the old screen up while the next one downloads
    const onChange = () => startTransition(() => setHash(location.hash))
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])

  const page = PAGES.find((p) => hash === `#${p}`)

  return (
    <Suspense fallback={null}>
      {page ? <Shell current={page}>{VIEWS[page]}</Shell> : <Landing />}
    </Suspense>
  )
}