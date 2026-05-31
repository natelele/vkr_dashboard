import { useState } from "react";
import { Award, ShieldCheck, Target, TrendingDown } from "lucide-react";
import { ChartSection } from "./components/ChartSection";
import { ClientSignals } from "./components/ClientSignals";
import { ComparisonTable } from "./components/ComparisonTable";
import { DashboardHeader } from "./components/DashboardHeader";
import { Footer } from "./components/Footer";
import { FormulaReference } from "./components/FormulaReference";
import { KpiCard } from "./components/KpiCard";
import { MonitoringCards } from "./components/MonitoringCards";
import { ProductDirectionTable } from "./components/ProductDirectionTable";
import { RecommendationList } from "./components/RecommendationList";
import { RiskHeatmap } from "./components/RiskHeatmap";
import { Toast } from "./components/Toast";
import {
  clientSignals,
  companies,
  periodSummaries,
  priorityByCompany,
  productDirections,
  radarScores,
  recommendations,
  riskProfiles,
} from "./mockData";
import type { PeriodKey } from "./types";
import { formatPercent, formatPoints } from "./utils/format";

export const App = () => {
  const [periodKey, setPeriodKey] = useState<PeriodKey>("2026");
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const selectedCompanyId = "mgk" as const;
  const period = periodSummaries[periodKey];
  const selectedCompany =
    companies.find((company) => company.id === selectedCompanyId) ?? companies[0];
  const periodRisks = riskProfiles[periodKey];

  const showToast = (message: string) => {
    setToastMessage(message);
    window.setTimeout(() => setToastMessage(null), 2400);
  };

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <DashboardHeader
        period={periodKey}
        periods={Object.values(periodSummaries)}
        onPeriodChange={setPeriodKey}
        onRefresh={() => showToast("Данные обновлены")}
        onExport={() => showToast("Отчет сформирован")}
      />

      <main className="mx-auto grid max-w-[1440px] gap-5 px-3 py-4 sm:gap-6 sm:px-6 sm:py-6 lg:px-8">
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <KpiCard
            title="Совокупный индекс конкурентного риска"
            value={formatPoints(period.totalRisk)}
            caption={period.kpiCaption}
            meta={
              periodKey === "2025"
                ? `Цель: ${formatPoints(period.targetRisk)}`
                : `Было: ${formatPoints(period.previousRisk)}`
            }
            icon={<ShieldCheck className="h-5 w-5" aria-hidden="true" />}
            tone={period.totalRisk <= 3 ? "green" : "red"}
          />
          <KpiCard
            title="Снижение риска"
            value={`${formatPercent(period.reductionPercent)} %`}
            caption={period.reductionCaption}
            meta="Расчет по совокупному индексу конкурентного риска"
            icon={<TrendingDown className="h-5 w-5" aria-hidden="true" />}
            tone={period.reductionPercent > 0 ? "green" : "amber"}
          />
          <KpiCard
            title="Итоговая экспертная оценка"
            value={`${selectedCompany.expertScore} / 50`}
            caption={selectedCompany.name}
            meta="Фокус выбранной организации"
            icon={<Award className="h-5 w-5" aria-hidden="true" />}
            tone="blue"
          />
          <KpiCard
            title="Приоритет улучшения"
            value={priorityByCompany[selectedCompanyId]}
            caption="Остаточный конкурентный разрыв"
            meta="Фокус анализа: ООО «МГК «Световые Технологии»»"
            icon={<Target className="h-5 w-5" aria-hidden="true" />}
            tone="amber"
          />
        </section>

        <ComparisonTable
          companies={companies}
          selectedCompanyId={selectedCompanyId}
        />

        <RiskHeatmap
          periodTitle={period.title}
          risks={periodRisks}
        />

        <ChartSection
          companies={companies}
          radarScores={radarScores}
          selectedCompanyId={selectedCompanyId}
        />

        <ProductDirectionTable
          directions={productDirections}
          selectedCompanyId={selectedCompanyId}
        />

        <MonitoringCards />

        <ClientSignals signals={clientSignals} />

        <FormulaReference />

        <RecommendationList recommendations={recommendations} />
      </main>

      <Footer />
      <Toast message={toastMessage} />
    </div>
  );
};
