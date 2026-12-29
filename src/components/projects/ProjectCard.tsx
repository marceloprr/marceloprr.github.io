import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { projectPath } from '../../lib/paths';
import { AppLink } from '../ui/AppLink';
import { GitHubIcon } from '../ui/BrandIcons';
import { TagList } from '../ui/TagList';
import { ProjectCover } from './ProjectCover';
import { ProjectStatusBadge } from './ProjectStatusBadge';

export function ProjectCard({ project, variant }: { project: Project; variant: 'featured' | 'catalog' }) {
  const href = projectPath(project.slug);
  const showSource = project.repositoryVisibility === 'public' && Boolean(project.repositoryUrl);

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden hover:-translate-y-0.5">
      <AppLink href={href} className="relative block aspect-video border-b border-line" tabIndex={-1} aria-hidden="true">
        <ProjectCover project={project} className="size-full" />
      </AppLink>

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex flex-wrap items-center gap-2">
          <p className="font-mono text-xs tracking-widest text-accent uppercase">{project.categories[0]}</p>
          {variant === 'catalog' && project.status && <ProjectStatusBadge status={project.status} />}
        </div>

        <h3 className="mt-3 text-lg font-semibold tracking-tight">
          <AppLink href={href} className="hover:text-accent">
            {project.name}
          </AppLink>
        </h3>
        <p className="mt-2 text-[0.95rem] leading-6 text-pretty text-muted">{project.shortDescription}</p>

        {variant === 'catalog' && (
          <p className="mt-3 text-sm leading-6 text-pretty text-muted">
            <span className="font-medium text-fg">Problem: </span>
            {project.problem[0]}
          </p>
        )}

        <div className="mt-5 mb-6">
          <TagList items={project.technologies} label={`Technologies used in ${project.name}`} />
        </div>

        <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-line pt-4">
          <AppLink
            href={href}
            className="inline-flex h-10 items-center gap-2 rounded-lg bg-fg px-3.5 text-sm font-medium text-bg transition-opacity hover:opacity-90"
          >
            {variant === 'featured' ? 'View Project' : 'View Project Details'}
            <ArrowRight className="size-4" aria-hidden="true" />
          </AppLink>
          {variant === 'catalog' && showSource && project.repositoryUrl && (
            <a
              href={project.repositoryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-fg transition-colors hover:text-accent"
            >
              <GitHubIcon />
              GitHub
              <span className="sr-only"> repository for {project.name} (opens in a new tab)</span>
              <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
            </a>
          )}
          {variant === 'catalog' && project.liveDemoUrl && (
            <a
              href={project.liveDemoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-fg transition-colors hover:text-accent"
            >
              Live Demo
              <span className="sr-only"> of {project.name} (opens in a new tab)</span>
              <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
