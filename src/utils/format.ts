import type { RiskLevel } from "../types";

export const formatNumber = (value: number) =>
  new Intl.NumberFormat("ru-RU").format(value);

export const formatRatio = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);

export const formatPercent = (value: number) =>
  new Intl.NumberFormat("ru-RU", {
    minimumFractionDigits: 1,
    maximumFractionDigits: 1,
  }).format(value);

export const formatPoints = (value: number) => {
  const remainder100 = Math.abs(value) % 100;
  const remainder10 = Math.abs(value) % 10;

  if (remainder100 >= 11 && remainder100 <= 14) {
    return `${value} баллов`;
  }

  if (remainder10 === 1) {
    return `${value} балл`;
  }

  if (remainder10 >= 2 && remainder10 <= 4) {
    return `${value} балла`;
  }

  return `${value} баллов`;
};

export const getRiskBadgeClasses = (level: RiskLevel) => {
  const classes: Record<RiskLevel, string> = {
    низкий: "bg-emerald-50 text-success ring-emerald-200",
    умеренный: "bg-amber-50 text-warning ring-amber-200",
    повышенный: "bg-orange-50 text-elevated ring-orange-200",
    высокий: "bg-red-50 text-danger ring-red-200",
  };

  return classes[level];
};

export const getRiskCellClasses = (level: RiskLevel) => {
  const classes: Record<RiskLevel, string> = {
    низкий: "bg-emerald-50 text-success",
    умеренный: "bg-amber-50 text-warning",
    повышенный: "bg-orange-50 text-elevated",
    высокий: "bg-red-50 text-danger",
  };

  return classes[level];
};
