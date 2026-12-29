import type { Project } from '../../types/project';

export const pitchmark: Project = {
  id: 'pitchmark',
  slug: 'pitchmark',
  name: 'PitchMark',
  tagline: 'Soccer match analysis and personalized player highlight generation.',
  shortDescription:
    'A sports video analysis application that helps players, parents, and coaches review matches and create personalized highlight videos.',
  overview: [
    'PitchMark is designed for soccer players, parents, and coaches who need to review match footage and isolate the moments that matter for a specific player.',
    'The product combines video upload, AI-assisted analysis, player tracking, and highlight generation so users can move from a full match to a shareable vertical highlight without editing the entire recording by hand.',
  ],
  problem: [
    'Reviewing a complete soccer match and identifying the relevant moments for one player is time-consuming.',
    'Turning those moments into a polished highlight video usually requires additional editing skill and tools that families and coaches may not have time to use.',
  ],
  solution: [
    'PitchMark provides a guided workflow for uploading match video, tracking analysis progress, correcting player and ball tracking when needed, and exporting vertical highlight videos.',
    'Processing status is persisted so a long-running analysis can be followed without depending on a single browser session.',
  ],
  categories: ['Sports Technology', 'Artificial Intelligence', 'Backend Engineering'],
  technologies: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'REST APIs', 'JUnit 5'],
  technologyStack: [
    { category: 'Backend', items: ['Java 21', 'Spring Boot 3', 'Spring Data JPA', 'REST APIs'] },
    { category: 'Video processing', items: ['Asynchronous video processing', 'Highlight export', 'Vertical video output'] },
    { category: 'AI services', items: ['AI-powered match analysis', 'Player and ball tracking'] },
    { category: 'Quality', items: ['JUnit 5 automated testing', 'Persistent processing status', 'Error handling'] },
  ],
  features: [
    'Video upload and analysis workflows for match footage.',
    'AI-assisted analysis combined with player and ball tracking.',
    'Correction workflows for player and ball tracking results.',
    'Persistent processing status for long-running analysis jobs.',
    'Vertical highlight video exports.',
    'Error handling around upload, processing, and export steps.',
  ],
  architecture: {
    summary: [
      'PitchMark is a Java 21 / Spring Boot 3 application with REST APIs and Spring Data JPA persistence.',
      'Video analysis runs asynchronously. The backend records processing status so clients can follow a job after upload.',
      'Tracking results can be reviewed and corrected before highlight generation and vertical export.',
    ],
    components: [
      {
        name: 'API layer',
        description: 'REST endpoints for upload, analysis workflow, status, and highlight retrieval.',
      },
      {
        name: 'Processing pipeline',
        description: 'Asynchronous video analysis with persisted job status and error handling.',
      },
      {
        name: 'Tracking correction',
        description: 'Workflows that let users correct player and ball tracking before highlights are produced.',
      },
      {
        name: 'Highlight export',
        description: 'Generation of personalized vertical highlight videos from selected player moments.',
      },
    ],
  },
  challenges: [
    {
      title: 'Long-running video analysis',
      description:
        'Match analysis cannot complete inside a single request. The application uses asynchronous processing and persistent status so progress and failures remain visible.',
    },
    {
      title: 'Tracking quality',
      description:
        'Automated player and ball tracking is not always sufficient on its own. Correction workflows are part of the product so users can fix tracking before highlights are exported.',
    },
  ],
  decisions: [
    {
      title: 'Backend-centered processing',
      description:
        'Video analysis, persistence, and highlight generation are handled by the Spring Boot backend rather than in the browser, which keeps large media jobs off the client.',
    },
    {
      title: 'Status as a first-class record',
      description:
        'Processing status is stored so users and operators can recover the state of an analysis after a refresh or interruption.',
    },
    {
      title: 'Automated tests around backend behavior',
      description: 'JUnit 5 is used to cover backend behavior as the analysis and API workflows evolve.',
    },
  ],
  testing: [
    'JUnit 5 automated tests cover backend application behavior.',
    'Error handling is part of the upload, processing, and export workflows.',
  ],
  repositoryVisibility: 'private',
  featured: true,
  displayOrder: 2,
  featuredOrder: 2,
  accent: 'green',
  seo: {
    title: 'PitchMark | Marcelo Rodrigues',
    description:
      'Case study of PitchMark, a Java and Spring Boot sports video analysis application for soccer match review and player highlights.',
  },
};
