import { useTranslations } from "next-intl";

import CapabilitySection from "./CapabilitySection";
import MaterialsTable from "./MaterialsTable";

import { capabilitySections } from "./capabilities.data";

export default function CapabilitiesContent() {
  const t = useTranslations("CapabilitiesPage");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      {capabilitySections.map((item) => (
        <CapabilitySection key={item.id} item={item} />
      ))}

      <MaterialsTable />
    </div>
  );
}
