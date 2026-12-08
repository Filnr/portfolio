import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Icon } from '../atoms';
import { cvFiles, ROLE_TRACKS, tracks, type RoleTrack } from '../../data/resumeData';
import { cn, EASE_PRECISE } from '../../lib/utils';

interface CvDownloadMenuProps {
  /** Trilha ativa — o PDF correspondente aparece como recomendado */
  activeTrack: RoleTrack;
  size?: 'sm' | 'md';
  align?: 'start' | 'end';
  label?: string;
  className?: string;
}

/**
 * Botão "Baixar Currículo (PDF)" com menu que oferece exatamente o PDF de cada vaga.
 * Fecha com Esc, clique externo ou Tab; navegação por setas entre os itens.
 */
export function CvDownloadMenu({
  activeTrack,
  size = 'md',
  align = 'start',
  label = 'Baixar Currículo (PDF)',
  className,
}: CvDownloadMenuProps) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const itemRefs = useRef<Array<HTMLAnchorElement | null>>([]);
  const menuId = useId();

  // Recomendado primeiro, demais na ordem padrão
  const ordered = [activeTrack, ...ROLE_TRACKS.filter((t) => t !== activeTrack)];

  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointer);
    const raf = requestAnimationFrame(() => itemRefs.current[0]?.focus());
    return () => {
      document.removeEventListener('pointerdown', onPointer);
      cancelAnimationFrame(raf);
    };
  }, [open]);

  const close = (refocus = true) => {
    setOpen(false);
    if (refocus) buttonRef.current?.focus();
  };

  const onMenuKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const items = itemRefs.current.filter(Boolean) as HTMLAnchorElement[];
    const current = items.indexOf(document.activeElement as HTMLAnchorElement);
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      items[(current + 1) % items.length]?.focus();
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      items[(current - 1 + items.length) % items.length]?.focus();
    } else if (e.key === 'Tab') {
      setOpen(false);
    }
  };

  return (
    <div ref={rootRef} className={cn('relative inline-block', className)}>
      <button
        ref={buttonRef}
        type="button"
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' && !open) {
            e.preventDefault();
            setOpen(true);
          }
        }}
        className={cn(
          'inline-flex select-none items-center whitespace-nowrap rounded-[4px] bg-accent font-medium text-accent-ink transition-precise hover:brightness-110 active:translate-y-px',
          size === 'md' ? 'h-11 gap-2.5 pl-4 pr-3 text-sm' : 'h-8 gap-2 pl-3 pr-2 text-[13px]',
        )}
      >
        <Icon name="download" size={size === 'md' ? 16 : 14} />
        <span>{label}</span>
        <span className={cn('ml-0.5 h-4 w-px bg-accent-ink/25', size === 'sm' && 'hidden')} aria-hidden />
        <Icon
          name="chevron-down"
          size={14}
          className={cn('transition-transform duration-200', open && 'rotate-180')}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            id={menuId}
            role="menu"
            aria-label="Escolha o currículo por vaga"
            onKeyDown={onMenuKeyDown}
            initial={{ opacity: 0, y: -4, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.16, ease: EASE_PRECISE }}
            className={cn(
              'absolute top-[calc(100%+6px)] z-50 w-[min(20rem,calc(100vw-2.5rem))] origin-top overflow-hidden rounded-[6px] border border-white/12 bg-[#15181e] p-1 text-[#e9ebee] shadow-[0_12px_32px_-12px_rgb(0_0_0/0.6)]',
              align === 'end' ? 'right-0' : 'left-0',
            )}
          >
            <p className="px-3 pb-1.5 pt-2 font-mono text-[10.5px] uppercase tracking-[0.08em] text-[#7d838c]">
              PDF por vaga · 1 página
            </p>
            {ordered.map((t, i) => {
              const file = cvFiles[t];
              const recommended = t === activeTrack;
              return (
                <a
                  key={t}
                  ref={(el) => {
                    itemRefs.current[i] = el;
                  }}
                  role="menuitem"
                  href={file.href}
                  download={file.fileName}
                  onClick={() => close(false)}
                  className="group flex items-start gap-3 rounded-[4px] px-3 py-2.5 outline-none transition-precise hover:bg-white/[0.06] focus-visible:bg-white/[0.08]"
                >
                  <Icon name="file" size={16} className="mt-0.5 shrink-0 text-[#7d838c]" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center gap-2 text-[13.5px] font-medium">
                      {tracks[t].shortLabel}
                      {recommended && (
                        <span className="rounded-[3px] bg-[#ff7a45]/15 px-1.5 font-mono text-[10px] leading-4 text-[#ff9a6e]">
                          vaga atual
                        </span>
                      )}
                    </span>
                    <span className="block truncate font-mono text-[11px] text-[#7d838c]">
                      {file.fileName}
                    </span>
                  </span>
                  <Icon
                    name="download"
                    size={14}
                    className="mt-1 shrink-0 text-[#7d838c] transition-precise group-hover:text-[#e9ebee]"
                  />
                </a>
              );
            })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
