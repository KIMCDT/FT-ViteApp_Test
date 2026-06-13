const STACK = [
  'React 18',
  'TypeScript',
  'Vite 6',
  'Tailwind v4',
  'React Router',
  'Recharts',
  'Framer Motion',
  'React Hook Form + Zod',
];

export function Footer() {
  return (
    <footer className="mt-16 border-t border-ink/10 dark:border-white/10 bg-paper-dim/60 dark:bg-night-soft/40">
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <div className="grid gap-8 sm:grid-cols-2">
          <div>
            <p className="text-sm font-semibold text-ink dark:text-white">
              Deloitte<span className="text-brand">.</span>
              <span className="ml-2 text-xs font-medium uppercase tracking-[0.18em] text-ink-soft/80 dark:text-white/50">
                Finance Transformation
              </span>
            </p>
            <p className="mt-3 max-w-md text-sm text-ink-soft dark:text-white/60">
              Independent personal tech demo. Not an official Deloitte communication.
              Content is illustrative; metrics and case studies are fictional.
            </p>
          </div>
          <div>
            <p className="mb-2 text-xs font-medium uppercase tracking-wider text-ink-soft/80 dark:text-white/50">
              Built with
            </p>
            <ul className="flex flex-wrap gap-1.5">
              {STACK.map((s) => (
                <li
                  key={s}
                  className="rounded-full border border-ink/10 px-2.5 py-1 text-xs font-medium text-ink-soft dark:border-white/10 dark:text-white/70"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-8 text-xs text-ink-soft/60 dark:text-white/40">
          © {new Date().getFullYear()} — Personal project. All trademarks are property of their respective owners.
        </p>
      </div>
    </footer>
  );
}
