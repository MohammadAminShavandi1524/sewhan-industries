"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations("Header.LanguageSwitcher");

  const pathname = usePathname();
  const router = useRouter();

  function changeLanguage(language: "ko" | "en") {
    if (language === locale) return;

    router.replace(
      `${pathname}${window.location.search}${window.location.hash}`,
      {
        locale: language,
      },
    );
  }

  return (
    <div
      role="group"
      aria-label={t("label")}
      className="flex items-center gap-3"
    >
      <button
        type="button"
        onClick={() => changeLanguage("ko")}
        aria-pressed={locale === "ko"}
        lang="ko"
        className={cn(
          "text-[11px] hover:text-accent hover:underline",
          locale === "ko" ? "font-bold text-primary" : "text-muted-foreground",
        )}
      >
        한국어
      </button>

      <span className="text-metallic" aria-hidden="true">
        |
      </span>

      <button
        type="button"
        onClick={() => changeLanguage("en")}
        aria-pressed={locale === "en"}
        lang="en"
        className={cn(
          "text-[11px] hover:text-accent hover:underline",
          locale === "en" ? "font-bold text-primary" : "text-muted-foreground",
        )}
      >
        ENGLISH
      </button>
    </div>
  );
}
