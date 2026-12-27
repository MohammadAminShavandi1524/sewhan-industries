import { useTranslations } from "next-intl";

export default function CareersContent() {
  const t = useTranslations("CareersPage");

  const benefits = t.raw("WorkingEnvironment.items") as string[];

  const departments = t.raw("Departments.items") as string[];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      <section>
        <h2 className="mb-4 text-[21px]">{t("WorkingEnvironment.title")}</h2>

        <ul className="list-disc space-y-2 pl-5 text-[14px]">
          {benefits.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border pt-6">
        <h2 className="mb-4 text-[21px]">{t("Departments.title")}</h2>

        <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-[14px] sm:grid-cols-2">
          {departments.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="border-t border-border pt-6">
        <h2 className="mb-4 text-[21px]">{t("OpenPositions.title")}</h2>

        <div className="border border-border bg-secondary-bg px-5 py-5 text-[14px]">
          <p>{t("OpenPositions.message")}</p>
        </div>
      </section>
    </div>
  );
}
