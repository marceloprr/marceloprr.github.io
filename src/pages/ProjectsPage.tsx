import { useState } from 'react';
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

interface Filters {
  projectSlug: string;
  categories: string[];
  technologies: string[];
}

type TagGroup = 'categories' | 'technologies';

const emptyFilters: Filters = { projectSlug: 'all', categories: [], technologies: [] };

export function ProjectsPage() {
  const catalog = getCatalogProjects();
  const categories = getProjectCategories();
  const technologies = getProjectTechnologies();
  const [filters, setFilters] = useState<Filters>(emptyFilters);

  usePageMeta({
    title: `Projects | ${profile.name}`,
    description: projectsIntroduction,
    path: '/projects',
  });

  const matches = (selected: string[], tags: string[]) =>
    selected.length === 0 || selected.some((tag) => tags.includes(tag));

  const filtered = catalog.filter(
    (project) =>
      (filters.projectSlug === 'all' || project.slug === filters.projectSlug) &&
      matches(filters.categories, project.categories) &&
      matches(filters.technologies, project.technologies),
  );

  const hasActiveFilters =
    filters.projectSlug !== 'all' || filters.categories.length > 0 || filters.technologies.length > 0;

  const selectProject = (slug: string) => {
    const project = catalog.find((item) => item.slug === slug);
    setFilters(
      project
        ? { projectSlug: slug, categories: [...project.categories], technologies: [...project.technologies] }
        : emptyFilters,
    );
  };

  // Editing any tag detaches the filter from a single project and keeps the chosen tags.
  const updateTags = (group: TagGroup, update: (tags: string[]) => string[]) =>
    setFilters((current) => ({ ...current, projectSlug: 'all', [group]: update(current[group]) }));

  const addTag = (group: TagGroup) => (tag: string) =>
    updateTags(group, (tags) => (tags.includes(tag) ? tags : [...tags, tag]));

  const removeTag = (group: TagGroup) => (tag: string) =>
    updateTags(group, (tags) => tags.filter((value) => value !== tag));

  return (
    <div className="container-page pt-28 pb-16 sm:pt-32 sm:pb-24">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">Projects</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Personal projects</h1>
        <p className="mt-5 text-base leading-7 text-pretty text-muted sm:text-lg">{projectsIntroduction}</p>
      </header>

      <div role="group" className="mt-10 grid items-start gap-6 lg:grid-cols-3" aria-label="Filter projects">
        <label className="block text-sm">
          <span className="mb-2 block text-muted">Project</span>
          <select
            value={filters.projectSlug}
            onChange={(event) => selectProject(event.target.value)}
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
          placeholder="Click to add a category"
          items={categories}
          selected={filters.categories}
          onAdd={addTag('categories')}
          onRemove={removeTag('categories')}
        />

        <FilterSelect
          label="Technology"
          placeholder="Click to add a technology"
          items={technologies}
          selected={filters.technologies}
          onAdd={addTag('technologies')}
          onRemove={removeTag('technologies')}
        />
      </div>

      {hasActiveFilters && (
        <button
          type="button"
          onClick={() => setFilters(emptyFilters)}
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
