import type { ElementType, ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Level = 'display' | 'h2' | 'h3' | 'h4';

interface HeadingProps {
  as?: ElementType;
  level?: Level;
  children: ReactNode;
  className?: string;
  id?: string;
}

const styles: Record<Level, string> = {
  display: 'text-[clamp(2.75rem,8.4vw,7rem)] leading-[0.92] font-medium',
  h2: 'text-[clamp(2rem,4.6vw,3.75rem)] leading-[1] font-medium',
  h3: 'text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.08] font-medium',
  h4: 'text-lg leading-snug font-medium',
};

const defaultTag: Record<Level, ElementType> = { display: 'h1', h2: 'h2', h3: 'h3', h4: 'h4' };

/** Títulos em Space Grotesk com tracking negativo (-0.03em). */
export function Heading({ as, level = 'h2', children, className, id }: HeadingProps) {
  const Tag = as ?? defaultTag[level];
  return (
    <Tag id={id} className={cn('font-display-tight text-ink text-balance', styles[level], className)}>
      {children}
    </Tag>
  );
}
