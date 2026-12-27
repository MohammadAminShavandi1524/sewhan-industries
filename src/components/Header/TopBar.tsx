import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

import LanguageSwitcher from "./LanguageSwitcher";

export default function TopBar() {
  const t = useTranslations("Header.TopBar");

  return (
    <div className="border-b border-border bg-secondary-bg">
      <div className="site-container flex min-h-8 items-center justify-end gap-3 text-[11px] text-muted-foreground">
        <Link href="/" className="hover:text-accent hover:underline">
          {t("home")}
        </Link>

        <span className="text-metallic" aria-hidden="true">
          |
        </span>

        <Link href="/sitemap" className="hover:text-accent hover:underline">
          {t("sitemap")}
        </Link>

        <span className="text-metallic" aria-hidden="true">
          |
        </span>

        <LanguageSwitcher />
      </div>
    </div>
  );
}
