import { Link } from 'react-router-dom';
import { cn } from '@/lib/cn';

interface WordmarkProps {
  className?: string;
  showTagline?: boolean;
}

export function Wordmark({ className, showTagline = true }: WordmarkProps) {
  return (
    <Link to="/" className={cn('group flex items-baseline gap-2 select-none', className)}>
      <span className="text-2xl font-semibold tracking-tight text-ink dark:text-white">
        Deloitte
        <span className="text-brand">.</span>
      </span>
      {showTagline && (
        <span className="hidden sm:inline text-xs uppercase tracking-[0.18em] text-ink-soft/70 dark:text-white/50">
          Finance Transformation
        </span>
      )}
    </Link>
  );
}
