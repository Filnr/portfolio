import { contactLinks, profile, tracks } from '../../data/resumeData';
import { useActiveRoleTrack } from '../../hooks/useActiveRoleTrack';
import { Divider, Heading, Icon, StatusDot, type IconName } from '../atoms';
import { ContactCopyChip, CvDownloadMenu } from '../molecules';

const ICON_BY_ID: Record<(typeof contactLinks)[number]['id'], IconName> = {
  email: 'mail',
  phone: 'phone',
  linkedin: 'linkedin',
  github: 'github',
};

/** Ato 4 (parte 2) — Contato direto minimalista, cópia rápida de e-mail e download de CV. */
export function FooterContact() {
  const { track } = useActiveRoleTrack();

  return (
    <footer id="contato" aria-labelledby="contact-title" className="relative pb-14 pt-20 md:pb-16 md:pt-28">
      <div className="shell">
        <div className="grid-editorial gap-y-12 border-t border-line-strong pt-10">
          {/* Coluna esquerda: chamada direta */}
          <div className="col-span-4 md:col-span-12 lg:col-span-6">
            <div className="flex items-center gap-3">
              <span className="font-mono text-[12px] tabular text-accent">§ 05</span>
              <span className="text-eyebrow text-subtle">Contato</span>
              <span aria-hidden className="h-3 w-px bg-line-strong" />
              <span className="flex items-center gap-2 font-mono text-[11px] text-ink">
                <StatusDot pulse />
                Disponível para estágio
              </span>
            </div>

            <Heading level="h2" id="contact-title" className="mt-6">
              Vamos conversar sobre a vaga.
            </Heading>

            <p className="mt-5 max-w-[46ch] text-[15px] leading-relaxed text-muted">
              Aberto a oportunidades de estágio em{' '}
              <span className="text-ink">AI Engineering</span>,{' '}
              <span className="text-ink">Análise de Dados</span> ou{' '}
              <span className="text-ink">Desenvolvimento Backend</span> · {profile.location}.
            </p>

            <div className="mt-8 max-w-[30rem]">
              <p className="text-eyebrow mb-2.5 text-subtle">E-mail direto</p>
              <ContactCopyChip value={profile.email} />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-4">
              <CvDownloadMenu activeTrack={track} label={`Baixar CV · ${tracks[track].shortLabel}`} />
              <span className="font-mono text-[11px] text-subtle">
                PDFs individuais para IA, Dados e Backend
              </span>
            </div>
          </div>

          {/* Coluna direita: canais estruturados */}
          <div className="col-span-4 md:col-span-12 lg:col-span-5 lg:col-start-8">
            <Divider label="Canais" />
            <ul className="mt-2 divide-y divide-line">
              {contactLinks.map((link) => {
                const isExternal = link.href.startsWith('http');
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className="group flex items-center justify-between gap-4 py-4 transition-precise hover:pl-1"
                    >
                      <span className="flex min-w-0 items-center gap-3">
                        <span className="flex size-8 shrink-0 items-center justify-center rounded-[4px] border border-line-strong text-subtle transition-precise group-hover:border-ink/40 group-hover:text-ink">
                          <Icon name={ICON_BY_ID[link.id]} size={15} />
                        </span>
                        <span className="min-w-0">
                          <span className="block text-eyebrow text-subtle">{link.label}</span>
                          <span className="mt-0.5 block truncate font-mono text-[13px] text-ink">
                            {link.display}
                          </span>
                        </span>
                      </span>
                      <Icon
                        name="arrow-up-right"
                        size={15}
                        className="shrink-0 text-subtle transition-precise group-hover:-translate-y-px group-hover:translate-x-px group-hover:text-accent"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* Rodapé técnico */}
        <div className="mt-16 flex flex-col gap-3 border-t border-line pt-6 font-mono text-[11px] text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>
            {profile.name} · {profile.course} ({profile.institution}) · {profile.location}
          </p>
          <a
            href="#inicio"
            className="inline-flex items-center gap-1.5 text-muted transition-precise hover:text-ink"
          >
            Voltar ao topo ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
