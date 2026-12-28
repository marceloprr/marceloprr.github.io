export function TagList({ items, label }: { items: string[]; label: string }) {
  return (
    <ul aria-label={label} className="flex flex-wrap gap-1.5">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-md border border-line bg-surface-raised px-2 py-0.5 font-mono text-xs leading-5 text-muted"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}
