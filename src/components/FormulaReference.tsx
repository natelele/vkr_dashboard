const formulas = [
  {
    title: "Конкурентный разрыв",
    formula: (
      <>
        КР<sub>i</sub> = Бmax<sub>i</sub> - Борг<sub>i</sub>
      </>
    ),
    description:
      "КРi — конкурентный разрыв; Бmaxi — максимальный балл среди организаций; Боргi — балл ООО «МГК «Световые Технологии»».",
  },
  {
    title: "Индекс конкурентного риска",
    formula: (
      <>
        ИКР<sub>i</sub> = КР<sub>i</sub> × Z<sub>i</sub>
      </>
    ),
    description:
      "ИКРi — индекс конкурентного риска; КРi — конкурентный разрыв; Zi — значимость критерия для экономической безопасности.",
  },
  {
    title: "Совокупный индекс конкурентного риска",
    formula: (
      <>
        СИКР = Σ ИКР<sub>i</sub>
      </>
    ),
    description:
      "Сумма индексов конкурентного риска по всем критериям мониторинга.",
  },
  {
    title: "Ценовой разрыв",
    formula: <>ЦР = (Цорг - Цконк) / Цконк × 100 %</>,
    description:
      "Показывает относительное отклонение цены организации от цены конкурента.",
  },
  {
    title: "Коэффициент наличия продукции",
    formula: <>Кнал = Тнал / Тобщ × 100 %</>,
    description:
      "Доля товарных позиций, доступных к заказу, от общего числа позиций.",
  },
  {
    title: "Коэффициент технической заполненности",
    formula: <>Ктз = Pзап / Pобщ × 100 %</>,
    description:
      "Доля заполненных технических параметров в карточке товара.",
  },
];

export const FormulaReference = () => (
  <section>
    <div className="mb-4">
      <h2 className="section-title">Формулы мониторинга</h2>
      <p className="mt-1 text-sm text-muted">
        Методическая основа расчета конкурентных разрывов и операционных метрик.
      </p>
    </div>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
      {formulas.map((item) => (
        <article key={item.title} className="dashboard-card p-5">
          <p className="text-sm font-semibold text-brand">{item.title}</p>
          <p className="mt-3 text-lg font-semibold text-ink">{item.formula}</p>
          <p className="mt-3 text-sm leading-6 text-muted">{item.description}</p>
        </article>
      ))}
    </div>
  </section>
);
