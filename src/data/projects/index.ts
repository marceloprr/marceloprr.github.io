import type { Project } from '../../types/project';
import { casausd } from './casausd.ts';
import { chorewin } from './chorewin.ts';
import { desapego } from './desapego.ts';
import { pitchmark } from './pitchmark.ts';
import { pixelRevealStudio } from './pixel-reveal-studio.ts';
import { youtubePlaylistAutomation } from './youtube-playlist-automation.ts';

export const projects: Project[] = [
  pixelRevealStudio,
  pitchmark,
  chorewin,
  casausd,
  desapego,
  youtubePlaylistAutomation,
];

export const projectsIntroduction =
  'These projects reflect my interest in solving real-world problems through software engineering, automation, artificial intelligence, and modern application development. Each project provides an opportunity to explore technologies, validate architectural decisions, and build practical solutions.';

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}

export function getFeaturedProjects(): Project[] {
  return projects
    .filter((project) => project.featured)
    .sort((a, b) => (a.featuredOrder ?? a.displayOrder) - (b.featuredOrder ?? b.displayOrder));
}

export function getCatalogProjects(): Project[] {
  return [...projects].sort((a, b) => a.displayOrder - b.displayOrder);
}

export function getProjectCategories(): string[] {
  return [...new Set(projects.flatMap((project) => project.categories))].sort((a, b) => a.localeCompare(b));
}

export function getProjectTechnologies(): string[] {
  return [...new Set(projects.flatMap((project) => project.technologies))].sort((a, b) => a.localeCompare(b));
}

export function collectProjectImagePaths(): string[] {
  const paths = new Set<string>();
  for (const project of projects) {
    if (project.cover) paths.add(project.cover.src);
    if (project.architecture?.diagram) paths.add(project.architecture.diagram.src);
    for (const image of project.screenshots ?? []) paths.add(image.src);
  }
  return [...paths];
}
