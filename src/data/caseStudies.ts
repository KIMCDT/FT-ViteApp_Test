import type { CaseStudy } from '@/types/domain';

export const caseStudies: CaseStudy[] = [
  {
    id: 'cs-cpg-close',
    title: 'Continuous close at a global CPG company',
    clientLabel: 'Global CPG company • $40B revenue',
    industry: 'consumer',
    capabilities: ['close-consolidation', 'epm'],
    region: 'NA',
    summary:
      'Re-engineered the close calendar across 70+ entities, automating reconciliations and intercompany, and standing up a continuous-close cockpit on top of S/4HANA + OneStream.',
    outcomeMetrics: [
      { label: 'Close cycle', value: '12d → 5d' },
      { label: 'Manual JEs eliminated', value: '78%' },
      { label: 'Audit prep effort', value: '−45%' },
    ],
  },
  {
    id: 'cs-bank-recon',
    title: 'Reconciliation automation at a top-10 bank',
    clientLabel: 'North American regional bank • $200B assets',
    industry: 'financial-services',
    capabilities: ['close-consolidation', 'risk-controls'],
    region: 'NA',
    summary:
      'Deployed an enterprise reconciliation platform across deposits, payments, and securities operations, replacing legacy spreadsheets with rule-based matching and exception workflow.',
    outcomeMetrics: [
      { label: 'Reconciliations auto-matched', value: '92%' },
      { label: 'Exception aging', value: '−60%' },
      { label: 'FTE reallocation', value: '40 roles' },
    ],
  },
  {
    id: 'cs-retail-fpa',
    title: 'Driver-based FP&A for a fast-fashion retailer',
    clientLabel: 'European specialty retailer • 2,400 stores',
    industry: 'consumer',
    capabilities: ['fpa', 'epm'],
    region: 'EMEA',
    summary:
      'Replaced 200+ spreadsheets with a connected Anaplan model spanning merchandising, store P&L, and corporate consolidation. Weekly rolling forecasts with scenario libraries are now the planning standard.',
    outcomeMetrics: [
      { label: 'Forecast accuracy', value: '+19%' },
      { label: 'Plan cycle', value: '10w → 4w' },
      { label: 'Scenario throughput', value: '10× faster' },
    ],
  },
  {
    id: 'cs-tmt-scenarios',
    title: 'Scenario planning for a streaming platform',
    clientLabel: 'Global streaming service',
    industry: 'tmt',
    capabilities: ['fpa', 'epm'],
    region: 'NA',
    summary:
      'Stood up a subscriber-economics model with cohort-level retention and ARPU drivers, enabling weekly scenario runs for pricing, content investment, and bundling decisions.',
    outcomeMetrics: [
      { label: 'Scenario runtime', value: '4h → 6m' },
      { label: 'Driver coverage', value: '85%' },
      { label: 'Pricing decisions accelerated', value: '3×' },
    ],
  },
  {
    id: 'cs-energy-cash',
    title: 'Daily cash visibility at an energy major',
    clientLabel: 'EMEA energy major',
    industry: 'energy-resources',
    capabilities: ['treasury'],
    region: 'EMEA',
    summary:
      'Implemented a global cash-positioning platform with same-day visibility across 90+ banking relationships, paired with a redesigned in-house bank operating model.',
    outcomeMetrics: [
      { label: 'Cash visibility', value: 'T+1 → Same day' },
      { label: 'Idle cash reduction', value: '−14%' },
      { label: 'Bank fees', value: '−€22M / yr' },
    ],
  },
  {
    id: 'cs-pharma-tax',
    title: 'Pillar Two readiness for a top-10 pharma',
    clientLabel: 'Global pharmaceutical leader',
    industry: 'life-sciences',
    capabilities: ['tax', 'risk-controls'],
    region: 'EMEA',
    summary:
      'Built a centralized tax data foundation and provision engine for OECD Pillar Two compliance, integrating with S/4 to source country-by-country data with full auditability.',
    outcomeMetrics: [
      { label: 'Jurisdictions modeled', value: '46' },
      { label: 'Provision close speed', value: '+30%' },
      { label: 'Audit evidence reuse', value: '4× annually' },
    ],
  },
  {
    id: 'cs-energy-erp',
    title: 'Clean-core S/4 transformation in upstream',
    clientLabel: 'North American oil & gas operator',
    industry: 'energy-resources',
    capabilities: ['erp-transformation'],
    region: 'NA',
    summary:
      'Re-platformed onto SAP S/4HANA with a clean-core approach and an industry accelerator for joint-venture accounting. Embedded analytics replaced 40+ legacy reports.',
    outcomeMetrics: [
      { label: 'Custom code reduction', value: '−72%' },
      { label: 'Time to month-end report', value: '−55%' },
      { label: 'TCO outlook', value: '−28%' },
    ],
  },
  {
    id: 'cs-public-erp',
    title: 'Modern finance platform for a federal agency',
    clientLabel: 'US federal civilian agency',
    industry: 'public-sector',
    capabilities: ['erp-transformation', 'risk-controls'],
    region: 'NA',
    summary:
      'Replaced a 25-year-old core financial system with a modern cloud ERP and embedded controls. Delivered with an iterative roadmap that minimized mission disruption.',
    outcomeMetrics: [
      { label: 'Legacy reports retired', value: '180+' },
      { label: 'Controls automated', value: '64%' },
      { label: 'Annual O&M outlook', value: '−$38M' },
    ],
  },
];
