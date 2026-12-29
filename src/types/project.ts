export type ProjectStatus = 'In development' | 'Active' | 'Completed' | 'Maintained' | 'Archived';

export type RepositoryVisibility = 'public' | 'private';

export type ProjectAccent = 'default' | 'green' | 'blue' | 'warm' | 'violet';

/** English rendering of non-English text shown in the product. */
export interface Translation {
  original: string;
  english: string;
  /** BCP 47 language of the original text. Defaults to `pt-BR`. */
  lang?: string;
}

export interface ProjectImage {
  /** Path inside `public/`, e.g. `images/projects/casausd/cover.png`. */
  src: string;
  alt: string;
  caption?: string;
  translations?: Translation[];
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
  /** Shows a brand icon instead of the default external-link arrow. */
  kind?: 'youtube';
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
  /** Background for readers unfamiliar with the product's language or audience. */
  context?: NamedNote[];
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
