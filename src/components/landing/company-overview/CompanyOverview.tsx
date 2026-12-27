import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function CompanyOverview() {
  const t = useTranslations("Home.CompanyOverview");

  return (
    <section
      id="company-overview"
      aria-labelledby="company-overview-title"
      className="bg-background py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="company-overview-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <div className="mt-5 max-w-[1050px] space-y-3 text-[14px] leading-[1.9] text-foreground md:text-[15px]">
          <p>{t("paragraph1")}</p>

          <p>{t("paragraph2")}</p>

          <p>{t("paragraph3")}</p>
        </div>

        <div className="mt-5">
          <Link
            href="/about-us"
            className="inline-block border border-border-secondary bg-background px-4 py-2 text-[13px] text-primary hover:border-primary hover:bg-secondary-bg"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
