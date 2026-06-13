export type CapabilitySlug =
  | 'close-consolidation'
  | 'fpa'
  | 'treasury'
  | 'tax'
  | 'erp-transformation'
  | 'epm'
  | 'risk-controls';

export type IndustrySlug =
  | 'financial-services'
  | 'consumer'
  | 'energy-resources'
  | 'life-sciences'
  | 'tmt'
  | 'public-sector';

export type Region = 'NA' | 'EMEA' | 'APAC' | 'LATAM';

export interface MaturityDimension {
  dim: string;
  score: number; // 0-100
}

export interface Capability {
  slug: CapabilitySlug;
  name: string;
  tagline: string;
  summary: string;
  outcomes: string[];
  maturityDimensions: MaturityDimension[]; // 5 axes for radar
  relatedIndustries: IndustrySlug[];
  relatedCaseStudies: string[];
  accentHex: string;
}

export interface Industry {
  slug: IndustrySlug;
  name: string;
  blurb: string;
  revenueSharePct: number;
  topCapabilities: CapabilitySlug[];
}

export interface CaseStudy {
  id: string;
  title: string;
  clientLabel: string;
  industry: IndustrySlug;
  capabilities: CapabilitySlug[];
  region: Region;
  summary: string;
  outcomeMetrics: { label: string; value: string }[];
}

export interface Metric {
  label: string;
  value: number;
  unit?: string;
  delta?: number;
}
