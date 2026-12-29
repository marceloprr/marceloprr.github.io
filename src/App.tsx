import { useEffect } from 'react';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { useLocation } from './hooks/useLocation';
import { HomePage } from './pages/HomePage';
import { NotFoundPage } from './pages/NotFoundPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { ProjectsPage } from './pages/ProjectsPage';

function resolvePage(pathname: string) {
  if (pathname === '/') return <HomePage />;
  if (pathname === '/projects') return <ProjectsPage />;
  const match = /^\/projects\/([^/]+)$/.exec(pathname);
  if (match) return <ProjectDetailPage slug={decodeURIComponent(match[1])} />;
  return <NotFoundPage />;
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = decodeURIComponent(location.hash.slice(1));
      const frame = requestAnimationFrame(() => {
        document.getElementById(id)?.scrollIntoView();
      });
      return () => cancelAnimationFrame(frame);
    }
    window.scrollTo(0, 0);
    return undefined;
  }, [location.pathname, location.hash]);

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-bg"
      >
        Skip to content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        {resolvePage(location.pathname)}
      </main>
      <Footer />
    </>
  );
}
