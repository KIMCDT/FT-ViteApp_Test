import type { ReactNode } from 'react';
import { cn } from '@/lib/cn';

interface SectionProps {
  children: ReactNode;
  className?: string;
  eyebrow?: string;
  title?: string;
  subtitle?: string;
  id?: string;
}

export function Section({ children, className, eyebrow, title, subtitle, id }: SectionProps) {
  const hasHeader = eyebrow || title || subtitle;
  return (
    <section id={id} className={cn('mx-auto w-full max-w-6xl px-5 py-12 sm:py-16', className)}>
      {hasHeader && (
        <header className="mb-8 max-w-3xl">
          {eyebrow && (
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-brand">{eyebrow}</p>
          )}
          {title && (
            <h2 className="text-3xl font-semibold tracking-tight text-ink dark:text-white sm:text-4xl">
              {title}
            </h2>
          )}
          {subtitle && (
            <p className="mt-3 text-base text-ink-soft dark:text-white/70">{subtitle}</p>
          )}
        </header>
      )}
      {children}
    </section>
  );
}
