import { useTranslations } from "next-intl";

export default function FacilitiesContent() {
  const t = useTranslations("FacilitiesPage");

  const manufacturingEquipment = t.raw(
    "ManufacturingEquipment.items",
  ) as string[];

  const inspectionEquipment = t.raw("InspectionEquipment.items") as string[];

  const productionSteps = t.raw("ProductionProcess.items") as string[];

  return (
    <div className="space-y-7">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      <section
        id="manufacturing-equipment"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-4 text-[22px]">
          {t("ManufacturingEquipment.title")}
        </h2>

        <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-[14px] sm:grid-cols-2">
          {manufacturingEquipment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section
        id="inspection-equipment"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-4 text-[22px]">{t("InspectionEquipment.title")}</h2>

        <ul className="grid list-disc gap-x-8 gap-y-2 pl-5 text-[14px] sm:grid-cols-2">
          {inspectionEquipment.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section
        id="production-process"
        className="scroll-mt-6 border-t border-border pt-6"
      >
        <h2 className="mb-4 text-[22px]">{t("ProductionProcess.title")}</h2>

        <ol className="border-t-2 border-primary">
          {productionSteps.map((step, index) => (
            <li
              key={step}
              className="flex items-center border-b border-border text-[14px]"
            >
              <span className="w-12 shrink-0 self-stretch bg-secondary-bg px-3 py-2.5 text-center font-bold text-primary">
                {index + 1}
              </span>

              <span className="px-4 py-2.5">{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
