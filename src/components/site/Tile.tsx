import { useMemo } from 'react';
import { cn } from '@/lib/utils';
import { ICONS, type IconKey } from '@/components/landing/icons';
import { Pen } from '@/components/landing/pen';
import { Sketch } from '@/components/landing/Sketch';

export function Doodle({ icon, className }: { icon: IconKey; className?: string }) {
  const art = useMemo(() => {
    const { w, h, draw } = ICONS[icon];
    const pen = new Pen(icon.length * 977, { ox: 0, oy: 0, k: 1 });
    draw(pen);
    return { pen, w, h };
  }, [icon]);

  return (
    <svg viewBox={`0 0 ${art.w} ${art.h}`} overflow="visible" className={className}>
      <g className="float">
        <Sketch pen={art.pen} />
        {icon === 'ben' && (
          <g stroke="currentColor" strokeLinecap="round">
            <line className="hand-h" x1="45" y1="84" x2="45" y2="77" strokeWidth="2.4" />
            <line className="hand-m" x1="45" y1="84" x2="45" y2="73" strokeWidth="1.8" />
          </g>
        )}
      </g>
    </svg>
  );
}

type Props = { icon: IconKey; red?: boolean; className?: string };

export function Tile({ icon, red, className }: Props) {
  return (
    <div
      aria-hidden="true"
      data-icon={icon}
      data-red={red ? '' : undefined}
      className={cn('tile relative min-h-0 min-w-0 cursor-pointer bg-paper text-line data-red:bg-london-red data-red:text-white', className)}
    >
      <Doodle icon={icon} className="art absolute inset-2 h-[calc(100%-1rem)] w-[calc(100%-1rem)]" />
    </div>
  );
}