# Marcelo Rodrigues — Portfolio

Professional portfolio website for Marcelo Rodrigues, Senior Software Engineer based in Orlando, Florida.

**Live site:** [https://marceloprr.github.io](https://marceloprr.github.io)

## Features

- Homepage with hero, engineering impact, about, experience timeline, skills, featured projects, education, and contact sections.
- Dedicated Projects page and individual project case-study pages.
- Dark theme by default, with a light theme that persists in `localStorage`.
- Responsive navigation with an accessible mobile menu and active-section tracking.
- Resume and profile photo support that appears automatically when the files exist.
- SEO, Open Graph, Twitter/X, and JSON-LD metadata generated from the content files.
- Generated `robots.txt` and `sitemap.xml`.
- Automated linting, type checking, build, and deployment to GitHub Pages.

## Tech stack

- [React](https://react.dev) and [TypeScript](https://www.typescriptlang.org)
- [Vite](https://vite.dev)
- [Tailwind CSS](https://tailwindcss.com)
- [Lucide](https://lucide.dev) icons
- GitHub Actions and GitHub Pages

## Getting started

### Prerequisites

- Node.js 20.19+, 22.13+, or 24+ (Node.js 24 is used in CI)
- npm

### Run locally

```bash
git clone https://github.com/marceloprr/marceloprr.github.io.git
cd marceloprr.github.io
npm ci
npm run dev
```

Open [http://localhost:5173](http://localhost:5173).

### Scripts

| Command             | Description                                   |
| ------------------- | --------------------------------------------- |
| `npm run dev`       | Start the development server                  |
| `npm run lint`      | Run ESLint                                    |
| `npm run typecheck` | Run the TypeScript compiler                   |
| `npm run build`     | Type check and create the production build    |
| `npm run preview`   | Serve the production build locally            |

## Project structure

```text
.github/workflows/deploy.yml   CI and GitHub Pages deployment
build/portfolio-plugin.ts      Vite plugin for SEO metadata and optional assets
public/
  images/                      Profile photo and project screenshots
  resumes/                     Resume PDF
  favicon.svg, og-image.png
src/
  components/
    layout/                    Header and footer
    projects/                  Project cards, detail sections, and galleries
    sections/                  Page sections
    ui/                        Reusable UI components
  data/                        All portfolio content
  pages/                       Homepage, projects listing, and project detail pages
  hooks/                       Theme and active-section hooks
  styles/                      Tailwind theme and design tokens
  App.tsx
  main.tsx
```

## Editing content

All professional content lives in `src/data/`:

| File            | Contents                                                        |
| --------------- | --------------------------------------------------------------- |
| `profile.ts`    | Name, introduction, about, contact, assets, and SEO |
| `achievements.ts` | Engineering Impact cards: headline, title, description, tags, icon, and order |
| `experience.ts` | Work history                                                    |
| `skills.ts`     | Skill categories                                                |
| `projects/`     | Personal project case studies, featured flags, and display order |
| `education.ts`  | Education                                                       |
| `sections.ts`   | Section headings and navigation labels                          |

### Resume

Place your PDF at `public/resumes/marcelo-rodrigues-resume.pdf`. The **View Resume** and **Download Resume** buttons are shown only when this file exists at build time.

### Profile photo

Place a photo at `public/images/profile.jpg` (a square portrait works best) and update `assets.photoSize` in `src/data/profile.ts`. Without it, an initials placeholder is displayed. To use a different file name, update `assets.photo` in the same file.

### Projects

Add a new file in `src/data/projects/`, export the project object, and register it in `src/data/projects/index.ts`. Optional screenshots belong in `public/images/projects/<slug>/`. Image paths are relative to `public/`. A cover or screenshot is displayed only if the file exists; otherwise a clean placeholder is shown.

Featured homepage cards are controlled by `featured` and `featuredOrder`. The Projects page order is controlled by `displayOrder`. Public repositories should set `repositoryVisibility: 'public'` and `repositoryUrl`. Private projects should set `repositoryVisibility: 'private'` and omit the repository URL.

For products with non-English content, use `context` to add background notes and each screenshot's `translations` to show English translations below the image.

## Deployment

The site is deployed to GitHub Pages by [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml). Every push to `main` installs dependencies, lints, type checks, builds, and publishes `dist/`. Pull requests run the same checks without deploying.

### One-time repository setup

1. Open the repository on GitHub and go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Make sure workflows are allowed under **Settings → Actions → General**.

No secrets or credentials are required. The workflow uses the built-in `GITHUB_TOKEN`.

### Publish

```bash
git add .
git commit -m "Describe your change"
git push origin main
```

Track progress in the **Actions** tab. If the first run happened before Pages was enabled, re-run the workflow from the **Actions** tab.
