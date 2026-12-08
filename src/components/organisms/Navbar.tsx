import { motion, type MotionValue } from 'framer-motion';
import { profile, sections, type RoleTrack, type SectionId } from '../../data/resumeData';
import { cn } from '../../lib/utils';
import { CvDownloadMenu } from '../molecules';

interface NavbarProps {
  activeId: SectionId;
  progress: MotionValue<number>;
  track: RoleTrack;
}

/** Barra de navegação fixa: monograma, seções com indicador ativo, CV e progresso de leitura. */
export function Navbar({ activeId, progress, track }: NavbarProps) {
  const active = sections.find((s) => s.id === activeId) ?? sections[0];

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[var(--nav-h)] border-b border-line bg-[color-mix(in_srgb,var(--surface)_88%,transparent)] backdrop-blur-[6px]">
      <div className="shell flex h-full items-center justify-between gap-4">
        <a href="#inicio" className="group flex items-center gap-3" aria-label="Filipe Nery Rabelo — início">
          <span className="flex size-7 items-center justify-center rounded-[4px] border border-line-strong font-display-tight text-[13px] font-semibold text-ink transition-precise group-hover:border-ink/50">
            {profile.initials}
          </span>
          <span className="hidden text-[13.5px] font-medium text-ink sm:inline">{profile.name}</span>
        </a>

        <nav aria-label="Seções" className="hidden md:block">
          <ul className="flex items-center gap-1">
            {sections.slice(1).map((s) => {
              const isActive = s.id === activeId;
              return (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    aria-current={isActive ? 'location' : undefined}
                    className={cn(
                      'relative flex h-8 items-center gap-1.5 rounded-[4px] px-2.5 text-[13px] transition-precise',
                      isActive ? 'text-ink' : 'text-subtle hover:text-ink',
                    )}
                  >
                    <span className={cn('font-mono text-[10.5px] tabular', isActive ? 'text-accent' : 'text-subtle')}>
                      {s.index}
                    </span>
                    {s.label}
                    {isActive && (
                      <motion.span
                        layoutId="nav-active"
                        className="absolute inset-x-2.5 -bottom-[11px] h-px bg-ink"
                        transition={{ type: 'spring', stiffness: 500, damping: 40 }}
                      />
                    )}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="font-mono text-[11px] tabular text-subtle md:hidden" aria-live="polite">
            <span className="text-accent">{active.index}</span> {active.label}
          </span>
          <CvDownloadMenu activeTrack={track} size="sm" align="end" label="CV" />
        </div>
      </div>

      <motion.div
        aria-hidden
        className="absolute inset-x-0 -bottom-px h-px origin-left bg-accent"
        style={{ scaleX: progress }}
      />
    </header>
  );
}
