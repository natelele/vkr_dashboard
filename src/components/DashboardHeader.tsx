import { CalendarDays, CheckCircle2, Download, RefreshCw } from "lucide-react";
import type { PeriodKey, PeriodSummary } from "../types";

interface DashboardHeaderProps {
  period: PeriodKey;
  periods: PeriodSummary[];
  onPeriodChange: (period: PeriodKey) => void;
  onRefresh: () => void;
  onExport: () => void;
}

export const DashboardHeader = ({
  period,
  periods,
  onPeriodChange,
  onRefresh,
  onExport,
}: DashboardHeaderProps) => (
  <header className="border-b border-line bg-white">
    <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-4 sm:px-6 sm:py-5 lg:flex-row lg:items-center lg:justify-between lg:px-8">
      <div className="max-w-4xl">
        <p className="text-xs font-semibold uppercase tracking-normal text-brand">
          Прототип аналитической витрины
        </p>
        <h1 className="mt-2 text-xl font-semibold leading-tight text-ink sm:text-3xl">
          Цифровой дашборд мониторинга конкурентоспособности продукции
        </h1>
        <p className="mt-2 text-sm leading-6 text-muted sm:text-base">
          ООО «МГК «Световые Технологии»» в сравнении с АО «Вартон» и ПАО
          «ИЭК Холдинг»
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:flex lg:flex-wrap lg:justify-end">
        <label className="grid min-h-11 min-w-0 grid-cols-[auto_1fr] items-center gap-3 rounded-lg border border-line bg-slate-50 px-3 py-2 text-sm text-slate-700">
          <CalendarDays className="h-4 w-4 text-brand" aria-hidden="true" />
          <span className="min-w-0">
            <span className="block text-xs font-medium text-muted sm:inline sm:text-sm sm:text-slate-700">
              Период:
            </span>
            <select
              className="block w-full min-w-0 truncate bg-transparent font-semibold text-ink outline-none"
              value={period}
              onChange={(event) => onPeriodChange(event.target.value as PeriodKey)}
              aria-label="Период мониторинга"
            >
              {periods.map((item) => (
                <option key={item.key} value={item.key}>
                  {item.label}
                </option>
              ))}
            </select>
          </span>
        </label>

        <div className="flex min-h-11 items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3 text-sm font-semibold text-success">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          Данные обновлены
        </div>

        <button
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-brand px-4 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 sm:col-span-1"
          type="button"
          onClick={onRefresh}
        >
          <RefreshCw className="h-4 w-4" aria-hidden="true" />
          Обновить данные
        </button>

        <button
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg border border-line bg-white px-4 text-sm font-semibold text-ink shadow-sm transition hover:bg-slate-50 sm:col-span-1"
          type="button"
          onClick={onExport}
        >
          <Download className="h-4 w-4" aria-hidden="true" />
          Экспорт отчета
        </button>
      </div>
    </div>
  </header>
);
