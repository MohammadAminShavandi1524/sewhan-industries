import { useTranslations } from "next-intl";

const values = [
  "precision",
  "reliability",
  "improvement",
  "partnership",
  "safety",
] as const;

export default function VisionValues() {
  const t = useTranslations("About.VisionValues");

  return (
    <section
      id="vision-values"
      aria-labelledby="vision-values-title"
      className="scroll-mt-6 border-t border-border pt-7"
    >
      <h2 id="vision-values-title" className="mb-5 text-[22px]">
        {t("title")}
      </h2>

      <div className="space-y-6">
        <div>
          <h3 className="text-[17px]">{t("visionTitle")}</h3>

          <p className="mt-2 text-[14px] leading-[1.8]">{t("vision")}</p>
        </div>

        <div>
          <h3 className="text-[17px]">{t("missionTitle")}</h3>

          <p className="mt-2 text-[14px] leading-[1.8]">{t("mission")}</p>
        </div>

        <div>
          <h3 className="mb-3 text-[17px]">{t("valuesTitle")}</h3>

          <dl className="border-t border-border">
            {values.map((value) => (
              <div
                key={value}
                className="grid border-b border-border sm:grid-cols-[145px_1fr]"
              >
                <dt className="bg-secondary-bg px-4 py-3 font-bold text-primary">
                  {t(`Items.${value}.title`)}
                </dt>

                <dd className="px-4 py-3 text-[14px] leading-[1.8]">
                  {t(`Items.${value}.description`)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
