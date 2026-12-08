import { AnimatePresence, motion } from 'framer-motion';
import { timeline, type TimelineEntry } from '../../data/resumeData';
import { useScrollSection } from '../../hooks/useScrollSection';
import { cn, EASE_PRECISE } from '../../lib/utils';
import { Badge, Divider, Heading, Icon, TechTag } from '../atoms';
import { SectionHeader } from '../molecules';

const YEAR_START = 2024;
const YEAR_END = 2028;
const YEARS = Array.from({ length: YEAR_END - YEAR_START + 1 }, (_, i) => YEAR_START + i);
const chapterIds = timeline.map((t) => t.id);

/** Ato 2 — Experiência e formação em split-screen com painel esquerdo fixo. */
export function StickyExperienceTimeline() {
  const { activeId, activeIndex } = useScrollSection(chapterIds, {
    rootMargin: '-38% 0px -58% 0px',
    lockLastAtBottom: false,
  });
  const active = timeline[activeIndex] ?? timeline[0];

  return (
    <section id="experiencia" aria-labelledby="experience-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeader
          index="02"
          eyebrow="Experiência & Formação"
          id="experience-title"
          title="Pesquisa aplicada e base acadêmica."
          lede="Iniciação científica na Sólides, com otimização algorítmica em Python, e bacharelado em Ciência da Computação na PUC Minas."
        />

        {/* Indicador compacto (mobile/tablet) */}
        <div className="sticky top-[var(--nav-h)] z-20 -mx-5 mt-10 border-b border-line bg-[color-mix(in_srgb,var(--surface)_92%,transparent)] px-5 py-3 backdrop-blur-[6px] md:-mx-8 md:px-8 lg:hidden">
          <div className="flex items-center gap-3 font-mono text-[11.5px]">
            <span className="tabular text-accent">
              {String(activeIndex + 1).padStart(2, '0')}/{String(timeline.length).padStart(2, '0')}
            </span>
            <span className="h-3 w-px bg-line-strong" aria-hidden />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={active.id}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18, ease: EASE_PRECISE }}
                className="truncate text-ink"
              >
                {active.org} — {active.kind}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="grid-editorial mt-8 gap-y-10 lg:mt-16">
          {/* Coluna fixa */}
          <aside className="col-span-4 hidden md:col-span-12 lg:col-span-5 lg:block" aria-label="Contexto ativo">
            <div className="sticky top-[calc(var(--nav-h)+2rem)] flex h-[calc(100svh-var(--nav-h)-4rem)] max-h-[44rem] flex-col justify-between gap-8 rounded-[8px] border border-line-strong bg-raised p-6">
              <div>
                <div className="flex items-center justify-between">
                  <span className="text-eyebrow text-subtle">Contexto ativo</span>
                  <span className="font-mono text-[12px] tabular text-subtle">
                    <span className="text-ink">{String(activeIndex + 1).padStart(2, '0')}</span> /{' '}
                    {String(timeline.length).padStart(2, '0')}
                  </span>
                </div>

                <AnimatePresence mode="wait" initial={false}>
                  <motion.div
                    key={active.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_PRECISE }}
                    className="mt-6"
                  >
                    <Badge tone="accent">{active.kind}</Badge>
                    <p className="mt-4 font-display-tight text-[2rem] font-medium leading-[1.05] text-ink">
                      {active.org}
                    </p>
                    <p className="mt-1.5 text-[14.5px] text-muted">{active.role}</p>
                    <p className="mt-1 font-mono text-[12px] text-subtle">{active.period}</p>

                    <dl className="mt-6 grid grid-cols-2 border-l border-t border-line">
                      {active.indicators.map((ind) => (
                        <div key={ind.label} className="border-b border-r border-line p-3">
                          <dt className="text-eyebrow text-subtle">{ind.label}</dt>
                          <dd className="mt-1.5 text-[13.5px] leading-snug text-ink">{ind.value}</dd>
                        </div>
                      ))}
                    </dl>
                  </motion.div>
                </AnimatePresence>
              </div>

              <div className="space-y-6">
                <TimelineGantt activeId={activeId} />
                <nav aria-label="Capítulos">
                  <ul className="space-y-1">
                    {timeline.map((entry, i) => {
                      const on = entry.id === activeId;
                      return (
                        <li key={entry.id}>
                          <a
                            href={`#${entry.id}`}
                            aria-current={on ? 'step' : undefined}
                            className={cn(
                              'flex items-center gap-3 rounded-[4px] px-2 py-1.5 text-[13px] transition-precise',
                              on ? 'bg-ink/[0.05] text-ink' : 'text-subtle hover:text-ink',
                            )}
                          >
                            <span className={cn('font-mono text-[11px] tabular', on && 'text-accent')}>
                              {String(i + 1).padStart(2, '0')}
                            </span>
                            <span className="flex-1">
                              {entry.org} — {entry.kind}
                            </span>
                            <span className="font-mono text-[11px] tabular">
                              {entry.start}–{entry.end}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                </nav>
              </div>
            </div>
          </aside>

          {/* Coluna rolável */}
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <div className="mb-10 rounded-[6px] border border-line-strong bg-raised p-4 lg:hidden">
              <TimelineGantt activeId={activeId} />
            </div>
            {timeline.map((entry, i) => (
              <Chapter key={entry.id} entry={entry} index={i} active={entry.id === activeId} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Chapter({ entry, index, active }: { entry: TimelineEntry; index: number; active: boolean }) {
  return (
    <article
      id={entry.id}
      aria-labelledby={`${entry.id}-title`}
      className={cn(
        'border-t border-line-strong pb-16 pt-8 transition-opacity duration-300 lg:min-h-[80svh] lg:pb-24',
        !active && 'lg:opacity-55',
      )}
    >
      <div className="flex flex-wrap items-baseline justify-between gap-3">
        <p className="font-mono text-[12px] text-subtle">
          <span className="text-accent">{String(index + 1).padStart(2, '0')}</span> — {entry.kind}
        </p>
        <p className="font-mono text-[12px] tabular text-muted">{entry.period}</p>
      </div>

      <Heading level="h3" id={`${entry.id}-title`} className="mt-5">
        {entry.role}
      </Heading>
      <p className="mt-2 text-[15px] text-muted">
        <span className="font-medium text-ink">{entry.org}</span>
        {entry.location && <> · {entry.location}</>}
        {entry.status && <> · {entry.status}</>}
      </p>
      {entry.area && (
        <p className="mt-6 max-w-[52ch] border-l border-accent pl-4 text-[15px] leading-relaxed text-ink">
          {entry.area}
        </p>
      )}

      {entry.id === 'solides' && <ResearchPipeline />}

      <Divider label="Atividades" className="mt-10" />
      <ol className="mt-2">
        {entry.bullets.map((b, i) => (
          <li key={i} className="grid grid-cols-[2.25rem_1fr] gap-2 border-b border-line py-4 last:border-b-0">
            <span className="pt-0.5 font-mono text-[11.5px] tabular text-subtle">
              {String(i + 1).padStart(2, '0')}
            </span>
            <span className="text-[15px] leading-relaxed text-muted">{b}</span>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap gap-2">
        {entry.tags.map((t) => (
          <TechTag key={t} label={t} />
        ))}
      </div>

      {entry.id === 'puc-minas' && (
        <a
          href="#projeto-paradometro"
          className="group mt-8 inline-flex items-center gap-2 text-[14px] text-ink transition-precise hover:text-accent"
        >
          Ver o estudo de caso do Paradômetro
          <Icon name="arrow-right" size={14} className="transition-transform duration-200 group-hover:translate-x-0.5" />
        </a>
      )}
    </article>
  );
}

/** Fluxo do otimizador de escalas — derivado diretamente das atividades da pesquisa. */
function ResearchPipeline() {
  const steps = [
    { k: 'entrada', v: 'Disponibilidade de cada pessoa + regras trabalhistas brasileiras' },
    { k: 'modelo', v: 'Problema modelado como conjunto de restrições (Python)' },
    { k: 'saída', v: 'Turnos gerados automaticamente' },
    { k: 'validação', v: 'Comparação com cenários de escala da pesquisa' },
  ];
  return (
    <div className="mt-10">
      <p className="text-eyebrow text-subtle">Fluxo do otimizador</p>
      <ol className="mt-3 grid grid-cols-1 gap-px overflow-hidden rounded-[6px] border border-line-strong bg-line-strong sm:grid-cols-2 xl:grid-cols-4">
        {steps.map((s, i) => (
          <motion.li
            key={s.k}
            initial={{ opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-10% 0px' }}
            transition={{ duration: 0.25, delay: i * 0.08, ease: EASE_PRECISE }}
            className="relative bg-surface p-4"
          >
            <span className="font-mono text-[11px] text-accent">
              {String(i + 1).padStart(2, '0')} · {s.k}
            </span>
            <p className="mt-2 text-[13.5px] leading-snug text-ink">{s.v}</p>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}

function TimelineGantt({ activeId }: { activeId: string }) {
  const span = YEAR_END - YEAR_START;
  // Ordena: formação (mais longa) por cima, experiência abaixo
  const rows = [...timeline].sort((a, b) => a.start - b.start);
  return (
    <figure aria-label="Linha do tempo 2024–2028">
      <div className="space-y-2.5">
        {rows.map((entry) => {
          const on = entry.id === activeId;
          const left = ((entry.start - YEAR_START) / span) * 100;
          const width = ((entry.end - entry.start) / span) * 100;
          return (
            <div key={entry.id} className="grid grid-cols-[5.5rem_1fr] items-center gap-3">
              <span className={cn('truncate font-mono text-[11px]', on ? 'text-ink' : 'text-subtle')}>
                {entry.kind === 'Formação' ? 'Graduação' : 'IC Sólides'}
              </span>
              <div className="relative h-2">
                <span aria-hidden className="absolute inset-y-[3px] left-0 right-0 bg-line" />
                <motion.span
                  className={cn('absolute inset-y-0 rounded-[1px]', on ? 'bg-accent' : 'bg-line-strong')}
                  style={{ left: `${left}%`, width: `${width}%` }}
                  initial={false}
                  animate={{ opacity: on ? 1 : 0.9 }}
                  transition={{ duration: 0.2 }}
                />
                {entry.endIsForecast && (
                  <span
                    aria-hidden
                    className="absolute -inset-y-1 right-0 w-px border-r border-dashed border-ink/50"
                    title="Previsão"
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <div className="mt-2 grid grid-cols-[5.5rem_1fr] gap-3">
        <span />
        <div className="flex justify-between font-mono text-[10.5px] tabular text-subtle">
          {YEARS.map((y) => (
            <span key={y}>{y === YEAR_END ? `${y}*` : y}</span>
          ))}
        </div>
      </div>
      <figcaption className="mt-2 text-right font-mono text-[10.5px] text-subtle">* previsão de conclusão</figcaption>
    </figure>
  );
}
