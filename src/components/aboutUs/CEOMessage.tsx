import { useTranslations } from "next-intl";

export default function CEOMessage() {
  const t = useTranslations("About.CEOMessage");

  return (
    <section
      id="ceo-message"
      aria-labelledby="ceo-message-title"
      className="scroll-mt-6 border-t border-border pt-7"
    >
      <h2 id="ceo-message-title" className="text-[22px]">
        {t("title")}
      </h2>

      <div className="mt-5 space-y-4 text-[14px] leading-[1.9]">
        <p>{t("welcome")}</p>
        <p>{t("paragraph1")}</p>
        <p>{t("paragraph2")}</p>
        <p>{t("paragraph3")}</p>
      </div>

      <div className="mt-6 text-right">
        <p className="font-bold text-primary">{t("position")}</p>

        <p className="mt-1 text-[13px] text-muted-foreground">
          {t("companyName")}
        </p>
      </div>
    </section>
  );
}
