import { ArrowUpRight } from 'lucide-react';
import type { Project } from '../../types/project';
import { ButtonLink } from '../ui/ButtonLink';
import { GitHubIcon } from '../ui/BrandIcons';
import { TagList } from '../ui/TagList';
import { ProjectCover } from './ProjectCover';
import { ProjectStatusBadge } from './ProjectStatusBadge';

export function ProjectHero({ project }: { project: Project }) {
  const showSource = project.repositoryVisibility === 'public' && Boolean(project.repositoryUrl);

  return (
    <header className="grid items-start gap-8 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-12">
      <div>
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">{project.categories.join(' · ')}</p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <h1 className="text-4xl font-semibold tracking-tight text-balance sm:text-5xl">{project.name}</h1>
          {project.status && <ProjectStatusBadge status={project.status} />}
        </div>
        <p className="mt-4 max-w-2xl text-lg leading-8 text-pretty text-muted">{project.tagline}</p>
        <div className="mt-6">
          <TagList items={project.technologies} label={`Technologies used in ${project.name}`} />
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {showSource && project.repositoryUrl && (
            <ButtonLink href={project.repositoryUrl} external variant="primary">
              <GitHubIcon />
              View Source Code
            </ButtonLink>
          )}
          {project.liveDemoUrl && (
            <ButtonLink href={project.liveDemoUrl} external>
              Live Demo
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          )}
          {project.websiteUrl && (
            <ButtonLink href={project.websiteUrl} external>
              Project Website
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          )}
          {(project.links ?? []).map((link) => (
            <ButtonLink key={link.href} href={link.href} external>
              {link.label}
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </ButtonLink>
          ))}
        </div>
      </div>
      <div className="card relative overflow-hidden">
        <ProjectCover project={project} className="aspect-video" priority />
      </div>
    </header>
  );
}
