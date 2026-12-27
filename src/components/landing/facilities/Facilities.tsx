import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function Facilities() {
  const t = useTranslations("Home.Facilities");

  return (
    <section
      id="facilities"
      aria-labelledby="facilities-title"
      className="bg-background py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="facilities-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <p className="mt-5 max-w-[1050px] text-[14px] leading-[1.9] text-foreground md:text-[15px]">
          {t("description")}
        </p>

        <div className="mt-5">
          <Link
            href="/facilities"
            className="inline-block border border-border-secondary bg-background px-4 py-2 text-[13px] text-primary hover:border-primary hover:bg-secondary-bg"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
