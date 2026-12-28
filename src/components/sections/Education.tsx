import { GraduationCap } from 'lucide-react';
import { education } from '../../data/education';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';

export function Education() {
  return (
    <Section section={sections.education}>
      <ul className="grid gap-4 md:grid-cols-2">
        {education.map((item) => (
          <li key={`${item.degree}-${item.institution}`} className="card card-hover flex gap-4 p-6">
            <span className="grid size-10 shrink-0 place-items-center rounded-lg border border-line bg-accent-soft text-accent">
              <GraduationCap className="size-5" aria-hidden="true" />
            </span>
            <div>
              <h3 className="font-semibold tracking-tight">{item.degree}</h3>
              <p className="mt-1 text-sm text-muted">{item.institution}</p>
              <p className="mt-1 text-sm text-subtle">{item.location}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
