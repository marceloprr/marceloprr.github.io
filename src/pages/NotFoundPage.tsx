import { AppLink } from '../components/ui/AppLink';
import { profile } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: `Page not found | ${profile.name}`,
    description: 'The requested page could not be found.',
    path: window.location.pathname,
  });

  return (
    <div className="container-page pt-28 pb-16 sm:pt-32">
      <h1 className="text-3xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-4 text-muted">The page you requested is not part of this portfolio.</p>
      <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium">
        <AppLink href="/" className="text-accent hover:underline">
          Home
        </AppLink>
        <AppLink href="/projects" className="text-accent hover:underline">
          Projects
        </AppLink>
      </div>
    </div>
  );
}
