import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { motion, AnimatePresence } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { contactSchema, type ContactInput } from '@/lib/validation';
import { capabilities } from '@/data/capabilities';
import { cn } from '@/lib/cn';

const INPUT_BASE =
  'mt-1 block w-full rounded-md border border-ink/15 bg-paper px-3 py-2 text-sm text-ink shadow-sm transition focus:border-brand focus:outline-none focus:ring-2 focus:ring-brand/30 dark:border-white/15 dark:bg-night-soft dark:text-white';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid, touchedFields },
    reset,
  } = useForm<ContactInput>({
    resolver: zodResolver(contactSchema),
    mode: 'onTouched',
    defaultValues: { interest: 'general' },
  });

  const onSubmit = async (data: ContactInput) => {
    await new Promise((r) => setTimeout(r, 700));
    // Demo only — no network call.
    void data;
    setSubmitted(true);
    reset({ interest: 'general' });
  };

  return (
    <Section
      eyebrow="Contact"
      title="Start a conversation."
      subtitle="This is a tech demo. Submissions are not sent anywhere — they just show the form working."
    >
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Card className="p-6">
          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="flex h-full flex-col items-start gap-4"
                role="status"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-brand/20 text-brand-deep dark:text-brand">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </div>
                <div>
                  <p className="text-lg font-semibold text-ink dark:text-white">Thanks — message recorded (in spirit).</p>
                  <p className="mt-1 text-sm text-ink-soft dark:text-white/70">
                    This form is for demonstration only. No data was transmitted.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="inline-flex h-10 items-center rounded-full bg-brand px-4 text-sm font-semibold text-ink transition hover:brightness-95"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="grid gap-4"
              >
                <Field label="Your name" error={errors.name?.message} touched={touchedFields.name}>
                  <input className={INPUT_BASE} autoComplete="name" {...register('name')} />
                </Field>
                <Field label="Work email" error={errors.email?.message} touched={touchedFields.email}>
                  <input type="email" className={INPUT_BASE} autoComplete="email" {...register('email')} />
                </Field>
                <div className="grid gap-4 sm:grid-cols-2">
                  <Field label="Company" error={errors.company?.message} touched={touchedFields.company}>
                    <input className={INPUT_BASE} autoComplete="organization" {...register('company')} />
                  </Field>
                  <Field label="Role (optional)" error={errors.role?.message} touched={touchedFields.role}>
                    <input className={INPUT_BASE} autoComplete="organization-title" {...register('role')} />
                  </Field>
                </div>
                <Field label="Area of interest" error={errors.interest?.message} touched={touchedFields.interest}>
                  <select className={INPUT_BASE} {...register('interest')}>
                    <option value="general">General — explore broadly</option>
                    {capabilities.map((c) => (
                      <option key={c.slug} value={c.slug}>{c.name}</option>
                    ))}
                  </select>
                </Field>
                <Field label="What's on your mind?" error={errors.message?.message} touched={touchedFields.message}>
                  <textarea
                    rows={5}
                    className={cn(INPUT_BASE, 'resize-y min-h-[120px]')}
                    {...register('message')}
                  />
                </Field>

                <label className="flex items-start gap-2 text-sm text-ink-soft dark:text-white/70">
                  <input type="checkbox" className="mt-1 accent-brand" {...register('consent')} />
                  <span>
                    I understand this is a tech demo and that submitting won't actually send anything.
                  </span>
                </label>
                {errors.consent?.message && (
                  <p className="-mt-2 text-xs text-red-600 dark:text-red-400">{errors.consent.message}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting || !isValid}
                  className={cn(
                    'mt-2 inline-flex h-11 items-center justify-center rounded-full px-5 text-sm font-semibold transition',
                    'bg-brand text-ink shadow-card hover:brightness-95',
                    'disabled:cursor-not-allowed disabled:opacity-50'
                  )}
                >
                  {isSubmitting ? 'Sending…' : 'Send message'}
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </Card>

        <div>
          <h2 className="text-lg font-semibold text-ink dark:text-white">What this form demonstrates</h2>
          <ul className="mt-3 space-y-3 text-sm text-ink-soft dark:text-white/70">
            <li>
              <strong className="text-ink dark:text-white">Schema-first validation.</strong> Rules live in a Zod schema (
              <code className="rounded bg-ink/5 px-1 py-0.5 text-xs dark:bg-white/10">src/lib/validation.ts</code>) — the form derives its types and error messages from it.
            </li>
            <li>
              <strong className="text-ink dark:text-white">Touched-only errors.</strong> Errors surface only after you've interacted with a field, so the form doesn't yell at you before you've started typing.
            </li>
            <li>
              <strong className="text-ink dark:text-white">Submit gating.</strong> The submit button stays disabled until the schema is satisfied.
            </li>
            <li>
              <strong className="text-ink dark:text-white">Faked async.</strong> A 700ms delay simulates a network round-trip, then a success state appears.
            </li>
          </ul>
        </div>
      </div>
    </Section>
  );
}

function Field({
  label,
  error,
  touched,
  children,
}: {
  label: string;
  error?: string;
  touched?: boolean;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-ink dark:text-white">{label}</span>
      {children}
      {touched && error && (
        <span className="mt-1 block text-xs text-red-600 dark:text-red-400">{error}</span>
      )}
    </label>
  );
}
