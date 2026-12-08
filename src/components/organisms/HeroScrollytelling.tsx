import { useRef } from 'react';
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import {
  profile,
  projectsForTrack,
  summarySegments,
  type RoleTrack,
} from '../../data/resumeData';
import { useActiveRoleTrack } from '../../hooks/useActiveRoleTrack';
import { cn, EASE_PRECISE } from '../../lib/utils';
import { Icon, IconLink, StatusDot } from '../atoms';
import { CvDownloadMenu, RoleTrackSelector } from '../molecules';

const fade = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -6 },
  transition: { duration: 0.22, ease: EASE_PRECISE },
};

/** Ato 1 — Hero assimétrico com seletor das 3 trilhas de estágio. */
export function HeroScrollytelling() {
  const { track, setTrack, profile: trackProfile } = useActiveRoleTrack();
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const copyY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48]);
  const panelY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -120]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, reduce ? 1 : 0.25]);

  const ordered = projectsForTrack(track);

  return (
    <section
      id="inicio"
      ref={ref}
      aria-labelledby="hero-title"
      className="relative flex min-h-[100svh] flex-col pt-[calc(var(--nav-h)+2rem)] md:pt-[calc(var(--nav-h)+2.75rem)]"
    >
      <div className="shell flex flex-1 flex-col">
        {/* Linha de contexto */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.4, ease: EASE_PRECISE }}
          className="flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-[11.5px] text-muted"
        >
          <span className="flex items-center gap-2 text-ink">
            <StatusDot pulse />
            Buscando estágio
          </span>
          <span aria-hidden className="hidden h-3 w-px bg-line-strong sm:block" />
          <span>{profile.location}</span>
          <span aria-hidden className="hidden h-3 w-px bg-line-strong sm:block" />
          <span>
            {profile.course} · {profile.institution} · {profile.semester}
          </span>
        </motion.div>

        {/* Nome */}
        <motion.h1
          id="hero-title"
          style={{ opacity: titleOpacity }}
          className="mt-5 font-display-tight text-[clamp(2.85rem,8.4vw,7.25rem)] font-medium leading-[0.9] text-ink md:mt-6"
        >
          Filipe Nery
          <br />
          <span className="text-subtle">Rabelo</span>
        </motion.h1>

        <div className="grid-editorial mt-8 flex-1 gap-y-10 pb-14 md:mt-10 md:pb-16">
          {/* Coluna principal */}
          <motion.div style={{ y: copyY }} className="col-span-4 md:col-span-12 lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <p className="text-eyebrow text-subtle" id="track-label">
                Objetivo de estágio
              </p>
              <p className="hidden font-mono text-[11px] text-subtle md:block">
                ← → para alternar
              </p>
            </div>
            <RoleTrackSelector
              value={track}
              onChange={(t) => setTrack(t as RoleTrack)}
              ariaLabel="Selecione a vaga de estágio"
              className="mt-3"
            />

            <div className="mt-6 min-h-[9rem] sm:min-h-[7.5rem]" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={track} {...fade}>
                  <p className="font-mono text-[12.5px] text-accent">
                    {trackProfile.cvTitle}
                    <span className="text-subtle"> | </span>
                    <span className="text-muted">{trackProfile.coreStack.join(' · ')}</span>
                  </p>
                  <p className="mt-3 max-w-[34ch] font-display-tight text-[clamp(1.375rem,2.4vw,1.875rem)] leading-[1.15] text-ink">
                    {trackProfile.headline}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.7] text-muted">
              {summarySegments.map((seg, i) => {
                const on = seg.focus.includes(track);
                return seg.focus.length === 0 ? (
                  <span key={i}>{seg.text}</span>
                ) : (
                  <mark
                    key={i}
                    className={cn(
                      'rounded-[2px] bg-transparent text-muted transition-[background-color,color,box-shadow] duration-200 ease-[var(--ease-precise)] [box-decoration-break:clone]',
                      on && 'bg-accent/14 text-ink shadow-[inset_0_-1px_0_0_var(--accent)]',
                    )}
                  >
                    {seg.text}
                  </mark>
                );
              })}
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <CvDownloadMenu activeTrack={track} />
              <div className="flex items-center gap-2">
                <IconLink href={profile.github} icon="github" label="GitHub" />
                <IconLink href={profile.linkedin} icon="linkedin" label="LinkedIn" />
                <IconLink href={`mailto:${profile.email}`} icon="mail" label={`E-mail: ${profile.email}`} />
              </div>
            </div>
          </motion.div>

          {/* Painel de especificação */}
          <motion.aside
            style={{ y: panelY }}
            aria-label="Resumo da trilha selecionada"
            className="col-span-4 self-start md:col-span-8 lg:col-span-4 lg:col-start-9 lg:mt-1"
          >
            <div className="rounded-[6px] border border-line-strong bg-raised">
              <div className="flex items-center justify-between border-b border-line px-4 py-3">
                <span className="font-mono text-[11.5px] text-muted">trilha.config</span>
                <span className="font-mono text-[11px] text-subtle">
                  ?trilha=<span className="text-accent">{trackProfile.slug}</span>
                </span>
              </div>

              <dl className="divide-y divide-line font-mono text-[12px]">
                <SpecRow label="vaga" track={track}>
                  {trackProfile.shortLabel}
                </SpecRow>
                <SpecRow label="stack base" track={track}>
                  {trackProfile.coreStack.join(' · ')}
                </SpecRow>
                <SpecRow label="evidência" track={track}>
                  {trackProfile.evidence.label}
                </SpecRow>
                <SpecRow label="em foco" track={track}>
                  {trackProfile.focusSkills.join(', ')}
                </SpecRow>
              </dl>

              <div className="border-t border-line px-4 pb-4 pt-3">
                <p className="text-eyebrow text-subtle">Projetos · ordem por relevância</p>
                <ol className="mt-3 space-y-1.5">
                  {ordered.map((p, i) => (
                    <motion.li
                      key={p.id}
                      layout
                      transition={{ duration: 0.25, ease: EASE_PRECISE }}
                      className="group"
                    >
                      <a
                        href={`#projeto-${p.id}`}
                        className="flex items-center gap-3 rounded-[4px] py-1.5 text-[13.5px] transition-precise hover:text-ink"
                      >
                        <span className={cn('font-mono text-[11px] tabular', i === 0 ? 'text-accent' : 'text-subtle')}>
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <span className={cn('flex-1', i === 0 ? 'text-ink' : 'text-muted')}>{p.name}</span>
                        <Icon
                          name="arrow-right"
                          size={14}
                          className="text-subtle opacity-0 transition-precise group-hover:translate-x-0.5 group-hover:opacity-100"
                        />
                      </a>
                    </motion.li>
                  ))}
                </ol>
              </div>
            </div>

            <p className="mt-3 font-mono text-[11px] leading-relaxed text-subtle">
              Todo o conteúdo permanece visível — a trilha só altera ordem e ênfase.
            </p>
          </motion.aside>
        </div>

        <a
          href="#experiencia"
          className="group mb-6 hidden items-center gap-3 self-start font-mono text-[11px] text-subtle transition-precise hover:text-ink md:flex"
        >
          <span className="flex size-6 items-center justify-center rounded-full border border-line-strong">
            <Icon name="arrow-down" size={12} className="motion-safe:animate-[nudge_2.4s_ease-in-out_infinite]" />
          </span>
          Experiência e formação
        </a>
      </div>
    </section>
  );
}

function SpecRow({ label, track, children }: { label: string; track: RoleTrack; children: string }) {
  return (
    <div className="grid grid-cols-[6.5rem_1fr] gap-3 px-4 py-2.5">
      <dt className="text-subtle">{label}</dt>
      <dd className="relative min-h-[1.25rem] overflow-hidden text-ink">
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={`${track}-${children}`}
            className="block leading-relaxed"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.18, ease: EASE_PRECISE }}
          >
            {children}
          </motion.span>
        </AnimatePresence>
      </dd>
    </div>
  );
}
