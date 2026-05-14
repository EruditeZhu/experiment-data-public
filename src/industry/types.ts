/**
 * Industry Research Core Type Definitions
 * For encoding unstructured research materials into GitNexus-indexable TypeScript modules
 */

/** Industry category */
export interface IndustryCategory {
  name: string;
  description: string;
  subcategories?: IndustryCategory[];
}

/** Development phase */
export interface DevelopmentPhase {
  name: string;
  startYear: number;
  endYear: number | "present";
  characteristics: string;
  keyEvents: string[];
}

/** Supply chain node */
export interface SupplyChainNode {
  name: string;
  companies: string[];
  insights: string[];
}

/** Supply chain analysis */
export interface SupplyChain {
  overview: string;
  upstream: SupplyChainNode[];
  midstream: SupplyChainNode[];
  downstream: SupplyChainNode[];
  coreInsights: string[];
}

/** Market size data */
export interface MarketSizeData {
  startYear: number;
  startValue: number;
  endYear: number;
  endValue: number;
  cagr: number;
  forecastStartYear: number;
  forecastStartValue: number;
  forecastEndYear: number;
  forecastEndValue: number;
  forecastCagr: number;
  historicalReasons: string[];
  futureReasons: string[];
}

/** Policy information */
export interface Policy {
  name: string;
  issuer: string;
  type: string;
  date: string;
  content: string;
  impact: string;
}

/** Competition dimension */
export interface CompetitionDimension {
  name: string;
  unit: string;
  description: string;
}

/** Competition participant */
export interface CompetitionParticipant {
  name: string;
  metrics: Record<string, number | string>;
}

/** Competition landscape */
export interface Competition {
  overview: string;
  dimensions: CompetitionDimension[];
  participants: CompetitionParticipant[];
  historicalReasons: string[];
  futureTrends: string[];
}

/** Company competitive advantage */
export interface CompanyAdvantage {
  name: string;
  advantages: string;
  source: string;
}

/** Listed company data */
export interface ListedCompany {
  code: string;
  name: string;
  revenue: string;
  growthRate: string;
  peRatio: string;
}

/** Market size factor */
export interface MarketSizeFactor {
  name: string;
  description: string;
  impactType: "驱动" | "影响";
  reason: string;
  formula?: string;
  source?: string;
}

/** Market size calculation model */
export interface MarketSizeModel {
  formula: string;
  factors: MarketSizeFactor[];
}

/** Representative enterprise */
export interface RepresentativeCompany {
  name: string;
  companyType: string;
  registeredCapital: string;
  province: string;
  establishedDate: string;
}

/** Complete industry research report */
export interface IndustryReport {
  name: string;
  definition: string;
  classifications: IndustryCategory[];
  characteristics: string[];
  developmentHistory: DevelopmentPhase[];
  supplyChain: SupplyChain;
  marketSize: MarketSizeData;
  policies: Policy[];
  competition: Competition;
  enterprises: CompanyAdvantage[];
  listedCompanies: ListedCompany[];
  marketSizeModel?: MarketSizeModel;
  representativeCompanies: RepresentativeCompany[];
}
