import { Section } from '@/components/ui/Section';
import { ChartCard } from '@/components/ui/ChartCard';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { IndustrySplitPie } from '@/components/charts/IndustrySplitPie';
import { TrendArea } from '@/components/charts/TrendArea';
import { industries } from '@/data/industries';
import { capabilities } from '@/data/capabilities';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import { Reveal } from '@/components/ui/Reveal';
import { Link } from 'react-router-dom';

export default function Industries() {
  const { filters, toggle, clearAll, isActive } = useUrlFilters();
  const focused = filters.industries;

  const visibleIndustries = focused.length === 0
    ? industries
    : industries.filter((i) => focused.includes(i.slug));

  return (
    <>
      <Section
        eyebrow="Industries"
        title="Six sectors, one operating model — adapted."
        subtitle="Click a pie slice to focus the trend chart and the cards below."
      >
        <div className="grid gap-6 lg:grid-cols-2">
          <ChartCard
            title="Engagement revenue mix"
            subtitle="Share of practice revenue, by industry"
            footnote="Click a slice to filter. Click again to clear."
            actions={
              isActive ? (
                <button
                  type="button"
                  onClick={clearAll}
                  className="text-xs font-medium text-ink-soft hover:text-brand dark:text-white/70"
                >
                  Clear filter
                </button>
              ) : null
            }
            height={360}
          >
            <IndustrySplitPie
              selected={focused}
              onSliceClick={(slug) => toggle('industries', slug)}
            />
          </ChartCard>

          <ChartCard
            title="Cloud finance adoption"
            subtitle="% of in-scope finance workloads on cloud platforms"
            footnote={focused.length === 0 ? 'Showing all industries.' : `Filtered to: ${focused.length} industr${focused.length === 1 ? 'y' : 'ies'}.`}
            height={360}
          >
            <TrendArea selectedIndustries={focused} />
          </ChartCard>
        </div>
      </Section>

      <Section
        title={focused.length === 0 ? 'How we engage by industry' : 'In focus'}
        subtitle={
          focused.length === 0
            ? 'Each sector has its own scorecard. The capability mix shifts to match.'
            : 'The cards below reflect the industries you focused on above.'
        }
      >
        <div className="grid gap-4 md:grid-cols-2">
          {visibleIndustries.map((ind, idx) => (
            <Reveal key={ind.slug} delay={0.04 * idx}>
              <Card className="h-full p-6">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-semibold text-ink dark:text-white">{ind.name}</h3>
                  <p className="text-xs font-medium text-ink-soft dark:text-white/60">
                    {ind.revenueSharePct}% of mix
                  </p>
                </div>
                <p className="mt-2 text-sm text-ink-soft dark:text-white/70">{ind.blurb}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {ind.topCapabilities.map((slug) => {
                    const cap = capabilities.find((c) => c.slug === slug);
                    if (!cap) return null;
                    return (
                      <Link key={slug} to={`/capabilities/${slug}`}>
                        <Badge tone="outline">{cap.name}</Badge>
                      </Link>
                    );
                  })}
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Section>
    </>
  );
}
