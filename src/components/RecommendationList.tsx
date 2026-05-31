import { Lightbulb } from "lucide-react";
import type { Recommendation } from "../types";

interface RecommendationListProps {
  recommendations: Recommendation[];
}

export const RecommendationList = ({
  recommendations,
}: RecommendationListProps) => (
  <section className="dashboard-card p-5">
    <div className="flex items-center gap-3">
      <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-amber-50 text-warning">
        <Lightbulb className="h-5 w-5" aria-hidden="true" />
      </div>
      <div>
        <h2 className="section-title">Рекомендации</h2>
        <p className="mt-1 text-sm text-muted">
          Приоритетные управленческие решения по итогам мониторинга.
        </p>
      </div>
    </div>

    <ol className="mt-5 grid gap-3 md:grid-cols-2">
      {recommendations.map((recommendation) => (
        <li
          key={recommendation.id}
          className="flex gap-3 rounded-lg border border-line bg-slate-50 p-4 text-sm leading-6 text-slate-700"
        >
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-brand shadow-sm">
            {recommendation.id}
          </span>
          <span>{recommendation.text}</span>
        </li>
      ))}
    </ol>
  </section>
);
