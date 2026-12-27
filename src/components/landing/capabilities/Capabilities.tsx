import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import CapabilityItem from "./CapabilityItem";

import { capabilities } from "./capabilities.data";

export default function Capabilities() {
  const t = useTranslations("Home.Capabilities");

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-title"
      className="bg-background py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="capabilities-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <p className="mt-5 max-w-[1050px] text-[14px] leading-[1.8] text-foreground md:text-[15px]">
          {t("description")}
        </p>

        <ul className="mt-6 grid grid-cols-1 border-t border-l border-border sm:grid-cols-2 lg:grid-cols-3">
          {capabilities.map((item) => (
            <CapabilityItem key={item.id} item={item} />
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <Link
            href="/capabilities"
            className="inline-block border border-primary bg-primary px-4 py-2 text-[13px] text-white hover:bg-primary-hover"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
