import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface ChartCardProps {
  title: string;
  subtitle?: string;
  footnote?: string;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
  height?: number;
}

export function ChartCard({ title, subtitle, footnote, children, className, actions, height = 320 }: ChartCardProps) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-ink/10 dark:border-white/10 bg-paper dark:bg-night-soft p-5 shadow-card',
        className
      )}
    >
      <div className="mb-3 flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold tracking-tight text-ink dark:text-white">{title}</h3>
          {subtitle && <p className="mt-1 text-sm text-ink-soft dark:text-white/70">{subtitle}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      <div style={{ height }} className="w-full">
        {children}
      </div>
      {footnote && <p className="mt-3 text-xs text-ink-soft/80 dark:text-white/50">{footnote}</p>}
    </div>
  );
}
