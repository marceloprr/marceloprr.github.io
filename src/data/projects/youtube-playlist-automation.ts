import type { Project } from '../../types/project';

export const youtubePlaylistAutomation: Project = {
  id: 'youtube-playlist-automation',
  slug: 'youtube-playlist-automation',
  name: 'YouTube Playlist Automation',
  tagline: 'A scheduled agent that rebuilds prayer playlists from configurable daily routines.',
  shortDescription:
    'A TypeScript application that keeps YouTube playlists aligned with daily publishing schedules, pinned videos, and retry rules.',
  overview: [
    'YouTube Playlist Automation, also named Vigil in the repository, maintains recurring YouTube playlists from editable routines.',
    'Each routine has a build time, time zone, language, and ordered slots. Daily slots resolve to recent uploads from followed channels; fixed slots keep pinned videos in a defined position.',
    'The dashboard can plan a routine, preview the resulting playlist, and write changes only after YouTube OAuth is configured. Until then, playlists are simulated locally.',
  ],
  context: [
    {
      title: 'English dashboard, Portuguese prayers',
      description:
        'The dashboard is in English, while the routines shown here are configured for Brazilian Portuguese. They gather daily Catholic prayer videos from Brazilian priests and ministries, including content from a radio station in Jacarezinho, in the state of Paraná.',
    },
    {
      title: 'Terms in the playlist',
      description:
        '“Oração” means prayer. A “terço” is a five-decade rosary, and a “novena” is a prayer repeated over nine days. “Padre” is the title for a Catholic priest, equivalent to “Father” in English.',
    },
  ],
  problem: [
    'Playlists that depend on same-day uploads and a fixed running order require repeated manual checks, especially when a video is published later than expected.',
    'Seasonal items, weekday-only prayers, and a pinned closing video make the maintenance work easy to get wrong if it is done by hand every day.',
  ],
  solution: [
    'The agent resolves each slot for the current day, refuses to publish when a required video is missing, and retries until a configured deadline.',
    'When the desired order is known, it reconciles the live playlist with the smallest practical set of add, remove, and reorder operations.',
  ],
  categories: ['Automation', 'API Integration'],
  technologies: ['TypeScript', 'Next.js', 'React', 'YouTube Data API', 'GitHub Actions'],
  technologyStack: [
    { category: 'Frontend', items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'shadcn/ui'] },
    { category: 'Backend', items: ['Next.js route handlers', 'Headless CLI runner', 'JSON file store'] },
    {
      category: 'Integrations',
      items: ['YouTube channel Atom feeds', 'YouTube oEmbed', 'YouTube Data API v3', 'Optional SMTP reports'],
    },
    { category: 'Infrastructure', items: ['GitHub Actions', 'External cron dispatch', 'Vercel deployment'] },
  ],
  features: [
    'Editable routines with daily and fixed slots, title filters, freshness windows, weekday rules, and optional end dates.',
    'Required slots that block an incomplete playlist and retry until the routine deadline.',
    'Keyless reads of public YouTube channel feeds and oEmbed metadata, with the Data API available when an API key is configured.',
    'Preview mode that builds playlists locally before an account is connected.',
    'A Listen action that opens today’s videos through YouTube without saving a playlist.',
    'Rolling playlists that keep a stable bookmarkable link, or dated playlists created each day.',
    'Title and description templates with date, weekday, duration, and track-list placeholders.',
    'Scheduled execution through GitHub Actions, a self-hosted cron endpoint, or a machine that stays online.',
  ],
  architecture: {
    summary: [
      'The Next.js application serves the dashboard and API routes. A shared agent library plans a routine and reconciles the target playlist.',
      'A headless CLI is used by the scheduled GitHub Actions workflow. The committed vigil.config.json file supplies routine settings and playlist IDs for unattended runs.',
      'Read access can use public feeds. Write access uses OAuth refresh tokens and is skipped entirely in preview mode.',
    ],
    components: [
      {
        name: 'Routine planner',
        description: 'Resolves daily uploads and pinned videos, applies filters, and reports blocking gaps or warnings.',
      },
      {
        name: 'Playlist reconciler',
        description: 'Computes the add, remove, and move operations needed to reach the planned order.',
      },
      {
        name: 'YouTube clients',
        description: 'Feed reader for keyless reads, Data API client for authenticated writes, and a local simulated store.',
      },
      {
        name: 'Scheduler and CLI',
        description: 'Determines due routines, retry windows, and unattended execution from GitHub Actions or cron.',
      },
      {
        name: 'Dashboard',
        description: 'Routine cards, editor, connection status, activity log, and automation settings.',
      },
    ],
  },
  challenges: [
    {
      title: 'Waiting for same-day uploads',
      description:
        'If a required video is not published yet, the agent leaves the playlist unchanged and retries until the routine deadline instead of publishing a partial list.',
    },
    {
      title: 'Updating playlists without unnecessary writes',
      description:
        'Reconciliation compares the current playlist with the desired order and issues only the operations needed to close the gap. A rebuild with no changes makes no YouTube writes.',
    },
    {
      title: 'Running on a schedule without a persistent server',
      description:
        'Unattended GitHub Actions runs require playlist IDs to be committed in configuration, because a scheduled job cannot remember a newly created playlist ID.',
    },
  ],
  decisions: [
    {
      title: 'Public feeds as the default read path',
      description:
        'Channel Atom feeds and oEmbed provide titles, publish times, and thumbnails without an API key. The Data API remains optional for reads and required for writes.',
    },
    {
      title: 'Preview mode before OAuth',
      description:
        'Local simulation lets the planning and ordering logic be reviewed before the application is allowed to modify a real YouTube account.',
    },
    {
      title: 'Configuration that can run with or without the dashboard',
      description:
        'The UI can export vigil.config.json so the same routines can be executed by the headless agent in CI.',
    },
  ],
  testing: [
    'Configuration validation rejects incomplete routine and slot definitions before a run is attempted.',
    'Required slots and retry windows prevent incomplete playlists from being published.',
    'The scheduled workflow refuses to run a routine that has no playlist ID, avoiding a new playlist on every execution.',
  ],
  cover: {
    src: 'images/projects/youtube-playlist-automation/dashboard.jpg',
    alt: 'Vigil dashboard showing morning and afternoon prayer playlist routines',
  },
  screenshots: [
    {
      src: 'images/projects/youtube-playlist-automation/dashboard.jpg',
      alt: 'YouTube Playlist Automation dashboard with two scheduled prayer routines',
      caption: 'Dashboard with morning and afternoon routines, planned videos, and preview mode.',
      translations: [
        { original: 'Oração da Manhã', english: 'Morning Prayer' },
        { original: 'Oração da Tarde', english: 'Afternoon Prayer' },
        { original: 'Manhã de Luz de hoje', english: 'Today’s “Morning Light”' },
        { original: 'Boa noite, meu Jesus', english: 'Good Night, My Jesus' },
        { original: 'Oração da Couraça de São Patrício', english: 'St. Patrick’s Breastplate Prayer' },
        { original: 'Consagração a São José', english: 'Consecration to St. Joseph' },
        {
          original: 'Milagroso Terço de Nossa Senhora Desatadora dos Nós',
          english: 'Miraculous Rosary of Our Lady, Undoer of Knots',
        },
        { original: 'Terço da Divina Providência', english: 'Divine Providence Rosary' },
      ],
    },
    {
      src: 'images/projects/youtube-playlist-automation/preview.jpg',
      alt: 'Playlist preview and activity log after simulating the morning routine',
      caption: 'Preview run showing the planned playlist and local activity log.',
      translations: [
        { original: 'Oração da Manhã', english: 'Morning Prayer' },
        { original: 'Couraça de São Patrício', english: 'St. Patrick’s Breastplate' },
        { original: 'Consagração a São José', english: 'Consecration to St. Joseph' },
        { original: 'Nossa Senhora Desatadora dos Nós', english: 'Our Lady, Undoer of Knots' },
        { original: 'Terço da Divina Providência', english: 'Divine Providence Rosary' },
      ],
    },
  ],
  repositoryUrl: 'https://github.com/marceloprr/automated-youtube-pray-playlist',
  repositoryVisibility: 'public',
  liveDemoUrl: 'https://automated-youtube-pray-playlist.vercel.app',
  status: 'Active',
  featured: false,
  displayOrder: 6,
  accent: 'warm',
  seo: {
    title: 'YouTube Playlist Automation | Marcelo Rodrigues',
    description:
      'Case study of a TypeScript automation agent that maintains YouTube playlists from scheduled routines, feed reads, and playlist reconciliation.',
  },
};
