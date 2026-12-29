export type ProjectStatus = 'In development' | 'Active' | 'Completed' | 'Maintained' | 'Archived';

export type RepositoryVisibility = 'public' | 'private';

export type ProjectAccent = 'default' | 'green' | 'blue' | 'warm' | 'violet';

export interface ProjectImage {
  /** Path inside `public/`, e.g. `images/projects/casausd/cover.png`. */
  src: string;
  alt: string;
  caption?: string;
}

export interface ProjectVideo {
  title: string;
  /** YouTube watch/embed URL or a local file path inside `public/`. */
  src: string;
  kind?: 'youtube' | 'file';
}

export interface TechnologyGroup {
  category: string;
  items: string[];
}

export interface ArchitectureComponent {
  name: string;
  description: string;
}

export interface NamedNote {
  title: string;
  description: string;
}

export interface ProjectLink {
  label: string;
  href: string;
}

export interface ProjectSeo {
  title: string;
  description: string;
}

export interface Project {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  shortDescription: string;
  overview: string[];
  problem: string[];
  solution: string[];
  categories: string[];
  technologies: string[];
  technologyStack?: TechnologyGroup[];
  features?: string[];
  architecture?: {
    summary: string[];
    components?: ArchitectureComponent[];
    diagram?: ProjectImage;
  };
  challenges?: NamedNote[];
  decisions?: NamedNote[];
  testing?: string[];
  results?: string[];
  futureImprovements?: string[];
  cover?: ProjectImage;
  screenshots?: ProjectImage[];
  videos?: ProjectVideo[];
  repositoryUrl?: string;
  repositoryVisibility: RepositoryVisibility;
  liveDemoUrl?: string;
  websiteUrl?: string;
  links?: ProjectLink[];
  status?: ProjectStatus;
  featured: boolean;
  /** Lower numbers appear first on the Projects page. */
  displayOrder: number;
  /** Lower numbers appear first among featured homepage cards. */
  featuredOrder?: number;
  seo: ProjectSeo;
  accent?: ProjectAccent;
}
