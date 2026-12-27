import { useTranslations } from "next-intl";

import { companyStatistics } from "./company-statistics.data";

export default function CompanyStatistics() {
  const t = useTranslations("Home.CompanyStatistics");

  return (
    <section
      aria-labelledby="company-statistics-title"
      className="border-y border-border bg-secondary-bg py-8 md:py-10"
    >
      <div className="site-container">
        <h2
          id="company-statistics-title"
          className="mb-7 text-center text-[21px] md:text-[24px]"
        >
          {t("title")}
        </h2>

        <dl className="grid grid-cols-2 md:grid-cols-4">
          {companyStatistics.map((item, index) => (
            <div
              key={item.id}
              className={[
                "flex flex-col items-center justify-center px-3 py-5 text-center md:px-5",
                index < 2 ? "border-b border-border md:border-b-0" : "",
                index % 2 === 0 ? "border-r border-border" : "",
                index === 1 ? "md:border-r md:border-border" : "",
              ].join(" ")}
            >
              <dt className="order-2 mt-2 text-[12px] text-muted-foreground md:text-[13px]">
                {t(`Items.${item.id}`)}
              </dt>

              <dd className="order-1 font-english text-[27px] leading-tight font-bold text-primary md:text-[32px] lg:text-[36px]">
                {item.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
