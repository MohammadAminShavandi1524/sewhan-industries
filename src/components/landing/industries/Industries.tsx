import { useTranslations } from "next-intl";

import IndustryItem from "./IndustryItem";

import { industries } from "./industries.data";

export default function Industries() {
  const t = useTranslations("Home.Industries");

  return (
    <section
      id="industries"
      aria-labelledby="industries-title"
      className="bg-background py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="industries-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <p className="mt-5 max-w-[1050px] text-[14px] leading-[1.8] text-foreground md:text-[15px]">
          {t("description")}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {industries.map((item) => (
            <IndustryItem key={item.id} item={item} />
          ))}
        </ul>
      </div>
    </section>
  );
}
