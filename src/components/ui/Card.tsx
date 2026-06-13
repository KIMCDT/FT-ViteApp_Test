import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface CardProps {
  children: ReactNode;
  className?: string;
  as?: 'div' | 'article' | 'section';
  interactive?: boolean;
}

export function Card({ children, className, as = 'div', interactive = false }: CardProps) {
  const Tag = as;
  return (
    <Tag
      className={cn(
        'rounded-2xl border bg-paper text-ink shadow-card transition',
        'border-ink/10 dark:border-white/10 dark:bg-night-soft dark:text-white',
        interactive && 'hover:border-brand/60 hover:shadow-md focus-within:border-brand/60',
        className
      )}
    >
      {children}
    </Tag>
  );
}
