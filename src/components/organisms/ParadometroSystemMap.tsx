import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { cn, EASE_PRECISE } from '../../lib/utils';

const ROLES = ['Motorista', 'Gerente', 'Administrador'];
const FEATURES = [
  'Registro de chegada e saída pelo celular',
  'Montagem de roteiros',
  'Dashboard com KPIs',
  'Exportação em CSV',
];
const SECURITY = [
  'Senhas em hash (scrypt)',
  'Cookies HttpOnly',
  'Auditoria de alterações',
  'Anonimização de dados (LGPD)',
];
const TESTS = 18;

/* Esquema de rota: trechos em trânsito intercalados com paradas (proporções ilustrativas) */
const ROUTE: Array<{ kind: 'move' | 'stop'; w: number; label?: string }> = [
  { kind: 'move', w: 14 },
  { kind: 'stop', w: 9, label: 'P1' },
  { kind: 'move', w: 18 },
  { kind: 'stop', w: 14, label: 'P2' },
  { kind: 'move', w: 12 },
  { kind: 'stop', w: 7, label: 'P3' },
  { kind: 'move', w: 26 },
];

/** Mapa do sistema Paradômetro: conceito de tempo parado, perfis, módulos, segurança e testes. */
export function ParadometroSystemMap({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.35'] });
  const draw = useTransform(scrollYProgress, [0, 1], [reduce ? 1 : 0, 1]);

  return (
    <div ref={ref} className={cn('overflow-hidden rounded-[8px] border border-line-strong bg-raised', className)}>
      <div className="flex items-center justify-between border-b border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-[11.5px] text-muted">paradometro / mapa do sistema</span>
        <span className="font-mono text-[11px] text-subtle">Node.js · Express · SQLite · Chart.js</span>
      </div>

      {/* Conceito: tempo parado na rota */}
      <div className="border-b border-line px-4 py-6 sm:px-5">
        <div className="flex items-baseline justify-between gap-4">
          <p className="text-eyebrow text-subtle">O problema · tempo parado em rota</p>
          <p className="font-mono text-[10.5px] text-subtle">esquema ilustrativo</p>
        </div>
        <div className="relative mt-6">
          <motion.div className="flex h-9 origin-left items-center" style={{ scaleX: draw }}>
            {ROUTE.map((seg, i) =>
              seg.kind === 'move' ? (
                <span key={i} className="h-px bg-line-strong" style={{ width: `${seg.w}%` }} />
              ) : (
                <span
                  key={i}
                  className="relative flex h-full items-center justify-center border-x border-ink bg-accent/15"
                  style={{ width: `${seg.w}%` }}
                >
                  <span className="font-mono text-[10.5px] text-ink">{seg.label}</span>
                </span>
              ),
            )}
          </motion.div>
        </div>
        <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1.5 font-mono text-[10.5px] text-subtle">
          <span className="flex items-center gap-1.5">
            <span className="h-px w-4 bg-line-strong" /> em trânsito
          </span>
          <span className="flex items-center gap-1.5">
            <span className="h-2.5 w-3 border-x border-ink bg-accent/15" /> parada: chegada │ saída
          </span>
          <span>tempo parado = saída − chegada</span>
        </div>
      </div>

      {/* Colunas do sistema */}
      <div className="grid grid-cols-1 divide-y divide-line md:grid-cols-[0.8fr_1.2fr_1.2fr] md:divide-x md:divide-y-0">
        <MapColumn title="Perfis de acesso" items={ROLES} mono />
        <MapColumn title="Funcionalidades" items={FEATURES} />
        <MapColumn title="Segurança & conformidade" items={SECURITY} accent />
      </div>

      {/* Testes */}
      <div className="flex flex-col gap-3 border-t border-line px-4 py-4 sm:flex-row sm:items-center sm:justify-between sm:px-5">
        <div className="flex items-center gap-3">
          <span className="font-mono text-[1.5rem] leading-none tabular text-ink">{TESTS}</span>
          <span className="text-[13px] text-muted">testes automatizados</span>
        </div>
        <ul className="flex flex-wrap gap-1" aria-label={`${TESTS} testes automatizados`}>
          {Array.from({ length: TESTS }, (_, i) => (
            <motion.li
              key={i}
              aria-hidden
              className="size-3 rounded-[2px] bg-signal"
              initial={reduce ? false : { opacity: 0.15, scale: 0.6 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: '-5% 0px' }}
              transition={{ duration: 0.2, delay: i * 0.035, ease: EASE_PRECISE }}
            />
          ))}
        </ul>
      </div>
    </div>
  );
}

function MapColumn({
  title,
  items,
  mono,
  accent,
}: {
  title: string;
  items: string[];
  mono?: boolean;
  accent?: boolean;
}) {
  return (
    <div className="px-4 py-5 sm:px-5">
      <p className="text-eyebrow text-subtle">{title}</p>
      <ul className="mt-3 space-y-2">
        {items.map((it) => (
          <li key={it} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-ink">
            <span
              aria-hidden
              className={cn('mt-[7px] size-1.5 shrink-0 rounded-[1px]', accent ? 'bg-accent' : 'bg-ink/40')}
            />
            <span className={cn(mono && 'font-mono text-[12.5px]')}>{it}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
