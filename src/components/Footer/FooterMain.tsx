import { useTranslations } from "next-intl";

import FooterCompany from "./FooterCompany";
import FooterColumn from "./FooterColumn";

import { footerNavigation } from "./footer-navigation.data";

export default function FooterMain() {
  const t = useTranslations("Footer");

  return (
    <div className="site-container py-9 lg:py-11">
      <div className="grid gap-8 lg:grid-cols-[1.25fr_3fr] lg:gap-10">
        <FooterCompany />

        <nav
          aria-label={t("navigationLabel")}
          className="grid grid-cols-1 gap-8 sm:grid-cols-3"
        >
          {footerNavigation.map((column) => (
            <FooterColumn key={column.title} column={column} />
          ))}
        </nav>
      </div>
    </div>
  );
}
