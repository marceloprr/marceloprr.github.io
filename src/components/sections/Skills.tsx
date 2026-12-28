import { Cloud, Database, LayoutTemplate, Network, Server, Sparkles, type LucideIcon } from 'lucide-react';
import { sections } from '../../data/sections';
import { skills, type SkillCategoryIcon } from '../../data/skills';
import { Section } from '../ui/Section';

const icons: Record<SkillCategoryIcon, LucideIcon> = {
  backend: Server,
  distributed: Network,
  database: Database,
  cloud: Cloud,
  ai: Sparkles,
  frontend: LayoutTemplate,
};

export function Skills() {
  return (
    <Section section={sections.skills}>
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((category) => {
          const Icon = icons[category.icon];
          return (
            <li key={category.name} className="card card-hover p-6">
              <div className="flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-lg border border-line bg-accent-soft text-accent">
                  <Icon className="size-[18px]" aria-hidden="true" />
                </span>
                <h3 className="font-semibold tracking-tight">{category.name}</h3>
              </div>
              <ul className="mt-5 grid gap-x-4 gap-y-2 text-sm text-muted">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2.5">
                    <span aria-hidden="true" className="h-px w-2.5 shrink-0 bg-line-strong" />
                    {skill}
                  </li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
