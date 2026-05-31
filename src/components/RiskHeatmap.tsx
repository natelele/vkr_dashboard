import type { CriterionRisk } from "../types";
import { formatPoints, getRiskCellClasses } from "../utils/format";
import { RiskBadge } from "./RiskBadge";

interface RiskHeatmapProps {
  periodTitle: string;
  risks: CriterionRisk[];
}

export const RiskHeatmap = ({
  periodTitle,
  risks,
}: RiskHeatmapProps) => {
  const totalRiskIndex = risks.reduce((sum, risk) => sum + risk.riskIndex, 0);

  return (
    <section className="dashboard-card overflow-hidden">
      <div className="flex flex-col gap-3 border-b border-line px-5 py-4 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2 className="section-title">Карта конкурентных рисков</h2>
          <p className="mt-1 text-sm text-muted">
            Период: {periodTitle}. СИКР = {formatPoints(totalRiskIndex)}.
          </p>
        </div>
        <div className="rounded-lg bg-slate-50 px-3 py-2 text-xs font-semibold text-slate-600">
          Базовая организация: ООО «МГК «Световые Технологии»»
        </div>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="min-w-[1060px] w-full border-collapse">
          <thead className="table-head">
            <tr>
              <th className="px-4 py-3">№</th>
              <th className="px-4 py-3">Критерий</th>
              <th className="px-4 py-3">Балл ООО «МГК «Световые Технологии»»</th>
              <th className="px-4 py-3">Лучший балл</th>
              <th className="px-4 py-3">Конкурентный разрыв</th>
              <th className="px-4 py-3">Значимость</th>
              <th className="px-4 py-3">ИКР</th>
              <th className="px-4 py-3">Уровень риска</th>
            </tr>
          </thead>
          <tbody>
            {risks.map((risk) => (
              <tr key={risk.id} className="bg-white">
                <td className="table-cell text-slate-500">{risk.id}</td>
                <td className="table-cell font-semibold text-ink">
                  {risk.criterion}
                </td>
                <td className="table-cell">{risk.organizationScore}</td>
                <td className="table-cell">{risk.bestCompetitorScore}</td>
                <td className="table-cell">
                  <span
                    className={`inline-flex min-w-10 justify-center rounded-md px-2 py-1 text-sm font-semibold ${risk.gap === 0 ? "bg-emerald-50 text-success" : "bg-amber-50 text-warning"}`}
                  >
                    {risk.gap}
                  </span>
                </td>
                <td className="table-cell">{risk.importance}</td>
                <td className="table-cell">
                  <span
                    className={`inline-flex min-w-10 justify-center rounded-md px-2 py-1 text-sm font-semibold ${getRiskCellClasses(risk.riskLevel)}`}
                  >
                    {risk.riskIndex}
                  </span>
                </td>
                <td className="table-cell">
                  <RiskBadge level={risk.riskLevel} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid gap-3 p-4 md:hidden">
        {risks.map((risk) => (
          <article key={risk.id} className="rounded-lg border border-line bg-white p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-500">
                  Критерий {risk.id}
                </p>
                <h3 className="mt-1 text-sm font-semibold leading-5 text-ink">
                  {risk.criterion}
                </h3>
              </div>
              <RiskBadge level={risk.riskLevel} />
            </div>

            <dl className="mt-4 grid grid-cols-2 gap-2 text-sm">
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs text-muted">Балл ООО</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {risk.organizationScore}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs text-muted">Лучший балл</dt>
                <dd className="mt-1 font-semibold text-ink">
                  {risk.bestCompetitorScore}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs text-muted">Разрыв</dt>
                <dd
                  className={`mt-1 inline-flex min-w-9 justify-center rounded-md px-2 py-1 font-semibold ${risk.gap === 0 ? "bg-emerald-50 text-success" : "bg-amber-50 text-warning"}`}
                >
                  {risk.gap}
                </dd>
              </div>
              <div className="rounded-lg bg-slate-50 p-3">
                <dt className="text-xs text-muted">Значимость</dt>
                <dd className="mt-1 font-semibold text-ink">{risk.importance}</dd>
              </div>
              <div className="col-span-2 rounded-lg bg-slate-50 p-3">
                <dt className="text-xs text-muted">Индекс конкурентного риска</dt>
                <dd
                  className={`mt-1 inline-flex min-w-9 justify-center rounded-md px-2 py-1 font-semibold ${getRiskCellClasses(risk.riskLevel)}`}
                >
                  {risk.riskIndex}
                </dd>
              </div>
            </dl>
          </article>
        ))}
      </div>
    </section>
  );
};
