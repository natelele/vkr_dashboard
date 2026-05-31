import type { ReactNode } from "react";

type KpiTone = "blue" | "green" | "amber" | "red";

interface KpiCardProps {
  title: string;
  value: string;
  caption: string;
  meta?: string;
  icon: ReactNode;
  tone?: KpiTone;
}

const toneClasses: Record<KpiTone, string> = {
  blue: "bg-blue-50 text-brand",
  green: "bg-emerald-50 text-success",
  amber: "bg-amber-50 text-warning",
  red: "bg-red-50 text-danger",
};

export const KpiCard = ({
  title,
  value,
  caption,
  meta,
  icon,
  tone = "blue",
}: KpiCardProps) => (
  <article className="dashboard-card flex min-h-[148px] flex-col justify-between p-4 sm:min-h-[166px] sm:p-5">
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-sm font-medium text-muted">{title}</p>
        <p className="mt-3 text-2xl font-semibold leading-tight text-ink sm:text-3xl">
          {value}
        </p>
      </div>
      <div
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-lg ${toneClasses[tone]}`}
      >
        {icon}
      </div>
    </div>
    <div className="mt-4">
      <p className="text-sm text-slate-600">{caption}</p>
      {meta ? <p className="mt-1 text-xs font-semibold text-slate-500">{meta}</p> : null}
    </div>
  </article>
);
