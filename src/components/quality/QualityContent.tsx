import { useTranslations } from "next-intl";

const qualitySteps = [
  "incomingInspection",
  "firstArticleInspection",
  "inProcessInspection",
  "finalInspection",
  "materialTraceability",
] as const;

export default function QualityContent() {
  const t = useTranslations("QualityPage");

  const documents = t.raw("Documentation.items") as string[];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      <section
        id="quality-control"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-5 text-[22px]">{t("QualityControl.title")}</h2>

        <div className="space-y-5">
          {qualitySteps.map((step) => (
            <div key={step}>
              <h3 className="mb-1.5 text-[16px]">
                {t(`QualityControl.Items.${step}.title`)}
              </h3>

              <p className="text-[14px] leading-[1.9]">
                {t(`QualityControl.Items.${step}.description`)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="quality-documentation"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-4 text-[22px]">{t("Documentation.title")}</h2>

        <p className="mb-4 text-[14px] leading-[1.9]">
          {t("Documentation.description")}
        </p>

        <ul className="list-disc space-y-2 pl-5 text-[14px]">
          {documents.map((document) => (
            <li key={document}>{document}</li>
          ))}
        </ul>
      </section>
    </div>
  );
}
