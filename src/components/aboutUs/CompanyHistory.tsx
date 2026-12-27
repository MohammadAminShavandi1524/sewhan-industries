import { useTranslations } from "next-intl";

const historyYears = ["2004", "2007", "2010", "2013", "2014"] as const;

export default function CompanyHistory() {
  const t = useTranslations("About.History");

  return (
    <section
      id="history"
      aria-labelledby="company-history-title"
      className="scroll-mt-6 border-t border-border pt-7"
    >
      <h2 id="company-history-title" className="mb-5 text-[22px]">
        {t("title")}
      </h2>

      <table className="classic-table">
        <thead>
          <tr>
            <th scope="col" className="w-[85px] sm:w-[120px]">
              {t("year")}
            </th>

            <th scope="col">{t("event")}</th>
          </tr>
        </thead>

        <tbody>
          {historyYears.map((year) => (
            <tr key={year}>
              <th scope="row" className="font-english text-[15px]">
                {year}
              </th>

              <td>
                <p className="font-bold text-primary">
                  {t(`Items.${year}.title`)}
                </p>

                <p className="mt-1 text-[13px] leading-[1.8]">
                  {t(`Items.${year}.description`)}
                </p>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
