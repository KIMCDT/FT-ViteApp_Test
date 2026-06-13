import type { Industry } from '@/types/domain';

export const industries: Industry[] = [
  {
    slug: 'financial-services',
    name: 'Financial Services',
    blurb:
      'Banks, insurers, and asset managers contending with relentless margin pressure, capital regulation, and core-system modernization.',
    revenueSharePct: 28,
    topCapabilities: ['risk-controls', 'close-consolidation', 'treasury', 'epm'],
  },
  {
    slug: 'consumer',
    name: 'Consumer',
    blurb:
      'Retail, CPG, and hospitality leaders rebuilding finance around digital channels, omnichannel margins, and supply-chain volatility.',
    revenueSharePct: 22,
    topCapabilities: ['fpa', 'close-consolidation', 'erp-transformation', 'epm'],
  },
  {
    slug: 'energy-resources',
    name: 'Energy & Resources',
    blurb:
      'Oil & gas, utilities, mining, and renewables — capital-intensive operators navigating energy transition and joint-venture complexity.',
    revenueSharePct: 14,
    topCapabilities: ['erp-transformation', 'treasury', 'risk-controls', 'tax'],
  },
  {
    slug: 'life-sciences',
    name: 'Life Sciences & Health Care',
    blurb:
      'Pharma, med-tech, and providers balancing R&D investment cycles with patient-outcome reporting and tightening compliance.',
    revenueSharePct: 12,
    topCapabilities: ['tax', 'close-consolidation', 'erp-transformation', 'risk-controls'],
  },
  {
    slug: 'tmt',
    name: 'Tech, Media & Telecom',
    blurb:
      'High-growth tech, content, and connectivity businesses where subscription economics, royalties, and global tax footprints reshape finance.',
    revenueSharePct: 16,
    topCapabilities: ['fpa', 'epm', 'tax', 'close-consolidation'],
  },
  {
    slug: 'public-sector',
    name: 'Government & Public Services',
    blurb:
      'Federal, state, and local agencies modernizing finance to deliver outcomes for citizens — with auditability, transparency, and accountability.',
    revenueSharePct: 8,
    topCapabilities: ['erp-transformation', 'risk-controls', 'fpa', 'close-consolidation'],
  },
];

export function getIndustry(slug: string): Industry | undefined {
  return industries.find((i) => i.slug === slug);
}
