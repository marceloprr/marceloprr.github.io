import type { Project } from '../../types/project';

export const pixelRevealStudio: Project = {
  id: 'pixel-reveal-studio',
  slug: 'pixel-reveal-studio',
  name: 'Pixel Reveal Studio',
  tagline: 'Built to create automated color-by-number mystery reveal videos for YouTube in English and Brazilian Portuguese.',
  shortDescription:
    'A video production studio built to create videos for YouTube. It turns illustrations into color-by-number quiz videos with multilingual narration, synchronized audio, and batch MP4 rendering.',
  overview: [
    'Pixel Reveal Studio was built to create videos for YouTube. It automates the production of interactive color-by-number mystery reveal videos for YouTube Shorts and traditional YouTube formats, and also supports TikTok and Instagram Reels.',
    'The finished videos are published on two YouTube channels: Pixel Reveal Studio in English and Pixel Reveal Brasil in Brazilian Portuguese.',
    'The application is built for content production in English and Brazilian Portuguese. Channel profiles, localized thumbnails, and publishing metadata are generated alongside each language version.',
    'Operators can work from a batch dashboard or a command-line renderer. The official production path validates a JSON manifest, plans every video, and writes MP4 files plus a matching playlist.',
  ],
  problem: [
    'Producing multilingual mystery-reveal videos by hand requires image preparation, numbered color grids, narration, animation, sound design, audio synchronization, thumbnail creation, and final rendering.',
    'Repeating that workflow for multiple characters, difficulty levels, and two languages quickly becomes slow and error-prone, especially when narration timing has to match on-screen clues and countdowns.',
  ],
  solution: [
    'The studio converts source images into numbered pixel-art grids, builds a deterministic painting timeline, mixes narration with sound effects and background music, and renders H.264/AAC MP4 files.',
    'A JSON batch manifest describes characters, languages, difficulty levels, voices, and output rules. Missing audio assets can be generated through ElevenLabs, cached locally, and reused across later renders.',
  ],
  categories: ['AI Integration', 'Automation', 'Video Processing'],
  technologies: ['Java 21', 'Spring Boot', 'React', 'TypeScript', 'FFmpeg', 'ElevenLabs', 'Docker'],
  technologyStack: [
    { category: 'Backend', items: ['Java 21', 'Spring Boot 3.5', 'REST APIs', 'Server-Sent Events'] },
    { category: 'Frontend', items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'] },
    { category: 'Media processing', items: ['Java2D', 'FFmpeg', 'FFprobe', 'TwelveMonkeys ImageIO'] },
    { category: 'AI services', items: ['ElevenLabs text-to-speech', 'ElevenLabs sound generation'] },
    { category: 'Infrastructure', items: ['Docker Compose', 'Filesystem project storage', 'JSON batch manifests'] },
  ],
  features: [
    'Image upload to numbered pixel-art and color-by-number grids, with adjustable dimensions, palettes, and individual pixels.',
    'Quiz clues, countdown, original-artwork reveal, celebration, and configurable difficulty levels.',
    'English and Brazilian Portuguese localization for narration, on-screen text, thumbnails, and publishing metadata.',
    'ElevenLabs narration and sound-effect generation with per-locale voice selection.',
    'Audio caching keyed by generation settings, so repeated phrases do not trigger unnecessary API requests.',
    'Multi-bus audio mixing for narration, painting effects, quiz cues, celebration sounds, and background music.',
    'Batch production from JSON manifests, with skip-unchanged rendering, retry of failed videos, and live progress.',
    'Command-line batch rendering for official production runs.',
  ],
  architecture: {
    summary: [
      'The system is a modular monolith: a Java 21 / Spring Boot backend owns image processing, timeline generation, audio, and rendering, while a React dashboard manages batch production.',
      'Batch jobs persist independently of the browser. The dashboard loads a manifest, previews the planned videos, and follows progress through Server-Sent Events.',
      'Rendering streams Java2D frames into FFmpeg, then validates the finished MP4 with FFprobe before publishing the output file.',
    ],
    components: [
      {
        name: 'Batch production',
        description:
          'Validates JSON manifests, plans videos, tracks job state, and exposes preview, run, cancel, and retry operations.',
      },
      {
        name: 'Image and timeline pipeline',
        description:
          'Quantizes artwork into numbered grids and generates a deterministic painting, clue, countdown, and reveal sequence.',
      },
      {
        name: 'Audio engine',
        description:
          'Plans missing narration and sound assets, caches generated files, and mixes independent audio buses with ducking.',
      },
      {
        name: 'Renderer',
        description: 'Draws frames, encodes MP4 output, reports FFmpeg progress, and fingerprints unchanged videos for skip logic.',
      },
      {
        name: 'Dashboard',
        description: 'React interface for manifest review, paid-generation confirmation, queue status, and completed video preview.',
      },
    ],
  },
  challenges: [
    {
      title: 'Keeping narration aligned with the picture',
      description:
        'Timeline generation uses measured audio durations and configurable pauses so spoken clues, countdown digits, and the reveal sentence stay synchronized without accelerating speech.',
    },
    {
      title: 'Reducing repeated AI audio requests',
      description:
        'Generated assets are hashed from text, voice, model, and effect settings. Valid local files are reused, in-flight requests are deduplicated, and outdated assets can be regenerated explicitly.',
    },
    {
      title: 'Making batch renders recoverable',
      description:
        'Job state is persisted on disk, progress is streamed to the dashboard, and failed videos can be retried without re-rendering completed ones.',
    },
  ],
  decisions: [
    {
      title: 'Local-first production with optional paid AI audio',
      description:
        'The application can render with local and procedural audio. ElevenLabs generation is opt-in, confirmed before paid requests, and never invoked automatically when the dashboard loads.',
    },
    {
      title: 'JSON manifests as the production source of truth',
      description:
        'Official batch runs are driven by versionable JSON files rather than ad-hoc UI state, which keeps multilingual campaigns repeatable.',
    },
    {
      title: 'Filesystem persistence instead of a database',
      description:
        'Projects, audio registries, and batch state are stored on disk. The documented scope excludes cloud storage, authentication, and direct YouTube upload.',
    },
  ],
  testing: [
    'Backend tests cover quantization, painting order, localization, engagement rules, audio mixing, batch configuration, and ElevenLabs client behavior.',
    'An FFmpeg integration test writes a real MP4, and sample deliverable renders are used as regression checks.',
    'The frontend includes unit tests, with end-to-end coverage available through Playwright.',
    'Finished videos are validated with FFprobe before a render is treated as complete.',
  ],
  futureImprovements: [
    'Per-level custom badge colors or text in the batch manifest.',
    'Selecting which stages appear on the contact sheet.',
    'Region-based, non-grid reveal shapes for mystery mode.',
  ],
  cover: {
    src: 'images/projects/pixel-reveal-studio/cover.jpg',
    alt: 'Christmas Pixel Reveal frames showing the opening mystery, mid-paint clue, Santa reveal, and Portuguese tree reveal',
  },
  screenshots: [
    {
      src: 'images/projects/pixel-reveal-studio/christmas-start.jpg',
      alt: 'Opening frame of a Christmas Mystery Pixel Reveal video with only a few pixels painted',
      caption: 'Opening Christmas Mystery frame, before the picture is recognizable.',
    },
    {
      src: 'images/projects/pixel-reveal-studio/christmas-mid.jpg',
      alt: 'Mid-paint Christmas Mystery frame with the clue “He brings presents on a special night!”',
      caption: 'Progressive painting with a spoken clue.',
    },
    {
      src: 'images/projects/pixel-reveal-studio/christmas-reveal.jpg',
      alt: 'Reveal frame showing the completed Santa Claus artwork',
      caption: 'Santa Claus reveal after the countdown.',
    },
    {
      src: 'images/projects/pixel-reveal-studio/christmas-celebration.jpg',
      alt: 'Celebration frame asking viewers to subscribe after the Santa reveal',
      caption: 'Celebration and subscribe prompt after the reveal.',
    },
  ],
  repositoryUrl: 'https://github.com/marceloprr/pixel-reveal-studio',
  repositoryVisibility: 'public',
  links: [
    { label: 'Pixel Reveal Studio', href: 'https://www.youtube.com/@PixelRevealStudio', kind: 'youtube' },
    { label: 'Pixel Reveal Brasil', href: 'https://www.youtube.com/@PixelRevealBrasil', kind: 'youtube' },
  ],
  status: 'Active',
  featured: true,
  displayOrder: 1,
  featuredOrder: 1,
  accent: 'violet',
  seo: {
    title: 'Pixel Reveal Studio | Marcelo Rodrigues',
    description:
      'Case study of Pixel Reveal Studio, a Java and React application that automates multilingual color-by-number mystery reveal videos for YouTube.',
  },
};
