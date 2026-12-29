import { useMemo, useState } from 'react';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import { FilterSelect } from '../components/ui/FilterSelect';
import {
  getCatalogProjects,
  getProjectCategories,
  getProjectTechnologies,
  projectsIntroduction,
} from '../data/projects/index';
import { profile } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

function addUnique(values: string[], value: string): string[] {
  return values.includes(value) ? values : [...values, value];
}

export function ProjectsPage() {
  const catalog = getCatalogProjects();
  const [projectSlug, setProjectSlug] = useState('all');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
  const [selectedTechnologies, setSelectedTechnologies] = useState<string[]>([]);
  const selectedProject = catalog.find((project) => project.slug === projectSlug);
  const categories = selectedProject
    ? [...selectedProject.categories].sort((a, b) => a.localeCompare(b))
    : getProjectCategories();
  const technologies = selectedProject
    ? [...selectedProject.technologies].sort((a, b) => a.localeCompare(b))
    : getProjectTechnologies();

  usePageMeta({
    title: `Projects | ${profile.name}`,
    description: projectsIntroduction,
    path: '/projects',
  });

  const filtered = useMemo(
    () =>
      catalog.filter((project) => {
        const projectMatch = projectSlug === 'all' || project.slug === projectSlug;
        const categoryMatch =
          selectedCategories.length === 0 || selectedCategories.some((category) => project.categories.includes(category));
        const technologyMatch =
          selectedTechnologies.length === 0 ||
          selectedTechnologies.some((technology) => project.technologies.includes(technology));
        return projectMatch && categoryMatch && technologyMatch;
      }),
    [catalog, projectSlug, selectedCategories, selectedTechnologies],
  );

  const hasActiveFilters =
    projectSlug !== 'all' || selectedCategories.length > 0 || selectedTechnologies.length > 0;

  return (
    <div className="container-page pt-28 pb-16 sm:pt-32 sm:pb-24">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">Projects</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Personal projects</h1>
        <p className="mt-5 text-base leading-7 text-pretty text-muted sm:text-lg">{projectsIntroduction}</p>
      </header>

      <div className="mt-10 grid gap-6 lg:grid-cols-3" aria-label="Filter projects">
        <label className="block text-sm">
          <span className="mb-2 block text-muted">Project</span>
          <select
            value={projectSlug}
            onChange={(event) => {
              const nextSlug = event.target.value;
              const nextProject = catalog.find((project) => project.slug === nextSlug);
              setProjectSlug(nextSlug);
              if (nextProject) {
                setSelectedCategories((current) =>
                  current.filter((category) => nextProject.categories.includes(category)),
                );
                setSelectedTechnologies((current) =>
                  current.filter((technology) => nextProject.technologies.includes(technology)),
                );
              }
            }}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-fg"
          >
            <option value="all">All projects</option>
            {catalog.map((project) => (
              <option key={project.slug} value={project.slug}>
                {project.name}
              </option>
            ))}
          </select>
        </label>

        <FilterSelect
          label="Category"
          placeholder="Select a category"
          items={categories}
          selected={selectedCategories}
          onAdd={(item) => setSelectedCategories((current) => addUnique(current, item))}
          onRemove={(item) => setSelectedCategories((current) => current.filter((value) => value !== item))}
        />

        <FilterSelect
          label="Technology"
          placeholder="Select a technology"
          items={technologies}
          selected={selectedTechnologies}
          onAdd={(item) => setSelectedTechnologies((current) => addUnique(current, item))}
          onRemove={(item) => setSelectedTechnologies((current) => current.filter((value) => value !== item))}
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => {
            setProjectSlug('all');
            setSelectedCategories([]);
            setSelectedTechnologies([]);
          }}
          className="mt-4 text-sm font-medium text-accent hover:underline"
        >
          Clear filters
        </button>
      )}

      <div className="mt-10">
        <ProjectGrid projects={filtered} variant="catalog" />
      </div>
    </div>
  );
}
