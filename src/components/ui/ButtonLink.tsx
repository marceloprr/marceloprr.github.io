import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { isInternalHref } from '../../lib/paths';
import { handleInternalClick } from '../../lib/router';

type Variant = 'primary' | 'secondary' | 'ghost';

const variants: Record<Variant, string> = {
  primary: 'bg-fg text-bg hover:opacity-90 border border-transparent',
  secondary: 'border border-line-strong bg-surface text-fg hover:bg-surface-raised hover:border-subtle',
  ghost: 'border border-transparent text-muted hover:text-fg hover:bg-surface-raised',
};

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  variant?: Variant;
  external?: boolean;
}

export function ButtonLink({
  variant = 'secondary',
  external = false,
  className = '',
  children,
  href,
  onClick,
  ...props
}: ButtonLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (!external && isInternalHref(href)) handleInternalClick(event.nativeEvent, href);
  };

  return (
    <a
      {...props}
      href={href}
      onClick={handleClick}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`inline-flex h-11 items-center justify-center gap-2 rounded-lg px-4 text-sm font-medium whitespace-nowrap grow sm:grow-0 transition-colors duration-200 ${variants[variant]} ${className}`}
    >
      {children}
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
