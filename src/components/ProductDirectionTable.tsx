import type { CompanyId, ProductDirection } from "../types";

interface ProductDirectionTableProps {
  directions: ProductDirection[];
  selectedCompanyId: CompanyId;
}

const columnClasses = (column: CompanyId, selectedCompanyId: CompanyId) =>
  column === selectedCompanyId ? "bg-blue-50/70 font-semibold text-ink" : "";

export const ProductDirectionTable = ({
  directions,
  selectedCompanyId,
}: ProductDirectionTableProps) => (
  <section className="dashboard-card overflow-hidden">
    <div className="border-b border-line px-5 py-4">
      <h2 className="section-title">Товарные направления</h2>
      <p className="mt-1 text-sm text-muted">
        Карта представленности продуктовых направлений по организациям.
      </p>
    </div>
    <div className="hidden overflow-x-auto md:block">
      <table className="min-w-[820px] w-full border-collapse">
        <thead className="table-head">
          <tr>
            <th className="px-4 py-3">Товарное направление</th>
            <th className="px-4 py-3">ООО «МГК «Световые Технологии»»</th>
            <th className="px-4 py-3">АО «Вартон»</th>
            <th className="px-4 py-3">ПАО «ИЭК Холдинг»</th>
          </tr>
        </thead>
        <tbody>
          {directions.map((direction) => (
            <tr key={direction.id} className="bg-white">
              <td className="table-cell font-semibold text-ink">
                {direction.direction}
              </td>
              <td className={`table-cell ${columnClasses("mgk", selectedCompanyId)}`}>
                {direction.mgk}
              </td>
              <td
                className={`table-cell ${columnClasses("varton", selectedCompanyId)}`}
              >
                {direction.varton}
              </td>
              <td className={`table-cell ${columnClasses("iek", selectedCompanyId)}`}>
                {direction.iek}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>

    <div className="grid gap-3 p-4 md:hidden">
      {directions.map((direction) => (
        <article key={direction.id} className="rounded-lg border border-line bg-white p-4">
          <h3 className="text-sm font-semibold leading-5 text-ink">
            {direction.direction}
          </h3>
          <dl className="mt-4 grid gap-2 text-sm">
            <div
              className={`flex justify-between gap-4 rounded-lg px-3 py-2 ${columnClasses("mgk", selectedCompanyId) || "bg-slate-50"}`}
            >
              <dt className="text-muted">ООО «МГК»</dt>
              <dd className="font-semibold text-ink">{direction.mgk}</dd>
            </div>
            <div
              className={`flex justify-between gap-4 rounded-lg px-3 py-2 ${columnClasses("varton", selectedCompanyId) || "bg-slate-50"}`}
            >
              <dt className="text-muted">АО «Вартон»</dt>
              <dd className="font-semibold text-ink">{direction.varton}</dd>
            </div>
            <div
              className={`flex justify-between gap-4 rounded-lg px-3 py-2 ${columnClasses("iek", selectedCompanyId) || "bg-slate-50"}`}
            >
              <dt className="text-muted">ПАО «ИЭК Холдинг»</dt>
              <dd className="font-semibold text-ink">{direction.iek}</dd>
            </div>
          </dl>
        </article>
      ))}
    </div>

    <div className="grid gap-2 border-t border-line bg-slate-50 px-4 py-4 text-sm text-slate-600 md:grid-cols-3 md:px-5">
      <span>+ — направление выражено ограниченно</span>
      <span>++ — направление представлено</span>
      <span>+++ — сильная позиция</span>
    </div>
  </section>
);
