import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { skillCategories, tracks, type RoleTrack } from '../../data/resumeData';
import { useActiveRoleTrack } from '../../hooks/useActiveRoleTrack';
import { cn, EASE_PRECISE } from '../../lib/utils';
import { TechTag } from '../atoms';
import { RoleTrackSelector, SectionHeader, type TrackFilter } from '../molecules';

/** Ato 4 (parte 1) — Matriz de competências filtrável sincronizada com a trilha ativa. */
export function SkillMatrixFilter() {
  const { track, setTrack } = useActiveRoleTrack();
  const [filter, setFilter] = useState<TrackFilter>(track);

  // Mantém o filtro sincronizado quando a trilha muda no Hero ou em Projetos
  useEffect(() => {
    setFilter(track);
  }, [track]);

  const handleFilterChange = (next: TrackFilter) => {
    setFilter(next);
    if (next !== 'all') {
      setTrack(next);
    }
  };

  const totalSkills = skillCategories.reduce((acc, cat) => acc + cat.items.length, 0);
  const matchedSkills =
    filter === 'all'
      ? totalSkills
      : skillCategories.reduce(
          (acc, cat) => acc + cat.items.filter((item) => item.tracks.includes(filter)).length,
          0,
        );

  return (
    <section id="competencias" aria-labelledby="skills-title" className="relative py-24 md:py-32">
      <div className="shell">
        <SectionHeader
          index="04"
          eyebrow="Competências"
          id="skills-title"
          title="Stack técnica e idiomas."
          lede="Base sólida em Python, Java e SQL, combinando desenvolvimento backend, persistência relacional, análise de dados e integração com LLMs."
          aside={
            <div className="flex flex-col gap-1 border-l border-line-strong pl-4 lg:mt-1">
              <span className="font-mono text-[1.75rem] leading-none tabular text-ink">
                {String(matchedSkills).padStart(2, '0')}
                <span className="text-subtle">/{String(totalSkills).padStart(2, '0')}</span>
              </span>
              <span className="font-mono text-[11px] text-subtle">
                {filter === 'all'
                  ? 'todas as competências visíveis'
                  : `em foco para ${tracks[filter].shortLabel}`}
              </span>
            </div>
          }
        />

        {/* Barra de filtro sincronizada com a trilha */}
        <div className="mt-10 flex flex-col gap-3 border-y border-line py-3 md:flex-row md:items-center md:justify-between">
          <p className="font-mono text-[11.5px] text-subtle">
            {filter === 'all' ? (
              <>exibindo todas as categorias sem filtro</>
            ) : (
              <>
                destacando competências para{' '}
                <span className="text-ink">{tracks[filter].label}</span>
              </>
            )}
          </p>
          <RoleTrackSelector
            value={filter}
            onChange={(next) => handleFilterChange(next as TrackFilter)}
            includeAll
            labelStyle="short"
            layout="inline"
            ariaLabel="Filtrar competências por trilha"
          />
        </div>

        {/* Grade assimétrica de categorias (editorial: linhas de 1px, sem cards uniformes) */}
        <div className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-[8px] border border-line-strong bg-line md:grid-cols-12">
          {skillCategories.map((category, idx) => {
            const matchCount =
              filter === 'all'
                ? category.items.length
                : category.items.filter((s) => s.tracks.includes(filter)).length;

            // Ritmo assimétrico intencional: 3 blocos na linha 1 (4+4+4) e 2 na linha 2 (7+5)
            const spanClass =
              idx < 3
                ? 'md:col-span-6 lg:col-span-4'
                : idx === 3
                  ? 'md:col-span-6 lg:col-span-7'
                  : 'md:col-span-12 lg:col-span-5';

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-8% 0px' }}
                transition={{ duration: 0.25, delay: idx * 0.05, ease: EASE_PRECISE }}
                className={cn('flex flex-col justify-between bg-surface p-6 sm:p-7', spanClass)}
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-line pb-3">
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-[11px] tabular text-accent">
                        {String(idx + 1).padStart(2, '0')}
                      </span>
                      <h3 className="font-display-tight text-[1.125rem] font-medium text-ink">
                        {category.label}
                      </h3>
                    </div>
                    <span className="font-mono text-[11px] tabular text-subtle">
                      {filter === 'all'
                        ? `${category.items.length} itens`
                        : `${matchCount}/${category.items.length}`}
                    </span>
                  </div>

                  <ul className="mt-5 flex flex-wrap gap-2">
                    {category.items.map((skill) => {
                      const matches = filter === 'all' || skill.tracks.includes(filter as RoleTrack);
                      const isActive = filter !== 'all' && matches;
                      const isDimmed = filter !== 'all' && !matches;

                      return (
                        <li key={skill.name}>
                          <TechTag
                            label={skill.name}
                            detail={skill.detail}
                            active={isActive}
                            dimmed={isDimmed}
                            size="md"
                          />
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {category.id === 'idioms' && (
                  <p className="mt-6 border-t border-line pt-3 font-mono text-[11px] text-subtle">
                    Comunicação técnica e documentação em português e inglês.
                  </p>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
