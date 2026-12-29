import type { ReactNode } from 'react';

export function ProjectSection({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby={`${id}-heading`} className="border-t border-line py-12">
      <h2 id={`${id}-heading`} className="text-2xl font-semibold tracking-tight">
        {title}
      </h2>
      <div className="mt-5">{children}</div>
    </section>
  );
}

export function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="space-y-4 text-base leading-7 text-pretty text-muted">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

export function BulletList({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3 text-base leading-7 text-muted">
      {items.map((item) => (
        <li key={item} className="flex gap-3">
          <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-accent" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function NoteList({ items }: { items: { title: string; description: string }[] }) {
  return (
    <ul className="grid gap-4">
      {items.map((item) => (
        <li key={item.title} className="card p-5">
          <h3 className="font-semibold tracking-tight">{item.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{item.description}</p>
        </li>
      ))}
    </ul>
  );
}
