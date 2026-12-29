import { isInternalHref, normalizePathname } from './paths';

export const NAVIGATE_EVENT = 'portfolio:navigate';

export interface AppLocation {
  pathname: string;
  hash: string;
}

export function readLocation(): AppLocation {
  return {
    pathname: normalizePathname(window.location.pathname),
    hash: window.location.hash,
  };
}

export function navigate(to: string, options?: { replace?: boolean }): void {
  const url = new URL(to, window.location.origin);
  const next = `${url.pathname}${url.search}${url.hash}`;
  const current = `${window.location.pathname}${window.location.search}${window.location.hash}`;
  if (next === current) {
    window.dispatchEvent(new Event(NAVIGATE_EVENT));
    return;
  }
  if (options?.replace) window.history.replaceState({}, '', next);
  else window.history.pushState({}, '', next);
  window.dispatchEvent(new Event(NAVIGATE_EVENT));
}

export function handleInternalClick(event: MouseEvent, href: string): boolean {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) {
    return false;
  }
  if (!isInternalHref(href)) return false;
  event.preventDefault();
  navigate(href);
  return true;
}
