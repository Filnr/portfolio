/**
 * Fonte única e tipada de todos os dados do currículo.
 * Conteúdo extraído exclusivamente dos três PDFs em /cv (AI, dados, backend).
 * Nenhuma informação aqui deve ser inventada.
 */

/* -------------------------------------------------------------------------- */
/*  Tipos                                                                      */
/* -------------------------------------------------------------------------- */

export type RoleTrack = 'ai' | 'data' | 'backend';

export const ROLE_TRACKS = ['ai', 'data', 'backend'] as const satisfies readonly RoleTrack[];

export type ProjectId = 'anna-bot' | 'paradometro' | 'shift-optimizer';

export interface CvFile {
  track: RoleTrack;
  label: string;
  href: string;
  fileName: string;
  sizeKb: number;
}

export interface TrackProfile {
  id: RoleTrack;
  /** Valor usado no parâmetro de URL `?trilha=` */
  slug: string;
  /** Rótulo completo da vaga, ex.: "Estágio em AI Engineering" */
  label: string;
  shortLabel: string;
  /** Título exatamente como aparece no PDF da trilha */
  cvTitle: string;
  coreStack: readonly string[];
  /** Subtítulo do hero — reformulação direta de fatos do currículo */
  headline: string;
  /** Evidência principal (projeto/experiência) para a trilha */
  evidence: { projectId: ProjectId; label: string };
  /** Competências em foco (subconjunto da matriz de habilidades) */
  focusSkills: readonly string[];
}

export interface ContactLink {
  id: 'github' | 'linkedin' | 'email' | 'phone';
  label: string;
  display: string;
  href: string;
}

export interface SummarySegment {
  text: string;
  /** Trilhas para as quais este trecho é destacado */
  focus: readonly RoleTrack[];
}

export interface Indicator {
  label: string;
  value: string;
}

export interface TimelineEntry {
  id: string;
  kind: 'Experiência' | 'Formação';
  role: string;
  org: string;
  period: string;
  start: number;
  end: number;
  /** Fim é uma previsão */
  endIsForecast?: boolean;
  location?: string;
  area?: string;
  status?: string;
  bullets: readonly string[];
  indicators: readonly Indicator[];
  tags: readonly string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
}

export interface Project {
  id: ProjectId;
  name: string;
  tagline: string;
  context: string;
  repo?: { label: string; href: string };
  stack: readonly string[];
  deliverables: readonly string[];
  metrics: readonly ProjectMetric[];
  /** Peso de relevância por trilha (maior = aparece antes) */
  relevance: Record<RoleTrack, number>;
  /** Leitura do projeto sob a ótica de cada trilha */
  trackNotes: Record<RoleTrack, string>;
}

export interface Skill {
  name: string;
  detail?: string;
  tracks: readonly RoleTrack[];
}

export interface SkillCategory {
  id: 'languages' | 'backend' | 'data-ai' | 'tools' | 'idioms';
  label: string;
  items: readonly Skill[];
}

/* -------------------------------------------------------------------------- */
/*  Dados                                                                      */
/* -------------------------------------------------------------------------- */

const ALL: readonly RoleTrack[] = ['ai', 'data', 'backend'];
const base = import.meta.env.BASE_URL;

export const profile = {
  name: 'Filipe Nery Rabelo',
  firstName: 'Filipe',
  initials: 'FR',
  location: 'Belo Horizonte, MG',
  course: 'Ciência da Computação',
  institution: 'PUC Minas',
  semester: '5º período',
  phone: '(38) 99972-4540',
  phoneE164: '+5538999724540',
  email: 'fineryrabelo@gmail.com',
  github: 'https://github.com/Filnr',
  linkedin: 'https://www.linkedin.com/in/filipe-nery-rabelo-a30249375',
} as const;

export const contactLinks: readonly ContactLink[] = [
  { id: 'email', label: 'E-mail', display: profile.email, href: `mailto:${profile.email}` },
  {
    id: 'phone',
    label: 'Telefone / WhatsApp',
    display: profile.phone,
    href: `https://wa.me/${profile.phoneE164.replace('+', '')}`,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    display: 'in/filipe-nery-rabelo-a30249375',
    href: profile.linkedin,
  },
  { id: 'github', label: 'GitHub', display: 'github.com/Filnr', href: profile.github },
];

export const cvFiles: Record<RoleTrack, CvFile> = {
  ai: {
    track: 'ai',
    label: 'Currículo — AI Engineering',
    href: `${base}cv/Filipe_Nery_Rabelo_CV_AI_Engineering.pdf`,
    fileName: 'Filipe_Nery_Rabelo_CV_AI_Engineering.pdf',
    sizeKb: 100,
  },
  data: {
    track: 'data',
    label: 'Currículo — Análise de Dados',
    href: `${base}cv/Filipe_Nery_Rabelo_CV_Analise_de_Dados.pdf`,
    fileName: 'Filipe_Nery_Rabelo_CV_Analise_de_Dados.pdf',
    sizeKb: 100,
  },
  backend: {
    track: 'backend',
    label: 'Currículo — Desenvolvimento Backend',
    href: `${base}cv/Filipe_Nery_Rabelo_CV_Backend.pdf`,
    fileName: 'Filipe_Nery_Rabelo_CV_Backend.pdf',
    sizeKb: 95,
  },
};

export const tracks: Record<RoleTrack, TrackProfile> = {
  ai: {
    id: 'ai',
    slug: 'ai',
    label: 'Estágio em AI Engineering',
    shortLabel: 'AI Engineering',
    cvTitle: 'Estagiário de AI Engineer',
    coreStack: ['Python', 'Java', 'SQL'],
    headline:
      'Sistemas inteligentes integrados com LLMs: agente com function calling, arquitetura em camadas e camada de IA isolada por configuração.',
    evidence: { projectId: 'anna-bot', label: 'Anna Bot — LLM com function calling' },
    focusSkills: ['LLMs com function calling', 'Ollama', 'Python', 'pandas', 'FastAPI', 'Docker'],
  },
  data: {
    id: 'data',
    slug: 'dados',
    label: 'Estágio em Análise de Dados',
    shortLabel: 'Análise de Dados',
    cvTitle: 'Estagiário de Análise de Dados',
    coreStack: ['Python', 'Java', 'SQL'],
    headline:
      'Análise de dados e IA aplicadas à gestão de pessoas: modelagem por restrições em Python, validação contra cenários reais e dashboards com KPIs.',
    evidence: { projectId: 'shift-optimizer', label: 'Otimizador de escalas — pesquisa Sólides' },
    focusSkills: ['Python', 'SQL', 'pandas', 'PostgreSQL', 'SQLite', 'Supabase'],
  },
  backend: {
    id: 'backend',
    slug: 'backend',
    label: 'Estágio em Desenvolvimento Backend',
    shortLabel: 'Backend',
    cvTitle: 'Estagiário de Desenvolvimento Backend',
    coreStack: ['Python', 'Java', 'SQL'],
    headline:
      'Aplicações web robustas com banco de dados: arquitetura em camadas, autenticação segura, auditoria, LGPD e testes automatizados.',
    evidence: { projectId: 'paradometro', label: 'Paradômetro — 18 testes automatizados' },
    focusSkills: ['Java', 'Spring Boot', 'FastAPI', 'Node.js (Express)', 'SQLAlchemy', 'APIs REST'],
  },
};

/** Resumo profissional base, segmentado para destaque por trilha (texto integral do CV). */
export const summarySegments: readonly SummarySegment[] = [
  {
    text: 'Estudante de Ciência da Computação na PUC Minas (5º período) com experiência prática no desenvolvimento de soluções completas de ponta a ponta. ',
    focus: [],
  },
  {
    text: 'Desenvolvi ferramentas de otimização algorítmica em pesquisa científica,',
    focus: ['data'],
  },
  { text: ' ', focus: [] },
  {
    text: 'aplicações web robustas com banco de dados e testes automatizados,',
    focus: ['backend'],
  },
  { text: ' e ', focus: [] },
  { text: 'sistemas inteligentes integrados com LLMs.', focus: ['ai'] },
  {
    text: ' Busco oportunidade de estágio para aplicar minha capacidade de entrega ágil e visão de produto na construção e integração de ecossistemas baseados em inteligência artificial.',
    focus: [],
  },
];

export const timeline: readonly TimelineEntry[] = [
  {
    id: 'solides',
    kind: 'Experiência',
    role: 'Bolsista de Iniciação Científica',
    org: 'Sólides',
    period: '2025 – 2026',
    start: 2025,
    end: 2026,
    location: 'Belo Horizonte, MG',
    area: 'Pesquisa em análise de dados e IA aplicadas à gestão de pessoas',
    bullets: [
      'Desenvolvi em Python um otimizador de escalas de trabalho que gera os turnos automaticamente a partir da disponibilidade de cada pessoa e das regras trabalhistas brasileiras.',
      'Fiz a modelagem do problema como um conjunto de restrições e validei os resultados contra os cenários de escala levantados na pesquisa.',
      'Investiguei soluções de dados e IA com potencial para virar funcionalidades do produto.',
    ],
    indicators: [
      { label: 'Área', value: 'Dados & IA em gestão de pessoas' },
      { label: 'Linguagem', value: 'Python' },
      { label: 'Método', value: 'Modelagem por restrições' },
      { label: 'Validação', value: 'Cenários reais da pesquisa' },
    ],
    tags: ['Python', 'Otimização algorítmica', 'Modelagem por restrições', 'Regras trabalhistas (CLT)'],
  },
  {
    id: 'puc-minas',
    kind: 'Formação',
    role: 'Bacharelado em Ciência da Computação',
    org: 'PUC Minas',
    period: '2024 – 2028 (previsão)',
    start: 2024,
    end: 2028,
    endIsForecast: true,
    status: '5º período',
    bullets: [
      'Graduação em andamento, atualmente no 5º período.',
      'Projeto acadêmico em destaque: Paradômetro, desenvolvido na disciplina de Engenharia de Software II.',
    ],
    indicators: [
      { label: 'Curso', value: 'Ciência da Computação' },
      { label: 'Situação', value: '5º período' },
      { label: 'Início', value: '2024' },
      { label: 'Conclusão', value: '2028 (previsão)' },
    ],
    tags: ['Bacharelado', 'Engenharia de Software II'],
  },
];

export const projects: readonly Project[] = [
  {
    id: 'anna-bot',
    name: 'Anna Bot',
    tagline: 'Assistente financeiro com IA no Telegram',
    context: 'Projeto pessoal',
    repo: { label: 'github.com/Filnr/anna-bot', href: 'https://github.com/Filnr/anna-bot' },
    stack: [
      'Python',
      'python-telegram-bot',
      'SQLAlchemy',
      'PostgreSQL (Supabase)',
      'Ollama (Qwen3)',
      'Docker',
      'Poetry',
    ],
    deliverables: [
      'Bot que entende mensagens em linguagem natural (ex.: “gastei 50 reais no mercado”) e registra despesas, receitas e metas usando LLM com function calling.',
      'Arquitetura em camadas (bot → agente de IA → serviços → repositórios → PostgreSQL), com parcelamento, recorrência e controle de acesso.',
      'Migrei o provedor de IA do Gemini para um modelo próprio no Ollama e isolei a camada de IA, de modo que trocar de modelo exige só mudar a configuração.',
    ],
    metrics: [
      { value: '5', label: 'camadas na arquitetura' },
      { value: '2', label: 'provedores de IA utilizados (Gemini → Ollama)' },
      { value: '3', label: 'tipos de registro: despesas, receitas e metas' },
    ],
    relevance: { ai: 3, data: 1, backend: 2 },
    trackNotes: {
      ai: 'LLM com function calling interpretando linguagem natural, e troca de provedor (Gemini → Ollama/Qwen3) sem impacto nas demais camadas.',
      data: 'Texto livre convertido em registros estruturados de despesas, receitas e metas, persistidos em PostgreSQL (Supabase) via SQLAlchemy.',
      backend:
        'Arquitetura em camadas com serviços e repositórios, regras de parcelamento e recorrência, controle de acesso e empacotamento com Docker.',
    },
  },
  {
    id: 'paradometro',
    name: 'Paradômetro',
    tagline: 'Tempo parado em rotas de entrega',
    context: 'Engenharia de Software II · PUC Minas',
    repo: { label: 'github.com/Filnr/Paradometro', href: 'https://github.com/Filnr/Paradometro' },
    stack: ['Node.js', 'Express', 'SQLite', 'Chart.js', 'JavaScript'],
    deliverables: [
      'Aplicação web com perfis de motorista, gerente e administrador: registro de chegada e saída pelo celular, montagem de roteiros e dashboard com KPIs e exportação em CSV.',
      'Autenticação com senhas em hash (scrypt) e cookies HttpOnly, auditoria de alterações e anonimização de dados (LGPD), com 18 testes automatizados.',
    ],
    metrics: [
      { value: '18', label: 'testes automatizados' },
      { value: '3', label: 'perfis de acesso' },
      { value: 'scrypt', label: 'hash de senhas + cookies HttpOnly' },
    ],
    relevance: { ai: 1, data: 2, backend: 3 },
    trackNotes: {
      ai: 'Produto completo de ponta a ponta — da coleta de dados em campo ao dashboard — com dados auditados e anonimizados conforme a LGPD.',
      data: 'Dashboard com KPIs (Chart.js) e exportação em CSV construídos a partir dos registros de chegada e saída coletados pelo celular.',
      backend:
        'Node.js + Express + SQLite com autenticação scrypt, cookies HttpOnly, auditoria de alterações, anonimização LGPD e 18 testes automatizados.',
    },
  },
  {
    id: 'shift-optimizer',
    name: 'Otimizador de Escalas de Trabalho',
    tagline: 'Geração algorítmica de turnos',
    context: 'Iniciação Científica · Sólides',
    stack: ['Python', 'Modelagem por restrições', 'Otimização algorítmica'],
    deliverables: [
      'Otimizador em Python que gera os turnos automaticamente a partir da disponibilidade de cada pessoa e das regras trabalhistas brasileiras (CLT).',
      'Problema modelado como um conjunto de restrições, com resultados validados contra os cenários de escala levantados na pesquisa.',
      'Parte de uma investigação de soluções de dados e IA com potencial para virar funcionalidades do produto.',
    ],
    metrics: [
      { value: 'Python', label: 'implementação do otimizador' },
      { value: 'CLT', label: 'regras trabalhistas como restrições' },
      { value: '2025–26', label: 'pesquisa aplicada na Sólides' },
    ],
    relevance: { ai: 2, data: 3, backend: 1 },
    trackNotes: {
      ai: 'Otimização algorítmica aplicada em pesquisa, dentro de uma investigação de soluções de dados e IA com potencial de produto.',
      data: 'Modelagem matemática por restrições e validação sistemática dos resultados contra os cenários de escala levantados na pesquisa.',
      backend:
        'Motor de regras em Python que codifica disponibilidade individual e legislação trabalhista para gerar escalas automaticamente.',
    },
  },
];

export const skillCategories: readonly SkillCategory[] = [
  {
    id: 'languages',
    label: 'Linguagens',
    items: [
      { name: 'Python', tracks: ALL },
      { name: 'Java', tracks: ALL },
      { name: 'SQL', tracks: ALL },
      { name: 'JavaScript', tracks: ['backend'] },
      { name: 'C', tracks: [] },
      { name: 'C++', tracks: [] },
    ],
  },
  {
    id: 'backend',
    label: 'Backend',
    items: [
      { name: 'FastAPI', tracks: ['backend', 'ai'] },
      { name: 'Spring Boot', tracks: ['backend'] },
      { name: 'Node.js (Express)', tracks: ['backend'] },
      { name: 'SQLAlchemy', tracks: ['backend', 'data'] },
      { name: 'Pydantic', tracks: ['backend', 'ai'] },
      { name: 'APIs REST', tracks: ['backend', 'ai'] },
    ],
  },
  {
    id: 'data-ai',
    label: 'Dados & IA',
    items: [
      { name: 'PostgreSQL', tracks: ['data', 'backend'] },
      { name: 'Supabase', tracks: ['data', 'backend'] },
      { name: 'SQLite', tracks: ['data', 'backend'] },
      { name: 'pandas', tracks: ['data', 'ai'] },
      { name: 'LLMs com function calling', tracks: ['ai'] },
      { name: 'Ollama', tracks: ['ai'] },
    ],
  },
  {
    id: 'tools',
    label: 'Ferramentas',
    items: [
      { name: 'Git', tracks: ALL },
      { name: 'GitHub', tracks: ALL },
      { name: 'Docker', tracks: ['backend', 'ai'] },
      { name: 'Linux', tracks: ALL },
      { name: 'Poetry', tracks: ['ai', 'backend'] },
    ],
  },
  {
    id: 'idioms',
    label: 'Idiomas',
    items: [
      { name: 'Português', detail: 'nativo', tracks: ALL },
      { name: 'Inglês', detail: 'avançado', tracks: ALL },
    ],
  },
];

/* -------------------------------------------------------------------------- */
/*  Seletores derivados                                                        */
/* -------------------------------------------------------------------------- */

export function projectsForTrack(track: RoleTrack): Project[] {
  return [...projects].sort((a, b) => b.relevance[track] - a.relevance[track]);
}

export function skillsForTrack(track: RoleTrack): string[] {
  return skillCategories
    .filter((c) => c.id !== 'idioms')
    .flatMap((c) => c.items)
    .filter((s) => s.tracks.includes(track))
    .map((s) => s.name);
}

export function trackFromSlug(slug: string | null | undefined): RoleTrack | null {
  if (!slug) return null;
  const found = ROLE_TRACKS.find((t) => tracks[t].slug === slug.toLowerCase());
  return found ?? null;
}

export const sections = [
  { id: 'inicio', label: 'Início', index: '01' },
  { id: 'experiencia', label: 'Experiência', index: '02' },
  { id: 'projetos', label: 'Projetos', index: '03' },
  { id: 'competencias', label: 'Competências', index: '04' },
  { id: 'contato', label: 'Contato', index: '05' },
] as const;

export type SectionId = (typeof sections)[number]['id'];
