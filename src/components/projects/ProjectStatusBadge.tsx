import type { ProjectStatus } from '../../types/project';

const statusColor: Record<ProjectStatus, string> = {
  'In development': 'bg-accent',
  Active: 'bg-success',
  Completed: 'bg-success',
  Maintained: 'bg-success',
  Archived: 'bg-subtle',
};

export function ProjectStatusBadge({ status }: { status: ProjectStatus }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border border-line px-2.5 py-1 text-xs text-muted">
      <span aria-hidden="true" className={`size-1.5 rounded-full ${statusColor[status]}`} />
      <span className="sr-only">Status: </span>
      {status}
    </span>
  );
}
