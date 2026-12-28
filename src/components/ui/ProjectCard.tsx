import { ArrowUpRight, Code2 } from 'lucide-react';
import { assets } from 'virtual:portfolio-assets';
import type { Project, ProjectStatus } from '../../data/projects';
import { GitHubIcon } from './BrandIcons';
import { TagList } from './TagList';

const statusColor: Record<ProjectStatus, string> = {
  'In development': 'bg-accent',
  Active: 'bg-success',
  Completed: 'bg-success',
  Maintained: 'bg-success',
  Archived: 'bg-subtle',
};

const linkClass =
  'inline-flex items-center gap-2 rounded-md py-1 text-sm font-medium text-fg transition-colors hover:text-accent';

export function ProjectCard({ project }: { project: Project }) {
  const screenshot = project.screenshot && assets.screenshots[project.screenshot.src];

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden hover:-translate-y-0.5">
      {screenshot && project.screenshot && (
        <div className="aspect-video overflow-hidden border-b border-line bg-surface-raised">
          <img
            src={screenshot}
            alt={project.screenshot.alt}
            width={1280}
            height={720}
            loading="lazy"
            decoding="async"
            className="size-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        </div>
      )}

      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-accent-soft text-accent">
            <Code2 className="size-5" aria-hidden="true" />
          </span>
          {project.status && (
            <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
              <span aria-hidden="true" className={`size-1.5 rounded-full ${statusColor[project.status]}`} />
              <span className="sr-only">Status: </span>
              {project.status}
            </span>
          )}
        </div>

        <h3 className="mt-5 text-lg font-semibold tracking-tight">{project.name}</h3>
        <p className="mt-2 text-[0.95rem] leading-6 text-pretty text-muted">{project.description}</p>

        <div className="mt-5 mb-6">
          <TagList items={project.technologies} label={`Technologies used in ${project.name}`} />
        </div>

        <div className="mt-auto flex flex-wrap gap-x-6 gap-y-2 border-t border-line pt-4">
          <a href={project.repository} target="_blank" rel="noopener noreferrer" className={linkClass}>
            <GitHubIcon />
            Repository
            <span className="sr-only">for {project.name} (opens in a new tab)</span>
            <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
          </a>
          {project.demo && (
            <a href={project.demo} target="_blank" rel="noopener noreferrer" className={linkClass}>
              Live demo
              <span className="sr-only">of {project.name} (opens in a new tab)</span>
              <ArrowUpRight className="size-3.5 text-subtle" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
