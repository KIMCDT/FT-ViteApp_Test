import type { Capability } from '@/types/domain';

export const capabilities: Capability[] = [
  {
    slug: 'close-consolidation',
    name: 'Close & Consolidation',
    tagline: 'Compress the close. Increase confidence in the numbers.',
    summary:
      'We help finance organizations move from a 10–15 day close to a continuous close: automating account reconciliations, intercompany matching, and consolidation journals while strengthening controls. The result is faster reporting, fewer manual adjustments, and a far easier audit.',
    outcomes: [
      'Reduce close cycle time by 40–60%',
      'Cut manual journal entries by 70%+',
      'Tighten SOX evidence with automated controls',
      'Free 20–30% of accountant capacity for analysis',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 78 },
      { dim: 'Standardization', score: 65 },
      { dim: 'Controls', score: 82 },
      { dim: 'Analytics', score: 58 },
      { dim: 'Org. Readiness', score: 70 },
    ],
    relatedIndustries: ['consumer', 'life-sciences', 'tmt', 'financial-services'],
    relatedCaseStudies: ['cs-cpg-close', 'cs-bank-recon'],
    accentHex: '#86BC25',
  },
  {
    slug: 'fpa',
    name: 'FP&A Modernization',
    tagline: 'Plan continuously. Forecast with conviction.',
    summary:
      'Move from spreadsheet-bound annual plans to a connected planning model: driver-based forecasts, rolling outlooks, scenario libraries, and self-service variance analytics. Finance becomes a partner in shaping commercial decisions, not just reporting them.',
    outcomes: [
      'Shrink planning cycle from months to weeks',
      'Drive forecast accuracy improvements of 15–25%',
      'Cut variance-explanation effort by half',
      'Empower business partners with self-serve dashboards',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 62 },
      { dim: 'Standardization', score: 55 },
      { dim: 'Controls', score: 60 },
      { dim: 'Analytics', score: 88 },
      { dim: 'Org. Readiness', score: 74 },
    ],
    relatedIndustries: ['consumer', 'tmt', 'financial-services', 'life-sciences'],
    relatedCaseStudies: ['cs-retail-fpa', 'cs-tmt-scenarios'],
    accentHex: '#43B02A',
  },
  {
    slug: 'treasury',
    name: 'Treasury & Cash',
    tagline: 'Real-time visibility. Disciplined liquidity.',
    summary:
      'Centralize cash positioning, automate bank connectivity, and modernize FX/risk hedging. We design treasury operating models — from in-house banks to payment factories — that give CFOs trustworthy daily visibility into global cash.',
    outcomes: [
      'Achieve same-day global cash visibility',
      'Reduce idle cash by 10–20%',
      'Standardize FX hedging policy across entities',
      'Cut bank fees through rationalized banking footprint',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 70 },
      { dim: 'Standardization', score: 72 },
      { dim: 'Controls', score: 80 },
      { dim: 'Analytics', score: 64 },
      { dim: 'Org. Readiness', score: 58 },
    ],
    relatedIndustries: ['financial-services', 'energy-resources', 'consumer'],
    relatedCaseStudies: ['cs-energy-cash'],
    accentHex: '#0076A8',
  },
  {
    slug: 'tax',
    name: 'Tax Transformation',
    tagline: 'A modern tax function for a global, digital era.',
    summary:
      'From e-invoicing readiness to Pillar Two compliance and indirect-tax engine implementations — we help tax leaders modernize technology, data, and operating models, turning a compliance function into a strategic risk-and-planning capability.',
    outcomes: [
      'Pillar Two readiness with reusable data foundations',
      'Automated indirect-tax determination across jurisdictions',
      'Real-time e-invoicing compliance in mandate countries',
      'Consolidated tax data lake for provision and planning',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 55 },
      { dim: 'Standardization', score: 68 },
      { dim: 'Controls', score: 78 },
      { dim: 'Analytics', score: 52 },
      { dim: 'Org. Readiness', score: 60 },
    ],
    relatedIndustries: ['consumer', 'life-sciences', 'tmt', 'energy-resources'],
    relatedCaseStudies: ['cs-pharma-tax'],
    accentHex: '#5D2E8C',
  },
  {
    slug: 'erp-transformation',
    name: 'ERP & Finance Technology',
    tagline: 'Re-platform finance. Avoid the customization trap.',
    summary:
      'SAP S/4HANA, Oracle Fusion, Workday Financials — we lead end-to-end ERP transformations grounded in a clean-core philosophy. Our delivery model blends industry templates, accelerators, and an unambiguous focus on business outcomes over technical re-implementation.',
    outcomes: [
      'Deliver on a fixed envelope using accelerator-led design',
      'Adopt clean-core to keep future upgrades cheap',
      'Embed analytics and AI from day one, not as an afterthought',
      'Reduce TCO of the finance technology stack by 25%+',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 60 },
      { dim: 'Standardization', score: 90 },
      { dim: 'Controls', score: 72 },
      { dim: 'Analytics', score: 78 },
      { dim: 'Org. Readiness', score: 65 },
    ],
    relatedIndustries: ['consumer', 'energy-resources', 'life-sciences', 'public-sector', 'tmt'],
    relatedCaseStudies: ['cs-energy-erp', 'cs-public-erp'],
    accentHex: '#E03C31',
  },
  {
    slug: 'epm',
    name: 'Enterprise Performance Management',
    tagline: 'Connect strategy to execution with one source of truth.',
    summary:
      'Stand up integrated EPM platforms — Oracle EPM, OneStream, Anaplan — for planning, consolidation, profitability, and reporting. We tie EPM to ERP and downstream analytics so finance can answer leadership questions with one set of numbers.',
    outcomes: [
      'Unify planning, consolidation, and reporting on one platform',
      'Improve allocations transparency with driver-based costing',
      'Cut spreadsheet sprawl by 60–80%',
      'Stand up board-ready reporting in days, not weeks',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 72 },
      { dim: 'Standardization', score: 80 },
      { dim: 'Controls', score: 68 },
      { dim: 'Analytics', score: 84 },
      { dim: 'Org. Readiness', score: 62 },
    ],
    relatedIndustries: ['consumer', 'tmt', 'financial-services', 'life-sciences'],
    relatedCaseStudies: ['cs-retail-fpa', 'cs-bank-recon'],
    accentHex: '#00A3E0',
  },
  {
    slug: 'risk-controls',
    name: 'Finance Risk & Controls',
    tagline: 'Continuous controls. Less audit pain, more assurance.',
    summary:
      'Re-imagine the SOX program with control rationalization, automation, and continuous monitoring. We help internal audit and finance partner on a single control framework that gives the board confidence without choking the business.',
    outcomes: [
      'Rationalize redundant controls by 30%+',
      'Move from sample-based testing to continuous monitoring',
      'Embed segregation-of-duties checks into ERP',
      'Reduce external audit hours through reliance-ready evidence',
    ],
    maturityDimensions: [
      { dim: 'Automation', score: 68 },
      { dim: 'Standardization', score: 76 },
      { dim: 'Controls', score: 92 },
      { dim: 'Analytics', score: 60 },
      { dim: 'Org. Readiness', score: 70 },
    ],
    relatedIndustries: ['financial-services', 'life-sciences', 'energy-resources', 'public-sector'],
    relatedCaseStudies: ['cs-pharma-tax', 'cs-public-erp'],
    accentHex: '#FFCD00',
  },
];

export function getCapability(slug: string): Capability | undefined {
  return capabilities.find((c) => c.slug === slug);
}
