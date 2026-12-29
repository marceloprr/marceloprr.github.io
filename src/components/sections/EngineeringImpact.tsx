import { Bot, Gauge, Layers, Radio, Waypoints, Workflow, type LucideIcon } from 'lucide-react';
import { achievements, type AchievementIcon } from '../../data/achievements';
import { sections } from '../../data/sections';
import { Section } from '../ui/Section';

const icons: Record<AchievementIcon, LucideIcon> = {
  experience: Layers,
  performance: Gauge,
  workflow: Workflow,
  distributed: Waypoints,
  ai: Bot,
  realtime: Radio,
};

export function EngineeringImpact() {
  return (
    <Section section={sections.impact}>
      <ul className="grid gap-5 md:auto-rows-fr md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {achievements.map((achievement) => {
          const Icon = icons[achievement.icon];
          return (
            <li
              key={achievement.title}
              className="group flex min-w-0 flex-col rounded-2xl border border-line bg-surface p-6 transition-[border-color,background-color,box-shadow] duration-200 hover:border-accent/40 hover:bg-surface-raised hover:shadow-lg hover:shadow-black/5 sm:p-7 lg:p-6 xl:p-7 light:hover:bg-surface"
            >
              <span className="grid size-10 place-items-center rounded-lg border border-line bg-accent-soft text-accent transition-colors duration-200 group-hover:border-accent/40">
                <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
              </span>
              <p className="mt-5 text-[2rem] leading-[1.15] font-semibold tracking-tight text-balance tabular-nums wrap-break-word sm:text-4xl sm:leading-[1.15]">
                {/* Keep an arrow on the same line as the value before it when the headline wraps. */}
                {achievement.headline.replace(/ →/g, '\u00a0→')}
              </p>
              <h3 className="mt-4 text-lg leading-snug font-semibold tracking-tight text-balance">
                {achievement.title}
              </h3>
              <p className="mt-3 mb-6 text-base leading-7 text-pretty text-muted">{achievement.description}</p>
              <ul
                aria-label={`Expertise related to ${achievement.title}`}
                className="mt-auto flex flex-wrap gap-2"
              >
                {achievement.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-md border border-line bg-surface-raised px-2.5 py-1 text-[0.8125rem] leading-5 font-medium text-muted"
                  >
                    {tag}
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
