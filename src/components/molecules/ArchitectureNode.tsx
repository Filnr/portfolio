import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { cn, EASE_PRECISE } from '../../lib/utils';

interface ArchitectureNodeProps {
  index: number;
  title: string;
  path: string;
  /** Nó já "alcançado" pelo fluxo de scroll */
  lit?: boolean;
  selected?: boolean;
  /** Marca o nó como inalterado após a troca de provedor */
  note?: ReactNode;
  onSelect?: () => void;
  controls?: string;
}

/** Nó do diagrama de arquitetura em camadas (camada → caminho de código). */
export function ArchitectureNode({
  index,
  title,
  path,
  lit = true,
  selected,
  note,
  onSelect,
  controls,
}: ArchitectureNodeProps) {
  return (
    <motion.button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-controls={controls}
      animate={{ opacity: lit ? 1 : 0.38 }}
      transition={{ duration: 0.25, ease: EASE_PRECISE }}
      className={cn(
        'group relative grid w-full grid-cols-[2rem_1fr_auto] items-center gap-3 rounded-[6px] border px-3 py-3 text-left transition-precise sm:px-4',
        selected
          ? 'border-ink bg-raised shadow-[0_1px_0_0_var(--line-strong)]'
          : 'border-line-strong bg-raised/60 hover:border-ink/40',
      )}
    >
      <span
        className={cn(
          'flex size-7 items-center justify-center rounded-[3px] border font-mono text-[11px] tabular transition-precise',
          selected ? 'border-accent bg-accent text-accent-ink' : 'border-line-strong text-subtle',
        )}
      >
        {String(index).padStart(2, '0')}
      </span>
      <span className="min-w-0">
        <span className="block text-[14.5px] font-medium leading-tight text-ink">{title}</span>
        <span className="mt-0.5 block truncate font-mono text-[11.5px] text-subtle">{path}</span>
      </span>
      {note && <span className="hidden sm:block">{note}</span>}
    </motion.button>
  );
}
