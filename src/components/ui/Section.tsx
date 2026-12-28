import type { ReactNode } from 'react';
import type { SectionCopy } from '../../data/sections';

export function Section({ section, children }: { section: SectionCopy; children: ReactNode }) {
  const headingId = `${section.id}-heading`;
  return (
    <section id={section.id} aria-labelledby={headingId} className="container-page py-16 sm:py-24">
      <header className="mb-10 max-w-2xl sm:mb-12">
        <p className="font-mono text-xs font-medium tracking-widest text-accent uppercase">{section.eyebrow}</p>
        <h2 id={headingId} className="mt-3 text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
          {section.title}
        </h2>
        {section.description && <p className="mt-4 text-base leading-7 text-muted sm:text-lg">{section.description}</p>}
      </header>
      {children}
    </section>
  );
}
