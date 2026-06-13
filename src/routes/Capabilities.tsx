import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { FilterBar } from '@/components/ui/FilterBar';
import { capabilities } from '@/data/capabilities';
import { industries } from '@/data/industries';
import { useUrlFilters } from '@/hooks/useUrlFilters';
import type { IndustrySlug } from '@/types/domain';

export default function Capabilities() {
  const { filters, toggle, clearAll, isActive } = useUrlFilters();

  const filtered = useMemo(() => {
    if (filters.industries.length === 0) return capabilities;
    return capabilities.filter((c) =>
      c.relatedIndustries.some((ind) => filters.industries.includes(ind))
    );
  }, [filters.industries]);

  return (
    <Section
      eyebrow="Capabilities"
      title="Seven ways we move the CFO scorecard."
      subtitle="Filter by industry to see which capabilities anchor the work in your sector."
    >
      <div className="grid gap-10 lg:grid-cols-[260px_1fr]">
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <FilterBar
            isActive={isActive}
            onClear={clearAll}
            groups={[
              {
                key: 'industry',
                label: 'Industry',
                selected: filters.industries,
                onToggle: (v) => toggle('industries', v),
                options: industries.map((i) => ({ value: i.slug, label: i.name })),
              },
            ]}
          />
        </aside>

        <div className="grid gap-4 sm:grid-cols-2">
          {filtered.length === 0 && (
            <p className="text-sm text-ink-soft dark:text-white/60">
              No capabilities match the selected filters.
            </p>
          )}
          {filtered.map((cap, idx) => (
            <Reveal key={cap.slug} delay={0.04 * idx}>
              <Card interactive className="h-full">
                <Link
                  to={`/capabilities/${cap.slug}`}
                  className="block h-full rounded-2xl p-6 focus:outline-none focus-visible:ring-2 focus-visible:ring-brand"
                >
                  <div className="mb-3 flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ background: cap.accentHex }}
                      aria-hidden="true"
                    />
                    <Badge tone="soft">{cap.outcomes.length} outcomes</Badge>
                  </div>
                  <h3 className="text-lg font-semibold tracking-tight text-ink dark:text-white">{cap.name}</h3>
                  <p className="mt-1 text-sm font-medium text-ink-soft dark:text-white/70">{cap.tagline}</p>
                  <p className="mt-4 text-sm text-ink-soft dark:text-white/60 line-clamp-3">{cap.summary}</p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cap.relatedIndustries.slice(0, 4).map((slug: IndustrySlug) => {
                      const ind = industries.find((i) => i.slug === slug);
                      if (!ind) return null;
                      return (
                        <Badge key={slug} tone="outline">
                          {ind.name}
                        </Badge>
                      );
                    })}
                  </div>
                </Link>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
