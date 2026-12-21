import { useRef, type ReactNode } from 'react';
import { Navbar, type Page } from './Navbar';
import { Doodle, Tile } from './Tile';
import { useShellMotion } from './useShellMotion';

const WIPES = ['bg-london-red', 'bg-london-blue', 'bg-white', 'bg-london-blue', 'bg-london-red'];
const BITS = ['bg-london-red', 'bg-white', 'bg-london-blue'];

export function Shell({ current, children }: { current: Page; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  useShellMotion(ref, current);

  return (
    <div ref={ref} className="flex h-svh flex-col gap-[6px] overflow-hidden bg-frame p-[6px]">
      <Navbar current={current} />

      <div className="grid min-h-0 flex-1 grid-rows-[minmax(0,1fr)] gap-[6px] md:grid-cols-[140px_1fr_120px]">
        <aside className="hidden min-h-0 grid-rows-[1.3fr_1fr_0.8fr] gap-[6px] md:grid">
          <Tile icon="tea" />
          <Tile icon="bus" red />
          <Tile icon="umbrella" />
        </aside>

        <main className="relative min-h-0 overflow-hidden bg-paper font-ui text-foreground">
          <div className="h-full overflow-y-auto p-6 pb-36 md:p-10 md:pb-44">
            <h1 aria-label={current} className="font-display text-7xl tracking-wide text-ink md:text-8xl">
              {current.toUpperCase().split('').map((c, i) => (
                <span key={`${current}-${i}`} aria-hidden="true" className="ch inline-block">{c}</span>
              ))}
            </h1>
            <div key={current} className="page-body">{children}</div>
          </div>
          <button type="button" aria-label="Speed up the bus" className="bus absolute bottom-1 left-0 w-40 cursor-pointer text-line md:w-56">
            <Doodle icon="busSide" className="w-full" />
          </button>
        </main>

        <aside className="hidden min-h-0 grid-rows-[1fr_1.4fr_0.7fr] gap-[6px] md:grid">
          <Tile icon="phone" red />
          <Tile icon="ben" />
          <Tile icon="jack" />
        </aside>
      </div>

      <div className="grid h-20 grid-cols-[2fr_1fr_1.3fr] gap-[6px] md:hidden">
        <Tile icon="busSide" />
        <Tile icon="jack" red />
        <Tile icon="eye" />
      </div>

      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-50 flex">
        {WIPES.map((c, i) => <div key={i} className={`wipe flex-1 ${c}`} />)}
      </div>
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} aria-hidden="true" className={`bit pointer-events-none invisible fixed left-0 top-0 z-40 h-2 w-4 ${BITS[i % 3]}`} />
      ))}
    </div>
  );
}