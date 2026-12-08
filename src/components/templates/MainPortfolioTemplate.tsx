import { useEffect, type ReactNode } from 'react';
import { sections, type SectionId } from '../../data/resumeData';
import { useActiveRoleTrack } from '../../hooks/useActiveRoleTrack';
import { useScrollSection } from '../../hooks/useScrollSection';
import { Navbar } from '../organisms';

type SurfaceTheme = 'deep' | 'slate' | 'paper';

const SECTION_IDS: readonly SectionId[] = sections.map((s) => s.id);

const THEME_BY_SECTION: Record<SectionId, SurfaceTheme> = {
  inicio: 'deep',
  experiencia: 'slate',
  projetos: 'paper',
  competencias: 'deep',
  contato: 'deep',
};

const BG_BY_THEME: Record<SurfaceTheme, string> = {
  deep: '#0b0d10',
  slate: '#11141a',
  paper: '#f5f6f8',
};

interface MainPortfolioTemplateProps {
  hero: ReactNode;
  experience: ReactNode;
  projects: ReactNode;
  skills: ReactNode;
  footer: ReactNode;
}

/**
 * Template principal do portfólio: orquestra a progressão visual entre os 4 atos
 * (Escuro Profundo #0B0D10 → Ardósia #11141A → Claro Editorial #F5F6F8 → Escuro #0B0D10),
 * sincronizando a barra de navegação fixa e as linhas-guia verticais do grid.
 */
export function MainPortfolioTemplate({
  hero,
  experience,
  projects,
  skills,
  footer,
}: MainPortfolioTemplateProps) {
  const { track } = useActiveRoleTrack();
  const { activeId, progress } = useScrollSection(SECTION_IDS, {
    rootMargin: '-38% 0px -54% 0px',
    lockLastAtBottom: true,
  });

  const theme = THEME_BY_SECTION[activeId];

  useEffect(() => {
    document.documentElement.style.backgroundColor = BG_BY_THEME[theme];
  }, [theme]);

  return (
    <div data-theme={theme} className="theme-root min-h-screen">
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-[4px] focus:bg-accent focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-accent-ink"
      >
        Pular para o conteúdo principal
      </a>

      <Navbar activeId={activeId} progress={progress} track={track} />

      <div className="guides">
        <main id="conteudo">
          {hero}
          {experience}
          {projects}
          {skills}
        </main>
        {footer}
      </div>
    </div>
  );
}
