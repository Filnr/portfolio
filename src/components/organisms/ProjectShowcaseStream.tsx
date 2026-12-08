import type { ReactNode } from 'react';
import { LayoutGroup, motion } from 'framer-motion';
import { projectsForTrack, skillCategories, tracks, type Project, type RoleTrack } from '../../data/resumeData';
import { useActiveRoleTrack } from '../../hooks/useActiveRoleTrack';
import { cn, EASE_PRECISE } from '../../lib/utils';
import { Badge, Divider, Heading, Icon, StatusDot, TechTag } from '../atoms';
import { ProjectMetricItem, RoleTrackSelector, SectionHeader } from '../molecules';
import { AnnaBotArchitecture } from './AnnaBotArchitecture';
import { ParadometroSystemMap } from './ParadometroSystemMap';
import { ShiftOptimizerModel } from './ShiftOptimizerModel';

/** Tecnologias relevantes por trilha (derivadas da matriz de competências) + extras de projeto. */
const EXTRA_TRACK_TECH: Record<RoleTrack, string[]> = {
  ai: ['python-telegram-bot', 'Otimização algorítmica'],
  data: ['Chart.js', 'Modelagem por restrições', 'Otimização algorítmica'],
  backend: ['Express', 'python-telegram-bot'],
};

const normalize = (name: string) => name.replace(/\s*\(.*\)\s*$/, '').trim().toLowerCase();

function isRelevantTech(tech: string, track: RoleTrack) {
  const key = normalize(tech);
  const fromMatrix = skillCategories
    .flatMap((c) => c.items)
    .some((s) => s.tracks.includes(track) && normalize(s.name) === key);
  return fromMatrix || EXTRA_TRACK_TECH[track].includes(tech);
}

/** Ato 3 — Superfície clara editorial com estudos de caso de engenharia. */
export function ProjectShowcaseStream() {
  const { track, setTrack } = useActiveRoleTrack();
  const ordered = projectsForTrack(track);

  return (
    <section id="projetos" aria-labelledby="projects-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeader
          index="03"
          eyebrow="Projetos"
          id="projects-title"
          title="Estudos de caso de engenharia."
          lede="Três sistemas construídos de ponta a ponta — de um agente de IA a um otimizador de escalas. A ordem e as leituras acompanham a vaga selecionada; nenhum projeto é ocultado."
        />

        <div className="mt-10 flex flex-col gap-3 border-y border-line py-3 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11.5px] text-subtle">
            ordenado por relevância para <span className="text-ink">{tracks[track].label}</span>
          </p>
          <RoleTrackSelector
            value={track}
            onChange={(t) => setTrack(t as RoleTrack)}
            labelStyle="short"
            layout="inline"
            ariaLabel="Reordenar projetos por vaga"
          />
        </div>

        <LayoutGroup id="projects">
          <div className="mt-4">
            {ordered.map((project, i) => (
              <motion.div
                key={project.id}
                layout="position"
                transition={{ duration: 0.35, ease: EASE_PRECISE }}
              >
                <ProjectCase project={project} position={i} total={ordered.length} track={track} />
              </motion.div>
            ))}
          </div>
        </LayoutGroup>
      </div>
    </section>
  );
}

interface ProjectCaseProps {
  project: Project;
  position: number;
  total: number;
  track: RoleTrack;
}

function ProjectCase({ project, position, total, track }: ProjectCaseProps) {
  const visual: Record<Project['id'], ReactNode> = {
    'anna-bot': <AnnaBotArchitecture />,
    paradometro: <ParadometroSystemMap />,
    'shift-optimizer': <ShiftOptimizerModel />,
  };

  const meta = <CaseMeta project={project} position={position} total={total} track={track} />;
  const body = <CaseBody project={project} track={track} />;

  return (
    <article
      id={`projeto-${project.id}`}
      aria-labelledby={`${project.id}-title`}
      className="scroll-mt-[calc(var(--nav-h)+1rem)] border-t border-line-strong py-14 first:border-t-0 md:py-20"
    >
      {project.id === 'anna-bot' && (
        // Split: texto à esquerda, diagrama fixo à direita
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-5">
            {meta}
            {body}
          </div>
          <div className="col-span-4 md:col-span-12 lg:col-span-7">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">{visual[project.id]}</div>
          </div>
        </div>
      )}

      {project.id === 'paradometro' && (
        // Empilhado: cabeçalho largo + métricas, diagrama em largura total, entregas em duas colunas
        <div className="grid-editorial gap-y-10">
          <div className="col-span-4 md:col-span-12 lg:col-span-7">{meta}</div>
          <div className="col-span-4 grid grid-cols-3 gap-4 self-end md:col-span-12 lg:col-span-5">
            {project.metrics.map((m, i) => (
              <ProjectMetricItem key={m.label} value={m.value} label={m.label} emphasis={i === 0} />
            ))}
          </div>
          <div className="col-span-4 md:col-span-12">{visual[project.id]}</div>
          <div className="col-span-4 md:col-span-12">
            <CaseBody project={project} track={track} columns hideMetrics />
          </div>
        </div>
      )}

      {project.id === 'shift-optimizer' && (
        // Espelhado: diagrama à esquerda, texto à direita
        <div className="grid-editorial gap-y-10">
          <div className="order-2 col-span-4 md:col-span-12 lg:order-1 lg:col-span-6">
            <div className="lg:sticky lg:top-[calc(var(--nav-h)+1.5rem)]">{visual[project.id]}</div>
          </div>
          <div className="order-1 col-span-4 md:col-span-12 lg:order-2 lg:col-span-5 lg:col-start-8">
            {meta}
            {body}
          </div>
        </div>
      )}
    </article>
  );
}

function CaseMeta({ project, position, total, track }: ProjectCaseProps) {
  return (
    <div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
        <span className="font-mono text-[12px] tabular text-subtle">
          <span className={position === 0 ? 'text-accent' : 'text-ink'}>{String(position + 1).padStart(2, '0')}</span>
          /{String(total).padStart(2, '0')}
        </span>
        <Badge tone="outline">{project.context}</Badge>
        {position === 0 && (
          <span className="flex items-center gap-1.5 font-mono text-[11px] text-ink">
            <StatusDot tone="accent" />
            em destaque para {tracks[track].shortLabel}
          </span>
        )}
      </div>

      <Heading level="h3" id={`${project.id}-title`} className="mt-5 !text-[clamp(2rem,4vw,3.25rem)]">
        {project.name}
      </Heading>
      <p className="mt-2 text-[16px] text-muted">{project.tagline}</p>

      {project.repo ? (
        <a
          href={project.repo.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group mt-5 inline-flex items-center gap-2 rounded-[4px] border border-line-strong px-3 py-2 font-mono text-[12px] text-ink transition-precise hover:border-ink/50"
        >
          <Icon name="github" size={14} />
          {project.repo.label}
          <Icon
            name="arrow-up-right"
            size={13}
            className="text-subtle transition-transform duration-200 group-hover:-translate-y-px group-hover:translate-x-px"
          />
        </a>
      ) : (
        <a
          href="#solides"
          className="group mt-5 inline-flex items-center gap-2 rounded-[4px] border border-dashed border-line-strong px-3 py-2 font-mono text-[12px] text-muted transition-precise hover:text-ink"
        >
          Ver contexto da pesquisa na Experiência
          <Icon name="arrow-right" size={13} />
        </a>
      )}
    </div>
  );
}

function CaseBody({
  project,
  track,
  columns,
  hideMetrics,
}: {
  project: Project;
  track: RoleTrack;
  columns?: boolean;
  hideMetrics?: boolean;
}) {
  return (
    <div className={cn(columns ? 'grid gap-x-6 gap-y-8 md:grid-cols-12' : 'mt-8')}>
      <div className={cn(columns && 'md:col-span-5')}>
        <motion.div
          key={track}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.22, ease: EASE_PRECISE }}
          className="rounded-[6px] border-l-2 border-accent bg-accent/[0.06] px-4 py-3"
        >
          <p className="font-mono text-[11px] text-accent">leitura para {tracks[track].shortLabel}</p>
          <p className="mt-1.5 text-[14.5px] leading-relaxed text-ink">{project.trackNotes[track]}</p>
        </motion.div>

        {!hideMetrics && (
          <div className="mt-8 grid grid-cols-3 gap-4">
            {project.metrics.map((m, i) => (
              <ProjectMetricItem key={m.label} value={m.value} label={m.label} emphasis={i === 0} />
            ))}
          </div>
        )}
      </div>

      <div className={cn(columns ? 'md:col-span-7' : 'mt-8')}>
        <Divider label="Entregas" />
        <ul className="mt-1">
          {project.deliverables.map((d, i) => (
            <li key={i} className="grid grid-cols-[2rem_1fr] gap-2 border-b border-line py-3.5 last:border-b-0">
              <span className="pt-0.5 font-mono text-[11px] tabular text-subtle">{String(i + 1).padStart(2, '0')}</span>
              <span className="text-[14.5px] leading-relaxed text-muted">{d}</span>
            </li>
          ))}
        </ul>

        <Divider label="Stack" className="mt-6" />
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.stack.map((s) => (
            <TechTag key={s} label={s} active={isRelevantTech(s, track)} />
          ))}
        </div>
      </div>
    </div>
  );
}
