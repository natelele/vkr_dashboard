import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  PolarAngleAxis,
  PolarGrid,
  PolarRadiusAxis,
  Radar,
  RadarChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import type { Company, CompanyId, RadarScore } from "../types";

interface ChartSectionProps {
  companies: Company[];
  radarScores: RadarScore[];
  selectedCompanyId: CompanyId;
}

const riskReductionData = [
  { stage: "До мероприятия", value: 19 },
  { stage: "После мероприятия", value: 3 },
];

const companyDataKeys: Array<{
  id: CompanyId;
  key: keyof RadarScore;
  name: string;
  color: string;
}> = [
  {
    id: "mgk",
    key: "mgk",
    name: "ООО «МГК «Световые Технологии»»",
    color: "#1B5FAE",
  },
  {
    id: "varton",
    key: "varton",
    name: "АО «Вартон»",
    color: "#7C3AED",
  },
  {
    id: "iek",
    key: "iek",
    name: "ПАО «ИЭК Холдинг»",
    color: "#0F766E",
  },
];

export const ChartSection = ({
  companies,
  radarScores,
  selectedCompanyId,
}: ChartSectionProps) => {
  const expertScoreData = companies.map((company) => ({
    id: company.id,
    name:
      company.id === "mgk"
        ? "МГК"
        : company.id === "iek"
          ? "ИЭК"
          : company.shortName,
    value: company.expertScore,
    color: company.accentColor,
  }));

  return (
    <section className="grid gap-5 xl:grid-cols-3">
      <article className="dashboard-card min-w-0 p-4 sm:p-5">
        <h2 className="section-title">Экспертная оценка конкурентоспособности</h2>
        <div className="mt-4 h-[270px] min-h-[270px] min-w-0 sm:mt-5 sm:h-[320px] sm:min-h-[320px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={0}
            initialDimension={{ width: 320, height: 270 }}
          >
            <BarChart data={expertScoreData} margin={{ top: 10, right: 8, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" />
              <XAxis dataKey="name" tick={{ fontSize: 11 }} interval={0} />
              <YAxis domain={[0, 50]} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [`${value ?? 0} баллов`, "Оценка"]}
                cursor={{ fill: "rgba(27, 95, 174, 0.06)" }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                {expertScoreData.map((entry) => (
                  <Cell
                    key={entry.id}
                    fill={entry.color}
                    fillOpacity={entry.id === selectedCompanyId ? 1 : 0.52}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="dashboard-card min-w-0 p-4 sm:p-5">
        <h2 className="section-title">
          Снижение совокупного индекса конкурентного риска
        </h2>
        <div className="mt-4 h-[270px] min-h-[270px] min-w-0 sm:mt-5 sm:h-[320px] sm:min-h-[320px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={0}
            initialDimension={{ width: 320, height: 270 }}
          >
            <BarChart data={riskReductionData} margin={{ top: 10, right: 12, left: -18, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E6EAF0" />
              <XAxis dataKey="stage" tick={{ fontSize: 12 }} interval={0} />
              <YAxis domain={[0, 20]} tick={{ fontSize: 12 }} />
              <Tooltip
                formatter={(value) => [`${value ?? 0} баллов`, "СИКР"]}
                cursor={{ fill: "rgba(21, 128, 61, 0.06)" }}
              />
              <Bar dataKey="value" radius={[8, 8, 0, 0]}>
                <Cell fill="#B42318" />
                <Cell fill="#15803D" />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="dashboard-card min-w-0 p-4 sm:p-5">
        <h2 className="section-title">Многоугольник конкурентоспособности</h2>
        <div className="mt-4 h-[330px] min-h-[330px] min-w-0 sm:mt-5 sm:h-[360px] sm:min-h-[360px]">
          <ResponsiveContainer
            width="100%"
            height="100%"
            minWidth={0}
            initialDimension={{ width: 320, height: 330 }}
          >
            <RadarChart data={radarScores} outerRadius="72%">
              <PolarGrid stroke="#CBD5E1" />
              <PolarAngleAxis dataKey="criterion" tick={{ fontSize: 11 }} />
              <PolarRadiusAxis angle={30} domain={[0, 5]} tick={{ fontSize: 10 }} />
              <Tooltip
                formatter={(value) => [`${value ?? 0} баллов`, "Оценка"]}
                labelFormatter={(_, payload) =>
                  payload?.[0]?.payload?.fullCriterion ?? ""
                }
              />
              <Legend wrapperStyle={{ fontSize: 12 }} />
              {companyDataKeys.map((company) => (
                <Radar
                  key={company.id}
                  dataKey={company.key}
                  name={company.name}
                  stroke={company.color}
                  fill={company.color}
                  fillOpacity={company.id === selectedCompanyId ? 0.22 : 0.08}
                  strokeWidth={company.id === selectedCompanyId ? 2.6 : 1.8}
                />
              ))}
            </RadarChart>
          </ResponsiveContainer>
        </div>
      </article>
    </section>
  );
};
