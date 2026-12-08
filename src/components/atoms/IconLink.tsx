import type { ReactNode } from 'react';
import { cn } from '../../lib/utils';
import { Icon, type IconName } from './Icon';

interface IconLinkProps {
  href: string;
  icon: IconName;
  label: string;
  /** Exibe o rótulo ao lado do ícone; caso contrário, fica apenas acessível */
  showLabel?: boolean;
  external?: boolean;
  className?: string;
  children?: ReactNode;
}

/** Link com ícone (GitHub, LinkedIn, e-mail…) com alvo de toque ≥ 40px. */
export function IconLink({ href, icon, label, showLabel, external, className, children }: IconLinkProps) {
  const isExternal = external ?? /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      aria-label={showLabel ? undefined : label}
      title={showLabel ? undefined : label}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={cn(
        'group inline-flex h-10 items-center gap-2 rounded-[4px] text-muted transition-precise hover:text-ink',
        showLabel ? 'px-2 text-sm' : 'w-10 justify-center border border-line hover:border-line-strong',
        className,
      )}
    >
      <Icon name={icon} size={16} />
      {showLabel && <span>{label}</span>}
      {children}
    </a>
  );
}
