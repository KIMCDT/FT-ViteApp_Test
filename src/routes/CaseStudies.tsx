import { useMemo } from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Reveal } from '@/components/ui/Reveal';
import { FilterBar } from '@/components/ui/FilterBar';
import { SearchInput } from '@/components/ui/SearchInput';
import { caseStudies } from '@/data/caseStudies';
import { industries } from '@/data/industries';
import { capabilities } from '@/data/capabilities';
import { useUrlFilters } from '@/hooks/useUrlFilters';

const REGIONS: { value: 'NA' | 'EMEA' | 'APAC' | 'LATAM'; label: string }[] = [
  { value: 'NA', label: 'North America' },
  { value: 'EMEA', label: 'EMEA' },
  { value: 'APAC', label: 'APAC' },
  { value: 'LATAM', label: 'LATAM' },
];

export default function CaseStudies() {
  const { filters, toggle, setSearch, clearAll, isActive } = useUrlFilters();

  const filtered = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return caseStudies.filter((cs) => {
      if (filters.industries.length > 0 && !filters.industries.includes(cs.industry)) return false;
      if (filters.capabilities.length > 0 && !cs.capabilities.some((c) => filters.capabilities.includes(c))) return false;
      if (filters.regions.length > 0 && !filters.regions.includes(cs.region)) return false;
      if (q.length > 0) {
        const hay = `${cs.title} ${cs.clientLabel} ${cs.summary}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [filters]);

  return (
    <Section
      eyebrow="Case studies"
      title="Selected work, anonymized."
      subtitle="Filter by industry, capability, or region. The URL updates as you go — copy it to share a pre-filtered view."
    >
      <div className="mb-6">
        <SearchInput
          value={filters.q}
          onChange={setSearch}
          placeholder="Search title, client, or summary…"
          className="max-w-md"
        />
      </div>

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
              {
                key: 'capability',
                label: 'Capability',
                selected: filters.capabilities,
                onToggle: (v) => toggle('capabilities', v),
                options: capabilities.map((c) => ({ value: c.slug, label: c.name })),
              },
              {
                key: 'region',
                label: 'Region',
                selected: filters.regions,
                onToggle: (v) => toggle('regions', v),
                options: REGIONS,
              },
            ]}
          />
          <p className="mt-6 text-xs text-ink-soft/80 dark:text-white/50">
            {filtered.length} of {caseStudies.length} case studies shown.
          </p>
        </aside>

        <div className="grid gap-4">
          {filtered.length === 0 && (
            <Card className="p-6">
              <p className="text-sm text-ink-soft dark:text-white/70">
                No case studies match those filters. Try clearing one or two.
              </p>
            </Card>
          )}
          {filtered.map((cs, idx) => {
            const industry = industries.find((i) => i.slug === cs.industry);
            return (
              <Reveal key={cs.id} delay={0.03 * idx}>
                <Card className="p-6">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    {industry && <Badge tone="brand">{industry.name}</Badge>}
                    <Badge tone="soft">{cs.region}</Badge>
                  </div>
                  <h3 className="text-lg font-semibold text-ink dark:text-white">{cs.title}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wider text-ink-soft/80 dark:text-white/50">
                    {cs.clientLabel}
                  </p>
                  <p className="mt-3 text-sm text-ink-soft dark:text-white/70">{cs.summary}</p>
                  <div className="mt-4 grid grid-cols-3 gap-2">
                    {cs.outcomeMetrics.map((m) => (
                      <div key={m.label} className="rounded-md border border-ink/10 p-2 text-xs dark:border-white/10">
                        <p className="font-semibold text-ink dark:text-white">{m.value}</p>
                        <p className="mt-0.5 text-ink-soft dark:text-white/60">{m.label}</p>
                      </div>
                    ))}
                  </div>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {cs.capabilities.map((slug) => {
                      const cap = capabilities.find((c) => c.slug === slug);
                      if (!cap) return null;
                      return (
                        <Badge key={slug} tone="outline">
                          {cap.name}
                        </Badge>
                      );
                    })}
                  </div>
                </Card>
              </Reveal>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
