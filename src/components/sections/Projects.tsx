import { ArrowRight } from 'lucide-react';
import { getFeaturedProjects } from '../../data/projects/index';
import { sections } from '../../data/sections';
import { ProjectGrid } from '../projects/ProjectGrid';
import { AppLink } from '../ui/AppLink';
import { Section } from '../ui/Section';

export function Projects() {
  const featured = getFeaturedProjects();

  return (
    <Section section={sections.projects}>
      <ProjectGrid projects={featured} variant="featured" />
      <div className="mt-10 flex justify-center">
        <AppLink
          href="/projects"
          className="inline-flex h-11 items-center justify-center gap-2 rounded-lg border border-line-strong bg-surface px-5 text-sm font-medium text-fg transition-colors hover:border-subtle hover:bg-surface-raised"
        >
          View All Projects
          <ArrowRight className="size-4" aria-hidden="true" />
        </AppLink>
      </div>
    </Section>
  );
}
