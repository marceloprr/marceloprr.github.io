import { ProjectDetail } from '../components/projects/ProjectDetail';
import { AppLink } from '../components/ui/AppLink';
import { getProjectBySlug } from '../data/projects/index';
import { profile } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectDetailPage({ slug }: { slug: string }) {
  const project = getProjectBySlug(slug);

  usePageMeta({
    title: project?.seo.title ?? `Project not found | ${profile.name}`,
    description: project?.seo.description ?? 'The requested project page could not be found.',
    path: project ? `/projects/${project.slug}` : `/projects/${slug}`,
  });

  if (!project) {
    return (
      <div className="container-page pt-28 pb-16 sm:pt-32">
        <h1 className="text-3xl font-semibold tracking-tight">Project not found</h1>
        <p className="mt-4 text-muted">That project page does not exist.</p>
        <AppLink href="/projects" className="mt-6 inline-flex text-sm font-medium text-accent hover:underline">
          Back to projects
        </AppLink>
      </div>
    );
  }

  const accentClass = project.accent && project.accent !== 'default' ? `project-accent-${project.accent}` : '';

  return (
    <div className={`container-page pt-28 pb-16 sm:pt-32 sm:pb-24 ${accentClass}`}>
      <ProjectDetail project={project} />
    </div>
  );
}
