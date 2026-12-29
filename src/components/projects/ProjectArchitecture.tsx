import type { Project } from '../../types/project';
import { resolvePublicAsset } from '../../lib/assets';

export function ProjectArchitecture({ architecture }: { architecture: NonNullable<Project['architecture']> }) {
  const diagram = architecture.diagram ? resolvePublicAsset(architecture.diagram.src) : null;

  return (
    <div className="space-y-6">
      <div className="space-y-4 text-base leading-7 text-muted">
        {architecture.summary.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
      {diagram && architecture.diagram && (
        <figure className="card overflow-hidden">
          <img
            src={diagram}
            alt={architecture.diagram.alt}
            loading="lazy"
            decoding="async"
            className="w-full bg-surface-raised object-contain"
          />
          {architecture.diagram.caption && (
            <figcaption className="border-t border-line px-5 py-3 text-sm text-muted">{architecture.diagram.caption}</figcaption>
          )}
        </figure>
      )}
      {architecture.components && architecture.components.length > 0 && (
        <ul className="grid gap-4 md:grid-cols-2">
          {architecture.components.map((component) => (
            <li key={component.name} className="card p-5">
              <h3 className="font-semibold tracking-tight">{component.name}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{component.description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
