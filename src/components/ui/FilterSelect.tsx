import { ChevronDown, Plus, X } from 'lucide-react';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';

interface FilterSelectProps {
  label: string;
  placeholder: string;
  items: string[];
  selected: string[];
  onAdd: (item: string) => void;
  onRemove: (item: string) => void;
}

export function FilterSelect({ label, placeholder, items, selected, onAdd, onRemove }: FilterSelectProps) {
  const id = useId();
  const labelId = `${id}-label`;
  const triggerId = `${id}-trigger`;
  const listId = `${id}-list`;
  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [open, setOpen] = useState(false);
  const available = items.filter((item) => !selected.includes(item));
  const expanded = open && available.length > 0;

  useEffect(() => {
    if (!expanded) return;
    listRef.current?.querySelector('button')?.focus({ preventScroll: true });
    const onPointerDown = (event: PointerEvent) => {
      if (!menuRef.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener('pointerdown', onPointerDown);
    return () => document.removeEventListener('pointerdown', onPointerDown);
  }, [expanded]);

  const close = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const onMenuKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (!expanded) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      close();
      return;
    }
    if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
    event.preventDefault();
    const options = [...(listRef.current?.querySelectorAll('button') ?? [])];
    const index = options.indexOf(document.activeElement as HTMLButtonElement);
    const step = event.key === 'ArrowDown' ? 1 : -1;
    options[(index + step + options.length) % options.length]?.focus();
  };

  return (
    <div className="min-w-0">
      <span id={labelId} className="mb-2 block text-sm text-muted">
        {label}
      </span>
      {available.length > 0 && (
        <div
          ref={menuRef}
          className="relative mb-3"
          onKeyDown={onMenuKeyDown}
          onBlur={(event) => {
            if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setOpen(false);
          }}
        >
          <button
            ref={triggerRef}
            id={triggerId}
            type="button"
            aria-expanded={expanded}
            aria-controls={expanded ? listId : undefined}
            aria-labelledby={`${labelId} ${triggerId}`}
            onClick={() => setOpen((value) => !value)}
            className="flex h-11 w-full items-center justify-between gap-2 rounded-lg border border-line-strong bg-surface px-3 text-sm text-fg transition-colors hover:border-subtle"
          >
            {placeholder}
            <ChevronDown
              className={`size-4 shrink-0 text-muted transition-transform ${expanded ? 'rotate-180' : ''}`}
              aria-hidden="true"
            />
          </button>
          {expanded && (
            <ul
              ref={listRef}
              id={listId}
              aria-labelledby={labelId}
              className="absolute inset-x-0 top-full z-30 mt-2 max-h-72 overflow-y-auto rounded-xl border border-line-strong bg-surface p-1.5 shadow-lg"
            >
              {available.map((item) => (
                <li key={item}>
                  <button
                    type="button"
                    onClick={() => {
                      close();
                      onAdd(item);
                    }}
                    className="group flex w-full items-center justify-between gap-2 rounded-lg px-3 py-2 text-left text-sm text-muted transition-colors hover:bg-surface-raised hover:text-fg focus-visible:bg-surface-raised focus-visible:text-fg focus-visible:outline-offset-[-2px]"
                  >
                    <span>
                      <span className="sr-only">Add </span>
                      {item}
                    </span>
                    <Plus
                      className="size-4 shrink-0 text-subtle group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
      {selected.length > 0 && (
        <ul className="flex flex-wrap gap-2" aria-label={`Selected ${label.toLowerCase()} filters`}>
          {selected.map((item) => (
            <li key={item}>
              <button
                type="button"
                aria-label={`Remove ${item}`}
                onClick={() => onRemove(item)}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent-soft px-3 py-1 text-sm text-fg transition-opacity hover:opacity-80"
              >
                {item}
                <X className="size-3.5" aria-hidden="true" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
