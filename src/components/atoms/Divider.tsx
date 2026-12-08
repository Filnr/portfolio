import { cn } from '../../lib/utils';

interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  strong?: boolean;
  /** Rótulo monoespaçado opcional à esquerda da linha */
  label?: string;
  className?: string;
}

/** Linha divisória fina de 1px. */
export function Divider({ orientation = 'horizontal', strong, label, className }: DividerProps) {
  const color = strong ? 'bg-line-strong' : 'bg-line';

  if (orientation === 'vertical') {
    return <span aria-hidden className={cn('block w-px self-stretch', color, className)} />;
  }

  if (label) {
    return (
      <div className={cn('flex items-center gap-3', className)} role="separator">
        <span className="text-eyebrow shrink-0 text-subtle">{label}</span>
        <span aria-hidden className={cn('h-px flex-1', color)} />
      </div>
    );
  }

  return <hr className={cn('h-px w-full border-0', color, className)} />;
}
