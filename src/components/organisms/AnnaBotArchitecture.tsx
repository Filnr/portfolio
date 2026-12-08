import { useId, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { cn, EASE_PRECISE } from '../../lib/utils';
import { Badge } from '../atoms';
import { ArchitectureNode } from '../molecules';

type Provider = 'ollama' | 'gemini';

interface Layer {
  id: string;
  title: string;
  path: (p: Provider) => string;
  detail: (p: Provider) => string;
}

const LAYERS: readonly Layer[] = [
  {
    id: 'bot',
    title: 'Bot Telegram',
    path: () => 'python-telegram-bot',
    detail: () =>
      'Ponto de entrada: recebe mensagens em linguagem natural no Telegram e devolve a resposta ao usuário.',
  },
  {
    id: 'agent',
    title: 'Agente de IA',
    path: (p) => (p === 'ollama' ? 'LLM · function calling · Ollama (Qwen3)' : 'LLM · function calling · Gemini'),
    detail: (p) =>
      `Interpreta a mensagem e aciona, via function calling, o registro de despesas, receitas e metas. Provedor ${
        p === 'ollama' ? 'atual: modelo próprio no Ollama (Qwen3)' : 'anterior: Gemini'
      } — a camada de IA é isolada, então trocar de modelo exige só mudar a configuração.`,
  },
  {
    id: 'services',
    title: 'Serviços',
    path: () => 'regras de negócio',
    detail: () => 'Regras de negócio da aplicação: parcelamento, recorrência e controle de acesso.',
  },
  {
    id: 'repos',
    title: 'Repositórios',
    path: () => 'SQLAlchemy',
    detail: () => 'Camada de acesso a dados com SQLAlchemy, separada das regras de negócio.',
  },
  {
    id: 'db',
    title: 'PostgreSQL',
    path: () => 'Supabase',
    detail: () => 'Persistência de despesas, receitas e metas em PostgreSQL hospedado no Supabase.',
  },
];

/**
 * Diagrama da arquitetura em camadas do Anna Bot.
 * — O fluxo "acende" camada a camada conforme o scroll.
 * — Cada nó é clicável e revela o detalhe da camada.
 * — O seletor de provedor demonstra o isolamento da camada de IA.
 */
export function AnnaBotArchitecture({ className }: { className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const detailId = useId();
  const [selected, setSelected] = useState('agent');
  const [provider, setProvider] = useState<Provider>('ollama');
  const [touched, setTouched] = useState(false);
  const [litCount, setLitCount] = useState(reduce ? LAYERS.length : 0);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'center 0.45'] });
  const flow = useTransform(scrollYProgress, [0, 1], [0, LAYERS.length]);

  useMotionValueEvent(flow, 'change', (v) => {
    if (!reduce) setLitCount(Math.max(0, Math.min(LAYERS.length, Math.ceil(v))));
  });

  const current = LAYERS.find((l) => l.id === selected) ?? LAYERS[1];
  const effectiveLit = reduce ? LAYERS.length : litCount;

  const changeProvider = (p: Provider) => {
    setProvider(p);
    setTouched(true);
    setSelected('agent');
  };

  return (
    <div
      ref={ref}
      className={cn('rounded-[8px] border border-line-strong bg-raised', className)}
      role="group"
      aria-label="Diagrama interativo da arquitetura do Anna Bot"
    >
      {/* Barra superior */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-line px-4 py-3 sm:px-5">
        <span className="font-mono text-[11.5px] text-muted">anna-bot / arquitetura</span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-subtle">provedor</span>
          <div role="radiogroup" aria-label="Provedor de IA" className="flex rounded-[4px] border border-line-strong p-0.5">
            {(['gemini', 'ollama'] as const).map((p) => (
              <button
                key={p}
                type="button"
                role="radio"
                aria-checked={provider === p}
                onClick={() => changeProvider(p)}
                className={cn(
                  'rounded-[3px] px-2 py-1 font-mono text-[11px] transition-precise',
                  provider === p ? 'bg-ink text-surface' : 'text-muted hover:text-ink',
                )}
              >
                {p === 'gemini' ? 'Gemini' : 'Ollama · Qwen3'}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="dot-grid p-4 sm:p-5">
        {/* Exemplo de entrada */}
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-3">
          <div className="w-fit max-w-full rounded-[10px] rounded-bl-[2px] border border-line-strong bg-surface px-3 py-2 text-[14px] text-ink">
            “gastei 50 reais no mercado”
          </div>
          <span aria-hidden className="hidden font-mono text-subtle sm:block">→</span>
          <div className="w-fit rounded-[4px] border border-dashed border-line-strong bg-surface px-2.5 py-1.5 font-mono text-[11.5px] text-muted">
            despesa · <span className="text-ink">R$ 50</span> · mercado
          </div>
        </div>
        <p className="mt-2 font-mono text-[10.5px] text-subtle">exemplo ilustrativo do fluxo de uma mensagem</p>

        {/* Camadas */}
        <ol className="mt-5">
          {LAYERS.map((layer, i) => (
            <li key={layer.id}>
              {i > 0 && <Connector lit={effectiveLit > i} progress={flow} index={i} reduce={!!reduce} />}
              <ArchitectureNode
                index={i + 1}
                title={layer.title}
                path={layer.path(provider)}
                lit={effectiveLit > i}
                selected={selected === layer.id}
                onSelect={() => setSelected(layer.id)}
                controls={detailId}
                note={
                  touched ? (
                    layer.id === 'agent' ? (
                      <Badge tone="accent">configuração</Badge>
                    ) : (
                      <Badge tone="outline">sem alteração</Badge>
                    )
                  ) : null
                }
              />
            </li>
          ))}
        </ol>
      </div>

      {/* Detalhe da camada */}
      <div id={detailId} aria-live="polite" className="min-h-[7.5rem] border-t border-line px-4 py-4 sm:px-5">
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={`${current.id}-${provider}`}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{ duration: 0.18, ease: EASE_PRECISE }}
          >
            <p className="font-mono text-[11px] text-accent">
              camada {String(LAYERS.indexOf(current) + 1).padStart(2, '0')} · {current.title}
            </p>
            <p className="mt-1.5 text-[14px] leading-relaxed text-muted">{current.detail(provider)}</p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}

function Connector({
  lit,
  progress,
  index,
  reduce,
}: {
  lit: boolean;
  progress: MotionValue<number>;
  index: number;
  reduce: boolean;
}) {
  // Preenchimento contínuo do segmento entre o nó (index-1) e o nó (index)
  const fill = useTransform(progress, [index - 0.9, index], [0, 1], { clamp: true });
  return (
    <div aria-hidden className="relative ml-[calc(1.625rem+0.5px)] h-5 w-px bg-line-strong sm:ml-[calc(1.875rem+0.5px)]">
      <motion.span
        className="absolute inset-0 origin-top bg-accent"
        style={{ scaleY: reduce ? 1 : fill }}
        animate={{ opacity: lit ? 1 : 0.6 }}
      />
    </div>
  );
}
