import { ArrowUp } from 'lucide-react';
import { profile } from '../../data/profile';
import { AppLink } from '../ui/AppLink';

const year = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="container-page flex flex-col gap-4 py-8 text-sm text-subtle sm:flex-row sm:items-center sm:justify-between">
        <p>
          © {year} {profile.name}. {profile.title}.
        </p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <a href={profile.contact.github} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            GitHub<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <a href={profile.contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
          <AppLink href="/" className="inline-flex items-center gap-1.5 hover:text-fg">
            Back to top <ArrowUp className="size-3.5" aria-hidden="true" />
          </AppLink>
        </div>
      </div>
    </footer>
  );
}
