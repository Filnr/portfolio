import { motion, useReducedMotion } from 'framer-motion';
import { cn, EASE_PRECISE } from '../../lib/utils';

const DAYS = ['Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb', 'Dom'];
const PEOPLE = ['P1', 'P2', 'P3', 'P4'];

/* Escala ilustrativa: 'm' manhã · 't' tarde · 'x' indisponível · '' folga */
const GRID: string[][] = [
  ['m', 'm', 'x', 'm', 'm', '', ''],
  ['t', '', 't', 't', 'x', 'm', ''],
  ['', 't', 'm', '', 't', 't', 'x'],
  ['x', 'm', 't', 'm', '', '', 'm'],
];

/** Modelo do otimizador de escalas: entradas → restrições → escala → validação. */
export function ShiftOptimizerModel({ className }: { className?: string }) {
  const reduce = useReducedMotion();

  return (
    <div className={cn('rounded-[8px] border border-line-strong bg-raised', className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-[11.5px] text-muted">otimizador / modelo de restrições</span>
        <span className="font-mono text-[11px] text-subtle">Python</span>
      </div>

      <div className="grid grid-cols-1 gap-px bg-line sm:grid-cols-2">
        <InputCard
          step="01"
          title="Disponibilidade individual"
          body="Janelas em que cada pessoa pode trabalhar."
        />
        <InputCard
          step="02"
          title="Regras trabalhistas (CLT)"
          body="Legislação trabalhista brasileira tratada como restrições."
        />
      </div>

      <div className="flex items-center gap-3 border-y border-line bg-ink/[0.03] px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] text-accent">03</span>
        <span className="text-[13.5px] font-medium text-ink">Conjunto de restrições</span>
        <span className="h-px flex-1 bg-line-strong" aria-hidden />
        <span className="font-mono text-[11px] text-subtle">geração automática de turnos</span>
      </div>

      {/* Escala gerada */}
      <div className="px-4 py-5 sm:px-5">
        <div className="flex items-baseline justify-between">
          <p className="text-eyebrow text-subtle">04 · Escala gerada</p>
          <p className="font-mono text-[10.5px] text-subtle">escala ilustrativa</p>
        </div>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full min-w-[19rem] border-separate border-spacing-1 font-mono text-[10.5px]">
            <thead>
              <tr>
                <th className="w-8" />
                {DAYS.map((d) => (
                  <th key={d} scope="col" className="pb-1 text-center font-normal text-subtle">
                    {d}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GRID.map((row, r) => (
                <tr key={PEOPLE[r]}>
                  <th scope="row" className="pr-1 text-left font-normal text-subtle">
                    {PEOPLE[r]}
                  </th>
                  {row.map((cell, c) => (
                    <td key={c} className="p-0">
                      <motion.div
                        initial={reduce ? false : { opacity: 0, scale: 0.85 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, margin: '-10% 0px' }}
                        transition={{ duration: 0.2, delay: (r * 7 + c) * 0.018, ease: EASE_PRECISE }}
                        className={cn(
                          'flex h-7 items-center justify-center rounded-[2px] border',
                          cell === 'm' && 'border-transparent bg-ink text-surface',
                          cell === 't' && 'border-ink/60 bg-ink/15 text-ink',
                          cell === 'x' &&
                            'border-line-strong bg-[repeating-linear-gradient(135deg,var(--line-strong)_0_2px,transparent_2px_6px)] text-subtle',
                          cell === '' && 'border-line text-transparent',
                        )}
                      >
                        {cell === 'm' ? 'M' : cell === 't' ? 'T' : ''}
                        <span className="sr-only">
                          {cell === 'm' ? 'manhã' : cell === 't' ? 'tarde' : cell === 'x' ? 'indisponível' : 'folga'}
                        </span>
                      </motion.div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-[10.5px] text-subtle">
          <Legend className="bg-ink">turno manhã</Legend>
          <Legend className="border border-ink/60 bg-ink/15">turno tarde</Legend>
          <Legend className="border border-line-strong bg-[repeating-linear-gradient(135deg,var(--line-strong)_0_2px,transparent_2px_6px)]">
            indisponível
          </Legend>
          <Legend className="border border-line">folga</Legend>
        </div>
      </div>

      <div className="flex items-center gap-3 border-t border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-[11px] text-accent">05</span>
        <span className="text-[13.5px] text-ink">Validação contra os cenários de escala levantados na pesquisa</span>
      </div>
    </div>
  );
}

function InputCard({ step, title, body }: { step: string; title: string; body: string }) {
  return (
    <div className="bg-raised px-4 py-4 sm:px-5">
      <span className="font-mono text-[11px] text-accent">{step} · entrada</span>
      <p className="mt-1.5 text-[14px] font-medium text-ink">{title}</p>
      <p className="mt-1 text-[13px] leading-snug text-muted">{body}</p>
    </div>
  );
}

function Legend({ className, children }: { className: string; children: string }) {
  return (
    <span className="flex items-center gap-1.5">
      <span aria-hidden className={cn('size-2.5 rounded-[1px]', className)} />
      {children}
    </span>
  );
}
