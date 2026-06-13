import { Link } from 'react-router-dom';
import { Section } from '@/components/ui/Section';

export default function NotFound() {
  return (
    <Section className="text-center">
      <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">404</p>
      <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-5xl">
        That route doesn't exist.
      </h1>
      <p className="mt-3 text-base text-ink-soft dark:text-white/70">
        Try one of the entry points below.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          to="/"
          className="inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-ink"
        >
          Home
        </Link>
        <Link
          to="/capabilities"
          className="inline-flex h-11 items-center rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink dark:border-white/15 dark:text-white"
        >
          Capabilities
        </Link>
      </div>
    </Section>
  );
}
