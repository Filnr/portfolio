import { forwardRef, type AnchorHTMLAttributes, type ButtonHTMLAttributes, type ReactNode } from 'react';
import { cn } from '../../lib/utils';

type Variant = 'primary' | 'secondary' | 'ghost';
type Size = 'sm' | 'md';

interface BaseProps {
  variant?: Variant;
  size?: Size;
  leading?: ReactNode;
  trailing?: ReactNode;
  className?: string;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary: 'bg-ink text-surface hover:bg-ink/88 border border-transparent',
  secondary: 'border border-line-strong text-ink hover:border-ink/40 hover:bg-ink/[0.04]',
  ghost: 'border border-transparent text-muted hover:text-ink hover:bg-ink/[0.05]',
};

const sizes: Record<Size, string> = {
  sm: 'h-8 px-3 text-[13px] gap-2',
  md: 'h-11 px-4 text-sm gap-2.5',
};

function classes(variant: Variant, size: Size, className?: string) {
  return cn(
    'inline-flex select-none items-center justify-center whitespace-nowrap rounded-[4px] font-medium transition-precise active:translate-y-px disabled:pointer-events-none disabled:opacity-50',
    variants[variant],
    sizes[size],
    className,
  );
}

type ButtonProps = BaseProps & ButtonHTMLAttributes<HTMLButtonElement>;

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  { variant = 'primary', size = 'md', leading, trailing, className, children, type = 'button', ...rest },
  ref,
) {
  return (
    <button ref={ref} type={type} className={classes(variant, size, className)} {...rest}>
      {leading}
      <span>{children}</span>
      {trailing}
    </button>
  );
});

type ButtonLinkProps = BaseProps & AnchorHTMLAttributes<HTMLAnchorElement>;

export function ButtonLink({
  variant = 'secondary',
  size = 'md',
  leading,
  trailing,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a className={classes(variant, size, className)} {...rest}>
      {leading}
      <span>{children}</span>
      {trailing}
    </a>
  );
}
