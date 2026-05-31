import type { Company, CompanyId } from "../types";
import { formatNumber, formatRatio } from "../utils/format";

interface ComparisonTableProps {
  companies: Company[];
  selectedCompanyId: CompanyId;
}

export const ComparisonTable = ({
  companies,
  selectedCompanyId,
}: ComparisonTableProps) => (
  <section className="dashboard-card overflow-hidden">
    <div className="flex flex-col gap-2 border-b border-line px-5 py-4 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <h2 className="section-title">Сравнение организаций</h2>
        <p className="mt-1 text-sm text-muted">
          Финансовые и экспертные показатели в единой сравнительной таблице.
        </p>
      </div>
      <p className="text-xs font-semibold uppercase tracking-normal text-brand">
        Выбранная организация подсвечена
      </p>
    </div>
    <div className="hidden overflow-x-auto md:block">
      <table className="min-w-[980px] w-full border-collapse">
        <thead className="table-head">
          <tr>
            <th className="px-4 py-3">Организация</th>
            <th className="px-4 py-3">Экспертная оценка, баллы</th>
            <th className="px-4 py-3">Коэффициент автономии</th>
            <th className="px-4 py-3">Выручка 2025 г., тыс. руб.</th>
            <th className="px-4 py-3">Прибыль от продаж 2025 г., тыс. руб.</th>
            <th className="px-4 py-3">Сильная сторона</th>
          </tr>
        </thead>
        <tbody>
          {companies.map((company) => {
            const isSelected = company.id === selectedCompanyId;

            return (
              <tr
                key={company.id}
                className={isSelected ? "bg-blue-50/70" : "bg-white"}
              >
                <td className="table-cell font-semibold text-ink">
                  <span className="inline-flex items-center gap-2">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: company.accentColor }}
                    />
                    {company.name}
                  </span>
                </td>
                <td className="table-cell font-semibold">{company.expertScore}</td>
                <td className="table-cell">{formatRatio(company.autonomyRatio)}</td>
                <td className="table-cell">{formatNumber(company.revenue2025)}</td>
                <td className="table-cell">
                  {formatNumber(company.salesProfit2025)}
                </td>
                <td className="table-cell">{company.strength}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>

    <div className="grid gap-3 p-4 md:hidden">
      {companies.map((company) => {
        const isSelected = company.id === selectedCompanyId;

        return (
          <article
            key={company.id}
            className={`rounded-lg border p-4 ${isSelected ? "border-blue-200 bg-blue-50/70" : "border-line bg-white"}`}
          >
            <div className="flex items-start gap-2">
              <span
                className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
                style={{ backgroundColor: company.accentColor }}
              />
              <h3 className="text-sm font-semibold leading-5 text-ink">
                {company.name}
              </h3>
            </div>

            <dl className="mt-4 grid gap-3 text-sm">
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Экспертная оценка</dt>
                <dd className="font-semibold text-ink">{company.expertScore}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Коэффициент автономии</dt>
                <dd className="font-semibold text-ink">
                  {formatRatio(company.autonomyRatio)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Выручка 2025 г.</dt>
                <dd className="text-right font-semibold text-ink">
                  {formatNumber(company.revenue2025)}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-muted">Прибыль от продаж</dt>
                <dd className="text-right font-semibold text-ink">
                  {formatNumber(company.salesProfit2025)}
                </dd>
              </div>
              <div className="rounded-lg bg-white/80 p-3">
                <dt className="text-xs font-semibold uppercase tracking-normal text-slate-500">
                  Сильная сторона
                </dt>
                <dd className="mt-1 text-sm font-medium leading-5 text-ink">
                  {company.strength}
                </dd>
              </div>
            </dl>
          </article>
        );
      })}
    </div>
  </section>
);
