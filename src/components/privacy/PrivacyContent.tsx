import { useTranslations } from "next-intl";

export default function PrivacyContent() {
  const t = useTranslations("PrivacyPage");

  return (
    <div className="space-y-7">
      <section id="privacy-policy" className="scroll-mt-6">
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("title")}
        </h1>

        <div className="mt-5 space-y-3 text-[14px] leading-[1.9]">
          <p>{t("Privacy.paragraph1")}</p>
          <p>{t("Privacy.paragraph2")}</p>
        </div>
      </section>

      <section
        id="terms-of-use"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-4 text-[22px]">{t("Terms.title")}</h2>

        <div className="space-y-3 text-[14px] leading-[1.9]">
          <p>{t("Terms.paragraph1")}</p>
          <p>{t("Terms.paragraph2")}</p>
        </div>
      </section>
    </div>
  );
}
