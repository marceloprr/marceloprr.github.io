import { useMemo, useState } from 'react';
import { ProjectGrid } from '../components/projects/ProjectGrid';
import {
  getCatalogProjects,
  getProjectCategories,
  getProjectTechnologies,
  projectsIntroduction,
} from '../data/projects/index';
import { profile } from '../data/profile';
import { usePageMeta } from '../hooks/usePageMeta';

export function ProjectsPage() {
  const catalog = getCatalogProjects();
  const categories = getProjectCategories();
  const technologies = getProjectTechnologies();
  const [category, setCategory] = useState('all');
  const [technology, setTechnology] = useState('all');

  usePageMeta({
    title: `Projects | ${profile.name}`,
    description: projectsIntroduction,
    path: '/projects',
  });

  const filtered = useMemo(
    () =>
      catalog.filter((project) => {
        const categoryMatch = category === 'all' || project.categories.includes(category);
        const technologyMatch = technology === 'all' || project.technologies.includes(technology);
        return categoryMatch && technologyMatch;
      }),
    [catalog, category, technology],
  );

  return (
    <div className="container-page pt-28 pb-16 sm:pt-32 sm:pb-24">
      <header className="max-w-3xl">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">Projects</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance sm:text-5xl">Personal projects</h1>
        <p className="mt-5 text-base leading-7 text-pretty text-muted sm:text-lg">{projectsIntroduction}</p>
      </header>

      <form className="mt-10 grid gap-4 sm:grid-cols-2" aria-label="Filter projects">
        <label className="block text-sm">
          <span className="mb-2 block text-muted">Category</span>
          <select
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-fg"
          >
            <option value="all">All categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
        <label className="block text-sm">
          <span className="mb-2 block text-muted">Technology</span>
          <select
            value={technology}
            onChange={(event) => setTechnology(event.target.value)}
            className="h-11 w-full rounded-lg border border-line-strong bg-surface px-3 text-sm text-fg"
          >
            <option value="all">All technologies</option>
            {technologies.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </form>

      <div className="mt-10">
        <ProjectGrid projects={filtered} variant="catalog" />
      </div>
    </div>
  );
}
