import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import type { Plugin } from 'vite';
import { education } from '../src/data/education.ts';
import { experience } from '../src/data/experience.ts';
import { profile } from '../src/data/profile.ts';
import { projects } from '../src/data/projects.ts';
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

function headTags(): string {
  const { title, description, ogImage, ogImageAlt } = profile.seo;
  const meta = (attribute: 'name' | 'property', key: string, content: string) =>
    `<meta ${attribute}="${key}" content="${escapeHtml(content)}" />`;

  return [
    `<title>${escapeHtml(title)}</title>`,
    meta('name', 'description', description),
    meta('name', 'author', profile.name),
    meta('name', 'robots', 'index, follow'),
    `<link rel="canonical" href="${absoluteUrl()}" />`,
    meta('property', 'og:type', 'profile'),
    meta('property', 'og:site_name', profile.name),
    meta('property', 'og:locale', 'en_US'),
    meta('property', 'og:url', absoluteUrl()),
    meta('property', 'og:title', title),
    meta('property', 'og:description', description),
    meta('property', 'og:image', absoluteUrl(ogImage)),
    meta('property', 'og:image:width', '1200'),
    meta('property', 'og:image:height', '630'),
    meta('property', 'og:image:alt', ogImageAlt),
    meta('name', 'twitter:card', 'summary_large_image'),
    meta('name', 'twitter:title', title),
    meta('name', 'twitter:description', description),
    meta('name', 'twitter:image', absoluteUrl(ogImage)),
    meta('name', 'twitter:image:alt', ogImageAlt),
    `<script type="application/ld+json">${structuredData()}</script>`,
  ].join('\n    ');
}

/**
 * Detects optional public assets at build time and injects SEO metadata
 * from the portfolio data files.
 */
export function portfolioPlugin(): Plugin {
  let publicDir = '';
  let base = '/';

  const asset = (path: string): string | null =>
    existsSync(resolve(publicDir, path)) ? `${base}${path.replace(/^\//, '')}` : null;

  return {
    name: 'portfolio',
    configResolved(config) {
      publicDir = config.publicDir;
      base = config.base;
    },
    resolveId(id) {
      return id === VIRTUAL_ID ? RESOLVED_ID : undefined;
    },
    load(id) {
      if (id !== RESOLVED_ID) return undefined;
      const screenshots: Record<string, string> = {};
      for (const project of projects) {
        const src = project.screenshot && asset(project.screenshot.src);
        if (project.screenshot && src) screenshots[project.screenshot.src] = src;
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
      const noscript = `<noscript><p style="padding:2rem;font-family:system-ui,sans-serif">${escapeHtml(profile.name)} — ${escapeHtml(profile.title)}. Please enable JavaScript to view this portfolio. <a href="${escapeHtml(profile.contact.linkedin)}">LinkedIn</a> · <a href="${escapeHtml(profile.contact.github)}">GitHub</a></p></noscript>`;
      return html.replace('<!-- portfolio:head -->', headTags()).replace('<!-- portfolio:noscript -->', noscript);
    },
    generateBundle() {
      this.emitFile({
        type: 'asset',
        fileName: 'robots.txt',
        source: `User-agent: *\nAllow: /\n\nSitemap: ${absoluteUrl('sitemap.xml')}\n`,
      });
      this.emitFile({
        type: 'asset',
        fileName: 'sitemap.xml',
        source: `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url>\n    <loc>${absoluteUrl()}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n  </url>\n</urlset>\n`,
      });
    },
  };
}
