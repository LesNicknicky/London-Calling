import { useEffect, useState } from 'react';
import Landing from '@/components/landing/Landing';
import Projects from '@/components/projects/Projects';
import { Shell } from '@/components/site/Shell';
import type { Page } from '@/components/site/Navbar';

const PAGES: Page[] = ['about', 'projects', 'certs', 'contact'];

export default function App() {
  const [hash, setHash] = useState(location.hash);

  useEffect(() => {
    const onChange = () => setHash(location.hash);
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  const page = PAGES.find((p) => hash === `#${p}`);
  if (!page) return <Landing />;

  return (
    <Shell current={page}>
      {page === 'projects' ? <Projects /> : <p className="mt-4">This page is next.</p>}
    </Shell>
  );
}