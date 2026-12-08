import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '../atoms';
import { cn, EASE_PRECISE } from '../../lib/utils';

interface ContactCopyChipProps {
  value: string;
  label?: string;
  className?: string;
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* tenta fallback */
  }
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.appendChild(area);
    area.select();
    const ok = document.execCommand('copy');
    document.body.removeChild(area);
    return ok;
  } catch {
    return false;
  }
}

/** Chip com o e-mail e botão de cópia rápida com feedback visual e anúncio acessível. */
export function ContactCopyChip({ value, label = 'Copiar e-mail', className }: ContactCopyChipProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'error'>('idle');
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const onCopy = async () => {
    const ok = await copyText(value);
    setState(ok ? 'copied' : 'error');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setState('idle'), 2000);
  };

  return (
    <div
      className={cn(
        'flex w-full min-w-0 items-stretch overflow-hidden rounded-[6px] border border-line-strong bg-raised',
        className,
      )}
    >
      <a
        href={`mailto:${value}`}
        className="flex min-w-0 flex-1 items-center gap-2.5 px-3 py-3 font-mono text-[12.5px] text-ink transition-precise hover:bg-ink/[0.04] sm:gap-3 sm:px-4 sm:text-[14.5px]"
      >
        <Icon name="mail" className="shrink-0 text-subtle" />
        <span className="truncate">{value}</span>
      </a>
      <button
        type="button"
        onClick={onCopy}
        aria-label={label}
        className={cn(
          'relative flex w-[6.25rem] shrink-0 items-center justify-center gap-1.5 border-l border-line-strong px-2.5 text-[12.5px] font-medium transition-precise sm:w-[7.25rem] sm:gap-2 sm:px-3 sm:text-[13px]',
          state === 'copied' ? 'bg-signal/10 text-signal' : 'text-muted hover:bg-ink/[0.05] hover:text-ink',
        )}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={state}
            initial={{ opacity: 0, y: 4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.16, ease: EASE_PRECISE }}
            className="flex items-center gap-2"
          >
            <Icon name={state === 'copied' ? 'check' : 'copy'} size={15} />
            {state === 'copied' ? 'Copiado' : state === 'error' ? 'Falhou' : 'Copiar'}
          </motion.span>
        </AnimatePresence>
      </button>
      <span className="sr-only" aria-live="polite">
        {state === 'copied' ? 'E-mail copiado para a área de transferência.' : ''}
      </span>
    </div>
  );
}
