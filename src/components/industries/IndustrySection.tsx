import { useTranslations } from "next-intl";

import type { IndustrySectionData } from "./industries.data";

type Props = {
  item: IndustrySectionData;
};

export default function IndustrySection({ item }: Props) {
  const t = useTranslations("IndustriesPage");

  const namespace = `Items.${item.key}`;

  const products = t.raw(`${namespace}.products`) as string[];

  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="scroll-mt-6 border-t border-border pt-6"
    >
      <h2 id={`${item.id}-title`} className="text-[22px]">
        {t(`${namespace}.title`)}
      </h2>

      <p className="mt-4 text-[14px] leading-[1.9]">
        {t(`${namespace}.description`)}
      </p>

      <div className="mt-4">
        <h3 className="mb-2 text-[16px]">{t("products")}</h3>

        <ul className="grid list-disc gap-x-8 gap-y-1.5 pl-5 text-[14px] sm:grid-cols-2">
          {products.map((product) => (
            <li key={product}>{product}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
