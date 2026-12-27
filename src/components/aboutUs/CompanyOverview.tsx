import { useTranslations } from "next-intl";

export default function CompanyOverview() {
  const t = useTranslations("About.CompanyOverview");

  return (
    <section
      id="company-overview"
      aria-labelledby="about-company-title"
      className="scroll-mt-6"
    >
      <h1
        id="about-company-title"
        className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]"
      >
        {t("title")}
      </h1>

      <div className="mt-6 space-y-4 text-[14px] leading-[1.9]">
        <p>{t("paragraph1")}</p>
        <p>{t("paragraph2")}</p>
        <p>{t("paragraph3")}</p>
        <p>{t("paragraph4")}</p>
      </div>
    </section>
  );
}
