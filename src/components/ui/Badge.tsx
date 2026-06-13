import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface BadgeProps {
  children: ReactNode;
  tone?: 'neutral' | 'brand' | 'soft' | 'outline';
  className?: string;
  active?: boolean;
  onClick?: () => void;
  as?: 'span' | 'button';
}

const TONES = {
  neutral: 'bg-ink/5 text-ink dark:bg-white/10 dark:text-white',
  brand: 'bg-brand/15 text-brand-deep dark:text-brand',
  soft: 'bg-paper-dim text-ink-soft dark:bg-night-line dark:text-white/80',
  outline: 'border border-ink/10 text-ink dark:border-white/15 dark:text-white',
} as const;

export function Badge({ children, tone = 'soft', className, active, onClick, as }: BadgeProps) {
  const Tag = (as ?? (onClick ? 'button' : 'span')) as 'span' | 'button';
  return (
    <Tag
      onClick={onClick}
      type={Tag === 'button' ? 'button' : undefined}
      className={cn(
        'inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium leading-none whitespace-nowrap transition',
        TONES[tone],
        onClick && 'cursor-pointer hover:border-brand/60 hover:text-brand focus:outline-none focus-visible:ring-2 focus-visible:ring-brand',
        active && 'ring-2 ring-brand ring-offset-2 ring-offset-paper dark:ring-offset-night',
        className
      )}
    >
      {children}
    </Tag>
  );
}
