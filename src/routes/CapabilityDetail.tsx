import { Link, Navigate, useParams } from 'react-router-dom';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { ChartCard } from '@/components/ui/ChartCard';
import { Reveal } from '@/components/ui/Reveal';
import { MaturityRadar } from '@/components/charts/MaturityRadar';
import { ROIScenario } from '@/components/charts/ROIScenario';
import { getCapability } from '@/data/capabilities';
import { industries } from '@/data/industries';
import { caseStudies } from '@/data/caseStudies';

export default function CapabilityDetail() {
  const { slug } = useParams<{ slug: string }>();
  const capability = slug ? getCapability(slug) : undefined;

  if (!capability) return <Navigate to="/capabilities" replace />;

  const related = caseStudies.filter((cs) => capability.relatedCaseStudies.includes(cs.id));

  return (
    <>
      <Section className="pt-12">
        <Link
          to="/capabilities"
          className="text-xs font-medium uppercase tracking-wider text-ink-soft hover:text-brand dark:text-white/60"
        >
          ← All capabilities
        </Link>
        <div className="mt-4 flex items-center gap-3">
          <span
            className="inline-block h-3 w-3 rounded-full"
            style={{ background: capability.accentHex }}
            aria-hidden="true"
          />
          <p className="text-xs font-medium uppercase tracking-[0.18em] text-brand">
            Capability
          </p>
        </div>
        <h1 className="mt-2 text-4xl font-semibold tracking-tight text-ink dark:text-white sm:text-5xl">
          {capability.name}
        </h1>
        <p className="mt-3 text-lg text-ink-soft dark:text-white/70">{capability.tagline}</p>

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.4fr_1fr]">
          <Reveal>
            <p className="text-base leading-relaxed text-ink-soft dark:text-white/75">
              {capability.summary}
            </p>
            <h2 className="mt-8 text-lg font-semibold text-ink dark:text-white">Outcomes we drive</h2>
            <ul className="mt-3 space-y-2">
              {capability.outcomes.map((o) => (
                <li key={o} className="flex items-start gap-3 text-sm text-ink-soft dark:text-white/75">
                  <span className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-brand" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>

            <h2 className="mt-8 text-lg font-semibold text-ink dark:text-white">Industries where it matters most</h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {capability.relatedIndustries.map((slug) => {
                const ind = industries.find((i) => i.slug === slug);
                if (!ind) return null;
                return (
                  <Link key={slug} to={`/industries?industry=${slug}`}>
                    <Badge tone="outline">{ind.name}</Badge>
                  </Link>
                );
              })}
            </div>
          </Reveal>

          <Reveal delay={0.05}>
            <ChartCard
              title="Capability maturity profile"
              subtitle="Where engagements typically start, on a 0–100 scale"
              footnote="Illustrative average across the last 24 months of engagements."
              height={320}
            >
              <MaturityRadar data={capability.maturityDimensions} accentHex={capability.accentHex} />
            </ChartCard>
          </Reveal>
        </div>
      </Section>

      <Section
        eyebrow="Payback model"
        title="A quick way to think about ROI."
        subtitle="Move the sliders to reshape the curve. Break-even shifts as investment and savings change."
      >
        <Card className="p-6">
          <ROIScenario />
        </Card>
      </Section>

      {related.length > 0 && (
        <Section
          eyebrow="Selected work"
          title="Where this has paid off."
          subtitle="Anonymized examples from recent engagements."
        >
          <div className="grid gap-4 sm:grid-cols-2">
            {related.map((cs, idx) => (
              <Reveal key={cs.id} delay={0.04 * idx}>
                <Card className="h-full p-6">
                  <p className="text-xs font-medium uppercase tracking-wider text-ink-soft/80 dark:text-white/50">
                    {cs.clientLabel}
                  </p>
                  <h3 className="mt-1 text-base font-semibold text-ink dark:text-white">{cs.title}</h3>
                  <p className="mt-2 text-sm text-ink-soft dark:text-white/70">{cs.summary}</p>
                  <ul className="mt-4 grid grid-cols-3 gap-2 text-xs">
                    {cs.outcomeMetrics.map((m) => (
                      <li key={m.label} className="rounded-md border border-ink/10 p-2 dark:border-white/10">
                        <p className="font-semibold text-ink dark:text-white">{m.value}</p>
                        <p className="mt-0.5 text-ink-soft dark:text-white/60">{m.label}</p>
                      </li>
                    ))}
                  </ul>
                </Card>
              </Reveal>
            ))}
          </div>
        </Section>
      )}
    </>
  );
}
