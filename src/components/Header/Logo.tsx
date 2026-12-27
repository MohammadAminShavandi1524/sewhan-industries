import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

export default function Logo() {
  const t = useTranslations("Header");

  return (
    <Link
      href="/"
      className="inline-flex items-center gap-3"
      aria-label={`${t("brandName")} ${t("companySuffix")}`}
    >
      {/* Temporary logo placeholder */}
      <div
        className="size-11 shrink-0 border border-border-secondary bg-secondary-bg sm:size-13"
        aria-hidden="true"
      />

      <div>
        <span className="block font-english text-[27px] leading-none font-bold tracking-[0.5px] text-primary sm:text-[34px]">
          {t("brandName")}
        </span>

        <span className="mt-1 block text-[10px] leading-tight font-bold tracking-[0.5px] text-muted-foreground sm:text-[11px]">
          {t("companySuffix")}
        </span>
      </div>
    </Link>
  );
}
