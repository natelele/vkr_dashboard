import { PackageSearch, ShoppingCart } from "lucide-react";
import { assortmentMonitoring, priceMonitoring } from "../mockData";
import { RiskBadge } from "./RiskBadge";

export const MonitoringCards = () => (
  <section>
    <div className="mb-4">
      <h2 className="section-title">Ценовой и ассортиментный мониторинг</h2>
      <p className="mt-1 text-sm text-muted">
        Операционные сигналы для контроля конкурентных разрывов.
      </p>
    </div>

    <div className="grid gap-5 lg:grid-cols-2">
      <article className="dashboard-card p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-50 text-brand">
            <ShoppingCart className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold text-ink">Ценовой мониторинг</h3>
        </div>
        <dl className="mt-5 grid gap-3">
          <div className="flex justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Средний ценовой разрыв</dt>
            <dd className="text-sm font-semibold text-ink">
              {priceMonitoring.averageGap}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Наиболее чувствительная категория</dt>
            <dd className="max-w-[230px] text-right text-sm font-semibold text-ink">
              {priceMonitoring.sensitiveCategory}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Риск</dt>
            <dd>
              <RiskBadge level={priceMonitoring.riskLevel} />
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-sm text-muted">Рекомендация</dt>
            <dd className="max-w-[280px] text-right text-sm font-semibold text-ink">
              {priceMonitoring.recommendation}
            </dd>
          </div>
        </dl>
      </article>

      <article className="dashboard-card p-5">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-lg bg-emerald-50 text-success">
            <PackageSearch className="h-5 w-5" aria-hidden="true" />
          </div>
          <h3 className="text-base font-semibold text-ink">
            Ассортиментный мониторинг
          </h3>
        </div>
        <dl className="mt-5 grid gap-3">
          <div className="flex justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Товарных направлений в мониторинге</dt>
            <dd className="text-sm font-semibold text-ink">
              {assortmentMonitoring.monitoredDirections}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Приоритет расширения</dt>
            <dd className="text-sm font-semibold text-ink">
              {assortmentMonitoring.expansionPriority}
            </dd>
          </div>
          <div className="flex justify-between gap-4 border-b border-line pb-3">
            <dt className="text-sm text-muted">Недостающие позиции</dt>
            <dd className="max-w-[320px] text-right text-sm font-semibold text-ink">
              {assortmentMonitoring.missingItems}
            </dd>
          </div>
          <div className="flex justify-between gap-4">
            <dt className="text-sm text-muted">Рекомендация</dt>
            <dd className="max-w-[280px] text-right text-sm font-semibold text-ink">
              {assortmentMonitoring.recommendation}
            </dd>
          </div>
        </dl>
      </article>
    </div>
  </section>
);
