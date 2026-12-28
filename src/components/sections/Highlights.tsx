import { profile } from '../../data/profile';
import { sections } from '../../data/sections';

export function Highlights() {
  return (
    <section id={sections.highlights.id} aria-labelledby="highlights-heading" className="container-page pb-8 sm:pb-12">
      <h2 id="highlights-heading" className="sr-only">
        {sections.highlights.title}
      </h2>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
        {profile.highlights.map((highlight) => (
          <li
            key={highlight.label}
            className="relative flex min-w-0 flex-col bg-surface p-6 transition-colors duration-200 hover:bg-surface-raised sm:p-7"
          >
            <span
              aria-hidden="true"
              className="absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-accent/60 to-transparent"
            />
            <p className="text-3xl font-semibold tracking-tight tabular-nums xl:text-[2.1rem]">{highlight.value}</p>
            <p className="mt-2 text-sm leading-6 font-medium text-muted">{highlight.label}</p>
            {highlight.context && <p className="mt-auto pt-4 font-mono text-xs text-subtle">{highlight.context}</p>}
          </li>
        ))}
      </ul>
    </section>
  );
}
