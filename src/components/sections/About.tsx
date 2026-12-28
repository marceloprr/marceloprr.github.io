import { profile } from '../../data/profile';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';

export function About() {
  const [lead, ...rest] = profile.about;
  return (
    <Section section={sections.about}>
      <div className="grid gap-8 lg:grid-cols-2 lg:gap-16">
        <p className="text-xl leading-8 font-medium tracking-tight text-pretty sm:text-2xl sm:leading-9">{lead}</p>
        <div className="space-y-5 text-base leading-7 text-pretty text-muted">
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </Section>
  );
}
