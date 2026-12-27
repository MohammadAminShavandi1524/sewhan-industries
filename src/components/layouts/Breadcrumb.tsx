import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export type BreadcrumbItem = {
  label: string;
  href?: string;
};

type Props = {
  items: BreadcrumbItem[];
};

export default function Breadcrumb({ items }: Props) {
  const t = useTranslations("Header.Navigation");

  return (
    <div className="border-b border-border bg-secondary-bg">
      <nav aria-label="Breadcrumb" className="site-container py-3">
        <ol className="flex flex-wrap items-center gap-2 text-[12px] text-muted-foreground">
          <li>
            <Link href="/" className="hover:text-accent hover:underline">
              {t("home")}
            </Link>
          </li>

          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li
                key={`${item.label}-${index}`}
                className="flex items-center gap-2"
              >
                <span aria-hidden="true">›</span>

                {item.href && !isLast ? (
                  <Link
                    href={item.href}
                    className="hover:text-accent hover:underline"
                  >
                    {item.label}
                  </Link>
                ) : (
                  <span
                    aria-current={isLast ? "page" : undefined}
                    className="text-primary"
                  >
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </div>
  );
}
