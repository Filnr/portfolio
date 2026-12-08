import { useId, useRef, type KeyboardEvent } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { ROLE_TRACKS, tracks, type RoleTrack } from '../../data/resumeData';
import { cn } from '../../lib/utils';

export type TrackFilter = RoleTrack | 'all';

interface RoleTrackSelectorBaseProps {
  /** `full`: "Estágio em AI Engineering" · `short`: "AI Engineering" */
  labelStyle?: 'full' | 'short';
  /** `stack`: lista vertical no mobile, segmentado no desktop */
  layout?: 'stack' | 'inline';
  ariaLabel: string;
  className?: string;
}

type RoleTrackSelectorProps =
  | (RoleTrackSelectorBaseProps & {
      /** Inclui a opção "Todas" (usada no filtro da matriz de competências) */
      includeAll: true;
      value: TrackFilter;
      onChange: (value: TrackFilter) => void;
    })
  | (RoleTrackSelectorBaseProps & {
      includeAll?: false;
      value: RoleTrack;
      onChange: (value: RoleTrack) => void;
    });

/**
 * Seletor de trilha de estágio (radiogroup acessível, navegação por setas).
 * O indicador ativo desliza entre as opções via layout animation.
 */
export function RoleTrackSelector(props: RoleTrackSelectorProps) {
  const { value, labelStyle = 'full', layout = 'stack', ariaLabel, className } = props;
  const groupId = useId();
  const refs = useRef<Array<HTMLButtonElement | null>>([]);
  const options: readonly TrackFilter[] = props.includeAll ? ['all', ...ROLE_TRACKS] : ROLE_TRACKS;

  const selectOption = (opt: TrackFilter) => {
    if (props.includeAll) {
      props.onChange(opt);
    } else if (opt !== 'all') {
      props.onChange(opt);
    }
  };

  const labelFor = (opt: TrackFilter) =>
    opt === 'all' ? 'Todas' : labelStyle === 'full' ? tracks[opt].label : tracks[opt].shortLabel;

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const keys: Record<string, number> = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    let next: number | null = null;
    if (e.key in keys) next = (index + keys[e.key] + options.length) % options.length;
    if (e.key === 'Home') next = 0;
    if (e.key === 'End') next = options.length - 1;
    if (next === null) return;
    e.preventDefault();
    selectOption(options[next]);
    refs.current[next]?.focus();
  };

  return (
    <LayoutGroup id={groupId}>
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        className={cn(
          'relative flex rounded-[6px] border border-line-strong bg-raised p-1',
          layout === 'stack' ? 'flex-col md:flex-row' : 'flex-row flex-wrap',
          className,
        )}
      >
        {options.map((opt, i) => {
          const selected = opt === value;
          return (
            <button
              key={opt}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="radio"
              aria-checked={selected}
              tabIndex={selected ? 0 : -1}
              onClick={() => selectOption(opt)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                'relative flex min-h-10 items-center gap-2.5 rounded-[4px] px-3 text-left text-[13.5px] font-medium transition-precise',
                layout === 'stack' && 'md:flex-1 md:justify-center',
                selected ? 'text-surface' : 'text-muted hover:text-ink',
              )}
            >
              {selected && (
                <motion.span
                  layoutId="track-indicator"
                  className="absolute inset-0 rounded-[4px] bg-ink"
                  transition={{ type: 'spring', stiffness: 520, damping: 40, mass: 0.6 }}
                />
              )}
              {layout === 'stack' && (
                <span
                  className={cn(
                    'relative font-mono text-[11px] tabular md:hidden',
                    selected ? 'text-surface/70' : 'text-subtle',
                  )}
                >
                  {String(i + 1).padStart(2, '0')}
                </span>
              )}
              <span className="relative whitespace-nowrap">{labelFor(opt)}</span>
            </button>
          );
        })}
      </div>
    </LayoutGroup>
  );
}
