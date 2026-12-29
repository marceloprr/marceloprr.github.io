import { X } from 'lucide-react';
import { useId, useState } from 'react';

interface FilterSelectProps {
  label: string;
  placeholder: string;
  items: string[];
  selected: string[];
  onAdd: (item: string) => void;
  onRemove: (item: string) => void;
}

export function FilterSelect({ label, placeholder, items, selected, onAdd, onRemove }: FilterSelectProps) {
  const selectId = useId();
  const [pending, setPending] = useState('');
  const available = items.filter((item) => !selected.includes(item));
  const pendingValue = available.includes(pending) ? pending : '';

  const addPending = () => {
    if (!pendingValue) return;
    onAdd(pendingValue);
    setPending('');
  };

  return (
    <div>
      <label htmlFor={selectId} className="mb-2 block text-sm text-muted">
        {label}
      </label>
      <div className="flex gap-2">
        <select
          id={selectId}
          value={pendingValue}
          onChange={(event) => setPending(event.target.value)}
          className="h-11 min-w-0 flex-1 rounded-lg border border-line-strong bg-surface px-3 text-sm text-fg"
        >
          <option value="">{placeholder}</option>
          {available.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
        <button
          type="button"
          onClick={addPending}
          disabled={!pendingValue}
          className="h-11 shrink-0 rounded-lg bg-fg px-4 text-sm font-medium text-bg disabled:cursor-not-allowed disabled:opacity-40"
        >
          Add
        </button>
      </div>
      {selected.length > 0 && (
        <ul className="mt-3 flex flex-wrap gap-2" aria-label={`Selected ${label.toLowerCase()} filters`}>
          {selected.map((item) => (
            <li key={item}>
              <button
                type="button"
                onClick={() => onRemove(item)}
                className="inline-flex items-center gap-1.5 rounded-full border border-accent bg-accent-soft px-3 py-1 text-sm text-fg"
              >
                {item}
                <X className="size-3.5" aria-hidden="true" />
                <span className="sr-only">Remove {item}</span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
