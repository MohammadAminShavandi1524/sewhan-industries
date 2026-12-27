import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { footerBottomLinks } from "./footer-navigation.data";

export default function FooterBottom() {
  const t = useTranslations("Footer");

  return (
    <div className="border-t border-footer-border bg-black/15">
      <div className="site-container flex flex-col gap-3 py-4 text-[11px] text-footer-muted lg:flex-row lg:items-center lg:justify-between">
        <p>{t("copyright")}</p>

        <ul className="flex flex-wrap items-center">
          {footerBottomLinks.map((item) => (
            <li
              key={item.label}
              className="border-r border-footer-border px-3 first:pl-0 last:border-r-0 last:pr-0"
            >
              <Link
                href={item.href}
                className="hover:text-footer-foreground hover:underline"
              >
                {t(`Links.${item.label}`)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
