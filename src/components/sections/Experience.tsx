import { experience } from '../../data/experience';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';
import { TagList } from '../ui/TagList';

export function Experience() {
  return (
    <Section section={sections.experience}>
      <ol className="relative ml-1.5 border-l border-line-strong sm:ml-2">
        {experience.map((item) => {
          const current = item.end === 'Present';
          return (
            <li key={`${item.company}-${item.start}`} className="relative pb-10 pl-6 last:pb-0 sm:pl-10">
              <span
                aria-hidden="true"
                className={`absolute top-7 -left-[5.5px] size-2.5 rounded-full ring-4 ring-bg ${
                  current ? 'bg-accent' : 'bg-subtle'
                }`}
              />
              <article className="card card-hover grid gap-6 p-6 sm:p-8 lg:grid-cols-[15rem_minmax(0,1fr)] lg:gap-10">
                <header>
                  <h3 className="text-lg font-semibold tracking-tight">{item.company}</h3>
                  <p className="mt-1 text-sm font-medium text-accent">{item.role}</p>
                  <p className="mt-4 font-mono text-xs text-muted">
                    {item.start} – {item.end}
                  </p>
                  <p className="mt-1 text-sm text-subtle">{item.location}</p>
                </header>
                <div className="min-w-0">
                  <ul className="space-y-2.5 text-[0.95rem] leading-6 text-muted">
                    {item.highlights.map((highlight) => (
                      <li key={highlight} className="flex gap-3">
                        <span aria-hidden="true" className="mt-2.5 size-1 shrink-0 rounded-full bg-subtle" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-6 border-t border-line pt-5">
                    <TagList items={item.technologies} label={`Technologies used at ${item.company}`} />
                  </div>
                </div>
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
