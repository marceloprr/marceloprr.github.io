export type ProjectStatus = 'In development' | 'Active' | 'Completed' | 'Maintained' | 'Archived';

export interface Project {
  name: string;
  description: string;
  technologies: string[];
  /** GitHub repository URL. */
  repository: string;
  /** Optional live demonstration URL. */
  demo?: string;
  /** Optional screenshot. `src` is a path inside `public/`, e.g. "images/projects/casausd.png". */
  screenshot?: {
    src: string;
    alt: string;
  };
  /** Optional project status. The badge is hidden when omitted. */
  status?: ProjectStatus;
}

/**
 * Projects are displayed in this order.
 * To add a project (PitchMark, ChoreWin, BingoLive, Event-Driven Payment Processing,
 * Backend Performance Lab, ...), append a new entry to this list.
 */
export const projects: Project[] = [
  {
    name: 'Pixel Reveal Studio',
    description:
      'An automated video generation platform featuring multilingual AI narration, image processing, audio synchronization, caching, and configurable batch rendering.',
    technologies: ['Java', 'AI Integration', 'Automation', 'Video Processing'],
    repository: 'https://github.com/marceloprr/pixel-reveal-studio',
  },
  {
    name: 'CasaUSD',
    description: 'Personal software project.',
    technologies: ['TypeScript'],
    repository: 'https://github.com/marceloprr/casausd',
  },
  {
    name: 'YouTube Playlist Automation',
    description: 'An automation project for managing YouTube playlists.',
    technologies: ['TypeScript', 'Automation'],
    repository: 'https://github.com/marceloprr/automated-youtube-pray-playlist',
  },
  {
    name: 'NTimers',
    description: 'Personal software project.',
    technologies: ['TypeScript'],
    repository: 'https://github.com/marceloprr/NTimers',
  },
];
