import { Badge } from './Badge';
import { cn } from '@/lib/cn';

export interface FacetOption {
  value: string;
  label: string;
}

export interface FacetGroup {
  key: string;
  label: string;
  options: FacetOption[];
  selected: string[];
  onToggle: (value: string) => void;
}

interface FilterBarProps {
  groups: FacetGroup[];
  onClear?: () => void;
  isActive?: boolean;
  className?: string;
}

export function FilterBar({ groups, onClear, isActive, className }: FilterBarProps) {
  return (
    <div className={cn('flex flex-col gap-4', className)}>
      {groups.map((group) => (
        <div key={group.key}>
          <p className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-soft/80 dark:text-white/50">
            {group.label}
          </p>
          <div className="flex flex-wrap gap-2">
            {group.options.map((opt) => {
              const active = group.selected.includes(opt.value);
              return (
                <Badge
                  key={opt.value}
                  tone={active ? 'brand' : 'outline'}
                  onClick={() => group.onToggle(opt.value)}
                  className={cn('h-7', active && 'ring-1 ring-brand ring-offset-0')}
                >
                  {opt.label}
                </Badge>
              );
            })}
          </div>
        </div>
      ))}
      {isActive && onClear && (
        <button
          type="button"
          onClick={onClear}
          className="self-start text-xs font-medium text-ink-soft underline-offset-4 hover:text-brand hover:underline dark:text-white/60"
        >
          Clear filters
        </button>
      )}
    </div>
  );
}
