import { cn } from '../../lib/utils';

interface ProjectMetricItemProps {
  value: string;
  label: string;
  emphasis?: boolean;
  className?: string;
}

/** Métrica de projeto: valor em mono de grande escala + legenda curta. */
export function ProjectMetricItem({ value, label, emphasis, className }: ProjectMetricItemProps) {
  return (
    <div className={cn('flex flex-col gap-2 border-t border-line-strong pt-3', className)}>
      <span
        className={cn(
          'font-mono tabular leading-none tracking-tight',
          emphasis ? 'text-[2rem] text-accent sm:text-[2.5rem]' : 'text-[1.375rem] text-ink sm:text-[1.75rem]',
        )}
      >
        {value}
      </span>
      <span className="max-w-[18ch] text-[13px] leading-snug text-muted">{label}</span>
    </div>
  );
}
