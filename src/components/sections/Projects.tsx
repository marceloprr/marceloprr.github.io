import { projects } from '../../data/projects';
import { sections } from '../../data/sections';
import { ProjectCard } from '../ui/ProjectCard';
import { Section } from '../ui/Section';

export function Projects() {
  return (
    <Section section={sections.projects}>
      <ul className="grid gap-5 md:grid-cols-2">
        {projects.map((project) => (
          <li key={project.repository}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
}
