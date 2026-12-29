import type { Project } from '../../types/project';
import { resolvePublicAsset } from '../../lib/assets';

const accentClass: Record<NonNullable<Project['accent']>, string> = {
  default: 'from-accent-soft',
  green: 'from-emerald-500/20',
  blue: 'from-sky-500/20',
  warm: 'from-amber-500/20',
  violet: 'from-violet-500/20',
};

export function ProjectCover({
  project,
  className = '',
  priority = false,
}: {
  project: Project;
  className?: string;
  priority?: boolean;
}) {
  const image = project.cover ? resolvePublicAsset(project.cover.src) : null;
  const accent = accentClass[project.accent ?? 'default'];

  if (image && project.cover) {
    return (
      <div className={`overflow-hidden bg-surface-raised ${className}`}>
        <img
          src={image}
          alt={project.cover.alt}
          width={1280}
          height={720}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
          className="size-full object-cover object-top"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative grid place-items-center overflow-hidden bg-[radial-gradient(circle_at_30%_20%,var(--accent-soft),transparent_55%),linear-gradient(160deg,var(--surface-raised),var(--bg))] ${className}`}
      role="img"
      aria-label={`${project.name} cover placeholder`}
    >
      <div className={`absolute inset-0 bg-gradient-to-br ${accent} to-transparent`} aria-hidden="true" />
      <div className="relative px-6 text-center">
        <p className="font-mono text-xs tracking-widest text-muted uppercase">{project.categories[0]}</p>
        <p className="mt-2 text-2xl font-semibold tracking-tight">{project.name}</p>
      </div>
    </div>
  );
}
