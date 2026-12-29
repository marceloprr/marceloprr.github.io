import { Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { profile } from '../../data/profile';
import { navigation, navigationIds } from '../../data/sections';
import { useActiveSection } from '../../hooks/useActiveSection';
import { useLocation } from '../../hooks/useLocation';
import { AppLink } from '../ui/AppLink';
import { GitHubIcon, LinkedInIcon } from '../ui/BrandIcons';
import { ThemeToggle } from '../ui/ThemeToggle';

const socials = [
  { label: 'GitHub', href: profile.contact.github, Icon: GitHubIcon },
  { label: 'LinkedIn', href: profile.contact.linkedin, Icon: LinkedInIcon },
];

const iconLink =
  'inline-flex size-10 items-center justify-center rounded-lg text-muted transition-colors hover:bg-surface-raised hover:text-fg';

function navHref(id: string, pathname: string): string {
  if (id === 'projects') return '/projects';
  if (id === 'home') return '/';
  return pathname === '/' ? `#${id}` : `/#${id}`;
}

export function Header() {
  const location = useLocation();
  const onHome = location.pathname === '/';
  const activeSection = useActiveSection(onHome ? navigationIds : []);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const activeId = location.pathname.startsWith('/projects')
    ? 'projects'
    : onHome
      ? activeSection
      : location.pathname === '/'
        ? 'home'
        : '';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia('(min-width: 64rem)');
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onResize = () => desktop.matches && setOpen(false);
    document.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onResize);
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onResize);
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 ${
        scrolled || open ? 'border-line bg-bg/85 backdrop-blur-xl' : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <AppLink href="/" onClick={() => setOpen(false)} className="flex items-center gap-2.5 text-sm font-semibold tracking-tight">
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-lg border border-line-strong bg-surface-raised font-mono text-xs"
          >
            {profile.initials}
          </span>
          <span>{profile.name}</span>
        </AppLink>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {navigation.map((item) => {
              const href = navHref(item.id, location.pathname);
              const current = activeId === item.id;
              return (
                <li key={item.id}>
                  <AppLink
                    href={href}
                    aria-current={current ? 'page' : undefined}
                    className={`rounded-md px-3 py-2 text-sm transition-colors ${
                      current ? 'bg-line font-medium text-fg' : 'text-muted hover:text-fg'
                    }`}
                  >
                    {item.label}
                  </AppLink>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-0.5">
          <div className="hidden items-center gap-0.5 sm:flex">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${label} (opens in a new tab)`}
                title={label}
                className={iconLink}
              >
                <Icon className="size-[17px]" />
              </a>
            ))}
          </div>
          <ThemeToggle />
          <button
            ref={toggleRef}
            type="button"
            onClick={() => setOpen((value) => !value)}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className={`${iconLink} cursor-pointer lg:hidden`}
          >
            {open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </div>

      <nav
        id="mobile-navigation"
        aria-label="Mobile"
        hidden={!open}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-bg lg:hidden"
      >
        <ul className="container-page py-3">
          {navigation.map((item) => {
            const href = navHref(item.id, location.pathname);
            const current = activeId === item.id;
            return (
              <li key={item.id}>
                <AppLink
                  href={href}
                  onClick={() => setOpen(false)}
                  aria-current={current ? 'page' : undefined}
                  className={`block rounded-lg px-3 py-3 text-base ${
                    current ? 'bg-line font-medium text-fg' : 'text-muted hover:text-fg'
                  }`}
                >
                  {item.label}
                </AppLink>
              </li>
            );
          })}
        </ul>
        <div className="container-page flex gap-2 border-t border-line py-4">
          {socials.map(({ label, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-11 flex-1 items-center justify-center gap-2 rounded-lg border border-line-strong text-sm font-medium"
            >
              <Icon />
              {label}
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ))}
        </div>
      </nav>
    </header>
  );
}
