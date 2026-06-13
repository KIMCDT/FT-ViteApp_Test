import type { CapabilitySlug, IndustrySlug } from '@/types/domain';
import { industries } from './industries';
import { capabilities } from './capabilities';

// Capability mix — stacked bar: rows are industries, stacks are capabilities (share of engagements).
export interface CapabilityMixRow {
  industry: string;
  industrySlug: IndustrySlug;
  [capabilityName: string]: string | number;
}

const RAW_MIX: Record<IndustrySlug, Partial<Record<CapabilitySlug, number>>> = {
  'financial-services': { 'risk-controls': 30, 'close-consolidation': 24, treasury: 20, epm: 14, fpa: 12 },
  consumer: { fpa: 24, 'close-consolidation': 22, epm: 18, 'erp-transformation': 18, tax: 10, 'risk-controls': 8 },
  'energy-resources': { 'erp-transformation': 28, treasury: 22, 'risk-controls': 18, tax: 16, 'close-consolidation': 16 },
  'life-sciences': { tax: 26, 'close-consolidation': 22, 'erp-transformation': 20, 'risk-controls': 18, epm: 14 },
  tmt: { fpa: 30, epm: 22, tax: 18, 'close-consolidation': 18, 'erp-transformation': 12 },
  'public-sector': { 'erp-transformation': 36, 'risk-controls': 26, fpa: 18, 'close-consolidation': 20 },
};

export function buildCapabilityMix(): CapabilityMixRow[] {
  return industries.map((ind) => {
    const row: CapabilityMixRow = { industry: ind.name, industrySlug: ind.slug };
    const mix = RAW_MIX[ind.slug] ?? {};
    for (const cap of capabilities) {
      row[cap.name] = mix[cap.slug] ?? 0;
    }
    return row;
  });
}

// Pie data — revenue share by industry
export interface IndustryPieRow {
  name: string;
  slug: IndustrySlug;
  value: number;
}

export const industryPieData: IndustryPieRow[] = industries.map((i) => ({
  name: i.name,
  slug: i.slug,
  value: i.revenueSharePct,
}));

// Trend area — adoption of cloud finance platforms over time, per industry
export interface TrendPoint {
  year: number;
  [industryName: string]: number;
}

export function buildTrend(): TrendPoint[] {
  const years = [2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026];
  // Start curves per industry, with monotonic-ish growth
  const baselines: Record<IndustrySlug, [number, number]> = {
    'financial-services': [22, 78],
    consumer: [30, 84],
    'energy-resources': [12, 58],
    'life-sciences': [18, 72],
    tmt: [42, 92],
    'public-sector': [8, 46],
  };

  return years.map((year, i) => {
    const t = i / (years.length - 1);
    const point: TrendPoint = { year };
    for (const ind of industries) {
      const [start, end] = baselines[ind.slug];
      const eased = start + (end - start) * (1 - Math.pow(1 - t, 1.6));
      // Add small per-industry variance so lines don't look identical.
      const wobble = Math.sin((i + ind.slug.length) * 0.7) * 1.5;
      point[ind.name] = Math.round(eased + wobble);
    }
    return point;
  });
}
