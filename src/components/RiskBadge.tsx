import type { RiskLevel } from "../types";
import { getRiskBadgeClasses } from "../utils/format";

interface RiskBadgeProps {
  level: RiskLevel;
}

export const RiskBadge = ({ level }: RiskBadgeProps) => (
  <span
    className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${getRiskBadgeClasses(level)}`}
  >
    {level}
  </span>
);
