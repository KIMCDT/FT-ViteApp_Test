import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { MetricTile } from '@/components/ui/MetricTile';
import { ChartCard } from '@/components/ui/ChartCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { CapabilityMixBar } from '@/components/charts/CapabilityMixBar';
import { heroMetrics } from '@/data/metrics';
import { capabilities } from '@/data/capabilities';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export default function Home() {
  const reduce = usePrefersReducedMotion();
  const featured = capabilities.slice(0, 3);

  return (
    <>
      <Section className="pt-14 sm:pt-20">
        <div className="grid items-start gap-12 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-brand"
            >
              Finance Transformation • Practice Overview
            </motion.p>
            <motion.h1
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.05 }}
              className="text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-5xl"
            >
              Finance Transformation, <span className="text-brand">end&nbsp;to&nbsp;end</span>.
            </motion.h1>
            <motion.p
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="mt-4 max-w-2xl text-lg text-ink-soft dark:text-white/70"
            >
              We help CFOs rebuild finance around modern platforms, sharper analytics, and better operating models —
              shrinking the close, sharpening forecasts, and turning compliance from a tax on speed into a foundation for it.
            </motion.p>
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.15 }}
              className="mt-7 flex flex-wrap gap-3"
            >
              <Link
                to="/capabilities"
                className="inline-flex h-11 items-center rounded-full bg-brand px-5 text-sm font-semibold text-ink shadow-card transition hover:brightness-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-paper dark:focus-visible:ring-offset-night"
              >
                Explore capabilities
                <span aria-hidden="true" className="ml-1.5">→</span>
              </Link>
              <Link
                to="/case-studies"
                className="inline-flex h-11 items-center rounded-full border border-ink/15 px-5 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand dark:border-white/15 dark:text-white dark:hover:border-brand dark:hover:text-brand"
              >
                See case studies
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {heroMetrics.map((m, idx) => (
              <Reveal key={m.label} delay={0.05 * idx}>
                <MetricTile label={m.label} value={m.value} unit={m.unit} delta={m.delta} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <Section
        eyebrow="Where we spend our time"
        title="A balanced book of work across capabilities and industries."
        subtitle="Engagement mix over the last 24 months, by industry. Hover the bars for the capability split."
      >
        <ChartCard
          title="Capability mix by industry"
          subtitle="Share of engagement hours — last 24 months (illustrative)"
          footnote="Source: internal practice telemetry. Figures are illustrative."
          height={360}
        >
          <CapabilityMixBar />
        </ChartCard>
      </Section>

      <Section
        eyebrow="Capabilities"
        title="Start with the work that moves the CFO scorecard."
        subtitle="Seven core capabilities — each grounded in measurable outcomes."
      >
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((cap, idx) => (
            <Reveal key={cap.slug} delay={0.05 * idx}>
              <Card interactive className="h-full">
                <Link to={`/capabilities/${cap.slug}`} className="block h-full p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand rounded-2xl">
                  <div className="mb-2 flex items-center gap-2">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: cap.accentHex }} aria-hidden="true" />
                    <Badge tone="soft">{cap.outcomes.length} outcomes</Badge>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-white">{cap.name}</h3>
                  <p className="mt-1 text-sm text-ink-soft dark:text-white/70">{cap.tagline}</p>
                  <p className="mt-4 text-sm font-medium text-brand-deep dark:text-brand">
                    See details <span aria-hidden="true">→</span>
                  </p>
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
        <div className="mt-6">
          <Link to="/capabilities" className="text-sm font-semibold text-brand-deep underline-offset-4 hover:underline dark:text-brand">
            View all 7 capabilities →
          </Link>
        </div>
      </Section>

      <Section
        eyebrow="Why a real React build"
        title="This page is also a tech demo."
        subtitle="A static HTML file couldn't do these things. Each is wired into the live app."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FeatureCallout
            label="Lazy-loaded routes"
            body="Every page below the Home route is split into its own bundle. Open DevTools → Network → JS to see new chunks load only when you navigate."
          />
          <FeatureCallout
            label="URL-driven filters"
            body="Visit Case Studies and toggle filters — the URL updates as you go. Copy any link to share a pre-filtered view."
          />
          <FeatureCallout
            label="Interactive charts"
            body="On Industries, click a pie slice to filter the adjacent trend chart. Each capability page has a slider-driven payback model."
          />
          <FeatureCallout
            label="Realtime form validation"
            body="The Contact form validates field-by-field as you type using Zod schemas, with accessible inline error messages."
          />
        </div>
      </Section>
    </>
  );
}

function FeatureCallout({ label, body }: { label: string; body: string }) {
  return (
    <Card className="p-5">
      <p className="text-xs font-medium uppercase tracking-wider text-brand">{label}</p>
      <p className="mt-2 text-sm text-ink-soft dark:text-white/70">{body}</p>
    </Card>
  );
}
