export type PeriodKey = "2025" | "2026" | "forecast";

export type RiskLevel = "низкий" | "умеренный" | "повышенный" | "высокий";

export type CompanyId = "mgk" | "varton" | "iek";

export interface Company {
  id: CompanyId;
  name: string;
  shortName: string;
  expertScore: number;
  autonomyRatio: number;
  revenue2025: number;
  salesProfit2025: number;
  strength: string;
  accentColor: string;
}

export interface CriterionRisk {
  id: number;
  criterion: string;
  organizationScore: number;
  bestCompetitorScore: number;
  gap: number;
  importance: number;
  riskIndex: number;
  riskLevel: RiskLevel;
}

export interface ProductDirection {
  id: number;
  direction: string;
  mgk: string;
  varton: string;
  iek: string;
}

export interface ClientSignal {
  id: string;
  label: string;
  value: number;
  weight: number;
  description: string;
}

export interface Recommendation {
  id: number;
  text: string;
}

export interface PeriodSummary {
  key: PeriodKey;
  label: string;
  title: string;
  totalRisk: number;
  previousRisk: number;
  targetRisk: number;
  reductionPercent: number;
  kpiCaption: string;
  reductionCaption: string;
}

export interface RadarScore {
  criterion: string;
  fullCriterion: string;
  mgk: number;
  varton: number;
  iek: number;
}
