import { cn } from '../../lib/utils';

interface StatusDotProps {
  tone?: 'signal' | 'accent' | 'muted';
  pulse?: boolean;
  className?: string;
  label?: string;
}

const tones = {
  signal: 'bg-signal',
  accent: 'bg-accent',
  muted: 'bg-subtle',
} as const;

/** Indicador de estado (ex.: "buscando estágio", nó ativo). */
export function StatusDot({ tone = 'signal', pulse, className, label }: StatusDotProps) {
  return (
    <span
      className={cn('relative inline-flex size-2 shrink-0', className)}
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {pulse && (
        <span
          className={cn(
            'absolute inset-0 rounded-full opacity-60 motion-safe:animate-ping',
            tones[tone],
          )}
          style={{ animationDuration: '2.4s' }}
        />
      )}
      <span className={cn('relative inline-flex size-2 rounded-full', tones[tone])} />
    </span>
  );
}
