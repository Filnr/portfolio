import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';

type BadgeTone = 'neutral' | 'accent' | 'outline';

interface BadgeProps {
  children: ReactNode;
  tone?: BadgeTone;
  className?: string;
}

const tones: Record<BadgeTone, string> = {
  neutral: 'bg-ink/[0.06] text-muted',
  accent: 'bg-accent/12 text-accent',
  outline: 'border border-line-strong text-muted',
};

/** Rótulo curto em monoespaçada, usado para contexto (ex.: "Projeto pessoal"). */
export function Badge({ children, tone = 'neutral', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[3px] px-1.5 py-0.5 font-mono text-[11px] leading-4 tracking-wide',
        tones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
