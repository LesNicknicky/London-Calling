import { ThemeToggle } from '@/components/ThemeToggle';
import { cn } from '@/lib/utils';

export type Page = 'about' | 'projects' | 'certs' | 'contact';

/* uneven widths, like the cover panels */
const LINKS = [
  ['home', 'md:flex-[1]'],
  ['about', 'md:flex-[1.2]'],
  ['projects', 'md:flex-[1.6]'],
  ['certs', 'md:flex-[1]'],
  ['contact', 'md:flex-[1.4]'],
] as const;

export function Navbar({ current }: { current: Page }) {
  return (
    <header className="flex flex-wrap gap-[6px]">
      <a href="#home" className="nav-cell flex flex-1 items-center bg-london-red px-5 py-2 font-display text-3xl tracking-wide text-white md:flex-none">
        RAHIEM REYEL
      </a>

      <nav aria-label="Main" className="order-last grid w-full grid-cols-5 gap-[6px] md:order-none md:flex md:w-auto md:flex-1">
        {LINKS.map(([id, grow]) => {
          const active = id === current;
          return (
            <a
              key={id}
              href={`#${id}`}
              aria-current={active ? 'page' : undefined}
              className={cn(
                'nav-cell group relative flex items-center justify-center overflow-hidden py-3 font-display text-lg tracking-wider outline-none md:text-2xl',
                grow,
                active ? 'bg-london-red text-white' : 'bg-paper text-ink hover:text-white focus-visible:text-white',
              )}
            >
              {!active && (
                <span aria-hidden="true" className="absolute inset-0 translate-y-full bg-london-blue transition-transform duration-300 group-hover:translate-y-0 group-focus-visible:translate-y-0" />
              )}
              <span className="relative">{id.toUpperCase()}</span>
            </a>
          );
        })}
      </nav>

      <div className="nav-cell flex">
        <ThemeToggle className="h-full min-h-12 w-14 rounded-none border-0 bg-paper text-ink dark:bg-paper" />
      </div>
    </header>
  );
}