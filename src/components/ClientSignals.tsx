import { AlertCircle, HelpCircle, MessageCircle, Search } from "lucide-react";
import type { ClientSignal } from "../types";
import { formatNumber } from "../utils/format";

interface ClientSignalsProps {
  signals: ClientSignal[];
}

const signalIcons = {
  "price-objections": MessageCircle,
  "analog-requests": Search,
  "spec-questions": HelpCircle,
  complaints: AlertCircle,
};

export const ClientSignals = ({ signals }: ClientSignalsProps) => {
  const getSignal = (id: string) => signals.find((signal) => signal.id === id);
  const complaints = getSignal("complaints")?.value ?? 0;
  const priceObjections = getSignal("price-objections")?.value ?? 0;
  const specQuestions = getSignal("spec-questions")?.value ?? 0;
  const analogRequests = getSignal("analog-requests")?.value ?? 0;

  // ИКС = Ж x 3 + ЦВ x 3 + ВХ x 2 + ЗА x 2.
  const clientSignalIndex =
    complaints * 3 + priceObjections * 3 + specQuestions * 2 + analogRequests * 2;

  return (
    <section>
      <div className="mb-4">
        <h2 className="section-title">Клиентские сигналы</h2>
        <p className="mt-1 text-sm text-muted">
          Индекс показывает концентрацию информационных и ценовых запросов.
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.4fr_1fr]">
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {signals.map((signal) => {
            const Icon = signalIcons[signal.id as keyof typeof signalIcons];

            return (
              <article key={signal.id} className="dashboard-card p-5">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-muted">{signal.label}</p>
                    <p className="mt-3 text-3xl font-semibold text-ink">
                      {signal.value}
                    </p>
                  </div>
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-blue-50 text-brand">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-normal text-slate-500">
                  Вес в индексе: {signal.weight}
                </p>
              </article>
            );
          })}
        </div>

        <article className="dashboard-card p-5">
          <h3 className="text-base font-semibold text-ink">
            Индекс клиентских сигналов
          </h3>
          <p className="mt-4 text-4xl font-semibold text-brand">
            {formatNumber(clientSignalIndex)}
          </p>
          <div className="mt-4 rounded-lg bg-slate-50 p-4 text-sm leading-6 text-slate-700">
            <p className="font-semibold text-ink">
              ИКС = Ж × 3 + ЦВ × 3 + ВХ × 2 + ЗА × 2
            </p>
            <p className="mt-2">
              {complaints} × 3 + {priceObjections} × 3 + {specQuestions} × 2 +{" "}
              {analogRequests} × 2 = {clientSignalIndex}
            </p>
          </div>
          <p className="mt-4 text-sm font-medium text-slate-700">
            Интерпретация: высокий уровень информационных и ценовых запросов.
          </p>
        </article>
      </div>
    </section>
  );
};
