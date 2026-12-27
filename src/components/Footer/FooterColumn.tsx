import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { FooterColumnData } from "./footer-navigation.data";

type Props = {
  column: FooterColumnData;
};

export default function FooterColumn({ column }: Props) {
  const t = useTranslations("Footer");

  return (
    <div>
      <h2 className="mb-4 border-b border-footer-border pb-2.5 text-[15px] font-bold text-footer-foreground">
        {t(`Columns.${column.title}`)}
      </h2>

      <ul className="space-y-2">
        {column.links.map((item) => (
          <li key={item.label}>
            <Link
              href={item.href}
              className="flex items-start gap-2 text-[13px] text-footer-muted hover:text-footer-foreground hover:underline"
            >
              <span aria-hidden="true" className="text-metallic">
                ›
              </span>

              <span>{t(`Links.${item.label}`)}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
