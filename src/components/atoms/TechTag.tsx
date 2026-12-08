import { cn } from '../../lib/utils';

interface TechTagProps {
  label: string;
  detail?: string;
  /** Destaca a tag quando relevante para a trilha ativa */
  active?: boolean;
  /** Atenua a tag quando fora do filtro (sem esconder) */
  dimmed?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

/** Tag técnica em JetBrains Mono. */
export function TechTag({ label, detail, active, dimmed, size = 'sm', className }: TechTagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-[3px] border font-mono transition-precise',
        size === 'sm' ? 'h-6 px-2 text-[11.5px]' : 'h-8 px-2.5 text-[13px]',
        active
          ? 'border-accent/45 bg-accent/[0.08] text-ink'
          : 'border-line-strong bg-raised text-muted',
        dimmed && 'opacity-35',
        className,
      )}
    >
      {active && <span aria-hidden className="size-1 rounded-full bg-accent" />}
      {label}
      {detail && <span className="text-subtle">· {detail}</span>}
    </span>
  );
}
