import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

export default function FooterCompany() {
  const t = useTranslations("Footer.Company");

  return (
    <div>
      <Link
        href="/"
        className="inline-block font-english text-[20px] leading-tight font-bold tracking-wide text-footer-foreground"
      >
        SEWHAN
        <span className="mt-1 block text-[11px] tracking-normal">
          INDUSTRIES CO., LTD.
        </span>
      </Link>

      <p className="mt-5 max-w-[270px] text-[13px] leading-[1.8] text-footer-muted">
        {t("description")}
      </p>

      <address className="mt-4 text-[13px] text-footer-muted not-italic">
        {t("address")}
      </address>
    </div>
  );
}
