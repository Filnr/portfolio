import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Heading } from '../atoms';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: ReactNode;
  lede?: ReactNode;
  aside?: ReactNode;
  id?: string;
  className?: string;
}

/** Cabeçalho editorial de seção: índice mono, título assimétrico e nota lateral. */
export function SectionHeader({ index, eyebrow, title, lede, aside, id, className }: SectionHeaderProps) {
  return (
    <header className={cn('grid-editorial gap-y-6 border-t border-line-strong pt-6', className)}>
      <div className="col-span-4 flex items-baseline gap-3 md:col-span-3">
        <span className="font-mono text-[12px] tabular text-accent">§ {index}</span>
        <span className="text-eyebrow text-subtle">{eyebrow}</span>
      </div>
      <div className="col-span-4 md:col-span-9 lg:col-span-6">
        <Heading level="h2" id={id}>
          {title}
        </Heading>
        {lede && <p className="mt-5 max-w-[56ch] text-[15px] leading-relaxed text-muted">{lede}</p>}
      </div>
      {aside && <div className="col-span-4 md:col-span-9 md:col-start-4 lg:col-span-3 lg:col-start-auto">{aside}</div>}
    </header>
  );
}
