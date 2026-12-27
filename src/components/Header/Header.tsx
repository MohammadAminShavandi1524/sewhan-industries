import { useTranslations } from "next-intl";

import TopBar from "./TopBar";
import Logo from "./Logo";
import Nav from "./Nav";
import MobileMenu from "./MobileMenu";

export default function Header() {
  const t = useTranslations("Header");

  return (
    <header className="relative z-40 bg-background">
      <TopBar />

      <div className="border-b border-border">
        <div className="site-container flex min-h-[88px] items-center justify-between gap-5 py-4 lg:min-h-[105px]">
          <Logo />

          <div className="hidden text-right md:block">
            <p className="text-[17px] font-bold text-primary">{t("slogan")}</p>

            <p className="mt-1 text-[12px] text-muted-foreground">
              {t("established")}
            </p>
          </div>
        </div>
      </div>

      <Nav />

      <MobileMenu />
    </header>
  );
}
