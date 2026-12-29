import type { Project } from '../../types/project';
import { ProjectCard } from './ProjectCard';

export function ProjectGrid({
  projects,
  variant,
}: {
  projects: Project[];
  variant: 'featured' | 'catalog';
}) {
  if (projects.length === 0) {
    return <p className="text-muted">No projects match the selected filters.</p>;
  }

  return (
    <ul className={`grid gap-5 ${variant === 'featured' ? 'lg:grid-cols-3' : 'md:grid-cols-2'}`}>
      {projects.map((project) => (
        <li key={project.id}>
          <ProjectCard project={project} variant={variant} />
        </li>
      ))}
    </ul>
  );
}
