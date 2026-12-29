import type { AnchorHTMLAttributes, MouseEvent } from 'react';
import { handleInternalClick } from '../../lib/router';
import { isInternalHref } from '../../lib/paths';

interface AppLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
}

export function AppLink({ href, onClick, ...props }: AppLinkProps) {
  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(event);
    if (event.defaultPrevented) return;
    if (isInternalHref(href)) handleInternalClick(event.nativeEvent, href);
  };

  return <a href={href} onClick={handleClick} {...props} />;
}
