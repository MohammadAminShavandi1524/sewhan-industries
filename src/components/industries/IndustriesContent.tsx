import { useTranslations } from "next-intl";

import IndustrySection from "./IndustrySection";

import { industrySections } from "./industries.data";

export default function IndustriesContent() {
  const t = useTranslations("IndustriesPage");

  return (
    <div className="space-y-7">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      {industrySections.map((item) => (
        <IndustrySection key={item.id} item={item} />
      ))}
    </div>
  );
}
