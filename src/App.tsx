import { useEffect, useState } from "react"
import Landing from "@/components/landing/Landing"
import { About } from "@/components/pages/About"
import { Contact } from "@/components/pages/Contact"
import { Diaries } from "@/components/pages/Diaries"
import { Certs } from "@/components/pages/Pages"
import Projects from "@/components/projects/Projects"
import { Shell } from "@/components/site/Shell"
import type { Page } from "@/components/site/Navbar"

const PAGES: Page[] = ["about", "projects", "diaries", "certs", "contact"]
const VIEWS = {
  about: About,
  projects: Projects,
  diaries: Diaries,
  certs: Certs,
  contact: Contact,
}

export default function App() {
  const [hash, setHash] = useState(location.hash)

  useEffect(() => {
    const onChange = () => setHash(location.hash)
    window.addEventListener("hashchange", onChange)
    return () => window.removeEventListener("hashchange", onChange)
  }, [])

  const page = PAGES.find((p) => hash === `#${p}`)
  if (!page) return <Landing />

  const View = VIEWS[page]

  return (
    <Shell current={page}>
      <View />
    </Shell>
  )
}