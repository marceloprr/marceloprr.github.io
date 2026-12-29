import type { TechnologyGroup } from '../../types/project';
import { TagList } from '../ui/TagList';

export function ProjectTechnologyStack({ groups }: { groups: TechnologyGroup[] }) {
  return (
    <ul className="grid gap-4 md:grid-cols-2">
      {groups.map((group) => (
        <li key={group.category} className="card p-5">
          <h3 className="font-semibold tracking-tight">{group.category}</h3>
          <div className="mt-4">
            <TagList items={group.items} label={`${group.category} technologies`} />
          </div>
        </li>
      ))}
    </ul>
  );
}
