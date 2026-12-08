# Filipe Nery Rabelo — Portfólio & Currículo Interativo

Aplicação web estática desenvolvida para apresentar meu currículo interativo e portfólio técnico com foco em vagas de estágio nas frentes de **AI Engineering**, **Análise de Dados** e **Desenvolvimento Backend**.

## Visão Geral

- **Seletor de trilha sincronizado (`?trilha=ai | dados | backend`):** adapta subtítulo, destaque do resumo, ordem dos estudos de caso e filtro de competências sem ocultar nenhum conteúdo, além de gerar links compartilháveis por vaga.
- **Scrollytelling e inversão de superfície:** progressão visual em 4 atos (`#0B0D10` → `#11141A` → `#F5F6F8` → `#0B0D10`) respeitando `prefers-reduced-motion`.
- **Experiência e formação em split-screen sticky:** painel esquerdo fixo com linha do tempo e indicadores dinâmicos que acompanham a leitura entre a Iniciação Científica na Sólides e o Bacharelado em Ciência da Computação na PUC Minas.
- **Estudos de caso com diagramas interativos:**
  - **Anna Bot** — arquitetura em camadas (`Bot Telegram → Agente de IA → Serviços → Repositórios → PostgreSQL`) com alternância interativa de provedor (`Gemini` / `Ollama · Qwen3`).
  - **Paradômetro** — mapa do sistema, perfis de acesso, segurança (`scrypt`, `HttpOnly`, auditoria, LGPD) e 18 testes automatizados.
  - **Otimizador de Escalas de Trabalho** — modelagem por restrições em Python considerando disponibilidade individual e regras trabalhistas (CLT).
- **Download direto de currículos em PDF:** versões específicas para cada frente (IA, Dados e Backend) em `public/cv/`.

## Stack

| Camada | Tecnologia |
| --- | --- |
| Interface | React 19, TypeScript |
| Estilização | Tailwind CSS v4 |
| Animações | Framer Motion (`useScroll`, `useTransform`, `LayoutGroup`) |
| Tipografia | Space Grotesk, Inter, JetBrains Mono (`@fontsource-variable`) |
| Build | Vite |

## Arquitetura (Atomic Design)

```text
├── public/
│   ├── cv/                  # PDFs públicos por trilha (IA, Dados, Backend)
│   ├── favicon.svg          # Monograma FR
│   └── og-image.png         # Card Open Graph para compartilhamento
├── scripts/
│   └── copy-cv.mjs          # Sincroniza PDFs locais para public/cv/ no predev/prebuild
└── src/
    ├── data/
    │   └── resumeData.ts    # Fonte única e tipada de dados do currículo
    ├── hooks/
    │   ├── useActiveRoleTrack.ts
    │   └── useScrollSection.ts
    ├── components/
    │   ├── atoms/           # Badge, Button, Divider, Heading, Icon, IconLink, StatusDot, TechTag
    │   ├── molecules/       # ArchitectureNode, ContactCopyChip, CvDownloadMenu, ProjectMetricItem, RoleTrackSelector, SectionHeader
    │   ├── organisms/       # Navbar, HeroScrollytelling, StickyExperienceTimeline, ProjectShowcaseStream, SkillMatrixFilter, FooterContact
    │   └── templates/       # MainPortfolioTemplate
    ├── pages/
    │   └── HomePage.tsx
    └── styles/
        └── globals.css      # Tokens de design e utilitários de grid
```

## Executando Localmente

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento
npm run dev

# Verificação de tipos e build de produção
npm run build

# Pré-visualizar o build de produção
npm run preview
```

## Contato

- **LinkedIn:** [linkedin.com/in/filipe-nery-rabelo-a30249375](https://www.linkedin.com/in/filipe-nery-rabelo-a30249375)
- **GitHub:** [github.com/Filnr](https://github.com/Filnr)
- **E-mail:** `fineryrabelo@gmail.com`
