import { useEffect, useRef, useState } from 'react';
import { useScroll, type MotionValue } from 'framer-motion';

interface Options {
  /**
   * Faixa do viewport usada como "linha de leitura". Por padrão, uma faixa fina
   * no centro da tela: a seção que cruza o centro é a ativa.
   */
  rootMargin?: string;
  /** Ativa a última seção quando a página chega ao fim. */
  lockLastAtBottom?: boolean;
}

interface ScrollSectionState<T extends string> {
  activeId: T;
  activeIndex: number;
  /** Progresso global de rolagem da página (0 → 1) */
  progress: MotionValue<number>;
}

/**
 * Detecta qual seção (por id do elemento) está ativa no viewport e expõe o
 * progresso de rolagem da página.
 */
export function useScrollSection<T extends string>(
  ids: readonly T[],
  { rootMargin = '-45% 0px -54% 0px', lockLastAtBottom = true }: Options = {},
): ScrollSectionState<T> {
  const [activeId, setActiveId] = useState<T>(ids[0]);
  const { scrollYProgress } = useScroll();
  const key = ids.join('|');
  const idsRef = useRef(ids);
  idsRef.current = ids;

  useEffect(() => {
    const elements = idsRef.current
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        // Escolhe a entrada intersectando mais próxima do topo do documento
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) setActiveId(visible[0].target.id as T);
      },
      { rootMargin, threshold: 0 },
    );
    elements.forEach((el) => observer.observe(el));

    const onScroll = () => {
      if (!lockLastAtBottom) return;
      const atBottom =
        window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      if (atBottom) {
        const last = idsRef.current[idsRef.current.length - 1];
        setActiveId(last);
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
    };
  }, [key, rootMargin, lockLastAtBottom]);

  return {
    activeId,
    activeIndex: Math.max(0, ids.indexOf(activeId)),
    progress: scrollYProgress,
  };
}
