import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import type { Plugin } from 'vite';
import { education } from '../src/data/education.ts';
import { experience } from '../src/data/experience.ts';
import { profile } from '../src/data/profile.ts';
import { collectProjectImagePaths, projects, projectsIntroduction } from '../src/data/projects/index.ts';
import { skills } from '../src/data/skills.ts';

const VIRTUAL_ID = 'virtual:portfolio-assets';
const RESOLVED_ID = `\0${VIRTUAL_ID}`;

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('"', '&quot;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;');
}

function absoluteUrl(path = ''): string {
  return `${profile.seo.siteUrl.replace(/\/$/, '')}/${path.replace(/^\//, '')}`;
}

function structuredData(): string {
  const current = experience.find((item) => item.end === 'Present');
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.title,
    description: profile.seo.description,
    url: absoluteUrl(),
    email: `mailto:${profile.contact.email}`,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location.city,
      addressRegion: profile.location.region,
      addressCountry: profile.location.countryCode,
    },
    ...(current ? { worksFor: { '@type': 'Organization', name: current.company } } : {}),
    alumniOf: education.map((item) => ({ '@type': 'EducationalOrganization', name: item.institution })),
    knowsAbout: skills.flatMap((category) => category.skills),
    sameAs: [profile.contact.linkedin, profile.contact.github],
  };
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

interface PageSeo {
  title: string;
  description: string;
  path: string;
  type?: string;
  includePersonLd?: boolean;
}

function headTags(page: PageSeo): string {
  const { ogImage, ogImageAlt } = profile.seo;
  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;
  const url = absoluteUrl(page.path === '/' ? '' : page.path);

  return [
    `<title>${escapeHtml(page.title)}</title>`,
    meta('name', 'description', page.description),
    meta('name', 'author', profile.name),
    meta('name', 'robots', 'index, follow'),
    `<link rel="canonical" href="${url}" />`,
    meta('property', 'og:type', page.type ?? 'website'),
    meta('property', 'og:site_name', profile.name),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:url', url),
    meta('property', 'og:title', page.title),
    meta('property', 'og:description', page.description),
    meta('property', 'og:image', absoluteUrl(ogImage)),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', page.title),
    meta('name', 'twitter:description', page.description),
    meta('name', 'twitter:image', absoluteUrl(ogImage)),
    meta('name', 'twitter:image:alt', ogImageAlt),
    page.includePersonLd ? `<script type="application/ld+json">${structuredData()}</script>` : '',
  ]
    .filter(Boolean)
    .join('\n    ');
}

function replaceHead(html: string, page: PageSeo): string {
  const noscript = `<noscript><p style="padding:2rem;font-family:system-ui,sans-serif">${escapeHtml(profile.name)} — ${escapeHtml(profile.title)}. Please enable JavaScript to view this portfolio. <a href="${escapeHtml(profile.contact.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(profile.contact.github)}">GitHub</a></p></noscript>`;
  const withHead = html.includes('<!-- portfolio:head -->')
    ? html.replace('<!-- portfolio:head -->', headTags(page))
    : html.replace(/<title>[\s\S]*?<\/title>/, headTags(page));
  return withHead.replace('<!-- portfolio:noscript -->', noscript);
}

function spaPages(): { fileName: string; seo: PageSeo }[] {
  return [
    {
      fileName: 'index.html',
      seo: {
        title: profile.seo.title,
        description: profile.seo.description,
        path: '/',
        type: 'profile',
        includePersonLd: true,
      },
    },
    {
      fileName: 'projects/index.html',
      seo: {
        title: `Projects | ${profile.name}`,
        description: projectsIntroduction,
        path: '/projects',
      },
    },
    ...projects.map((project) => ({
      fileName: `projects/${project.slug}/index.html`,
      seo: {
        title: project.seo.title,
        description: project.seo.description,
        path: `/projects/${project.slug}`,
      },
    })),
  ];
}

/**
 * Detects optional public assets at build time and injects SEO metadata
 * from the portfolio data files.
 */
export function portfolioPlugin(): Plugin {
  let publicDir = '';
  let base = '/';
  let outDir = 'dist';

  const asset = (path: string): string | null =>
    existsSync(resolve(publicDir, path)) ? `${base}${path.replace(/^\//, '')}` : null;

  return {
    name: 'portfolio',
    configResolved(config) {
      publicDir = config.publicDir;
      base = config.base;
      outDir = config.build.outDir;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      const screenshots: Record<string, string> = {};
      for (const src of collectProjectImagePaths()) {
        const resolved = asset(src);
        if (resolved) screenshots[src] = resolved;
      }
      const assets = {
        photo: asset(profile.assets.photo),
        resume: asset(profile.assets.resume),
        screenshots,
      };
      return `export const assets = ${JSON.stringify(assets)};`;
    },
    configureServer(server) {
      const refresh = (file: string) => {
        if (!resolve(file).startsWith(resolve(publicDir))) return;
        const module = server.moduleGraph.getModuleById(RESOLVED_ID);
        if (module) server.moduleGraph.invalidateModule(module);
        server.ws.send({ type: 'full-reload' });
      };
      server.watcher.on('add', refresh);
      server.watcher.on('unlink', refresh);
    },
    transformIndexHtml(html) {
      return replaceHead(html, {
        title: profile.seo.title,
        description: profile.seo.description,
        path: '/',
        type: 'profile',
        includePersonLd: true,
      });
    },
    generateBundle() {
      const lastmod = new Date().toISOString().slice(0, 10);
      const urls = ['', 'projects', ...projects.map((project) => `projects/${project.slug}`)];
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls
          .map((path) => `  <url>\n    <loc>${absoluteUrl(path)}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </url>`)
          .join('\n')}\n</urlset>\n`,
      });
    },
    closeBundle() {
      const indexPath = resolve(outDir, 'index.html');
      if (!existsSync(indexPath)) return;
      const indexHtml = readFileSync(indexPath, 'utf8');
      const writePage = (fileName: string, html: string) => {
        const target = resolve(outDir, fileName);
        mkdirSync(dirname(target), { recursive: true });
        writeFileSync(target, html);
      };
      for (const page of spaPages()) {
        if (page.fileName === 'index.html') continue;
        const html = replaceHead(indexHtml, page.seo);
        writePage(page.fileName, html);
        if (page.fileName.endsWith('/index.html')) {
          writePage(page.fileName.replace(/\/index\.html$/, '.html'), html);
        }
      }
      writePage(
        '404.html',
        replaceHead(indexHtml, {
          title: `Page not found | ${profile.name}`,
          description: 'The requested page could not be found.',
          path: '/404',
        }),
      );
    },
  };
}
