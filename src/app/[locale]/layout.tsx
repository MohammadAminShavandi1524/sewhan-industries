import "../globals.css";

import type { Metadata } from "next";
import type { ReactNode } from "react";

import { notFound } from "next/navigation";

import { hasLocale, NextIntlClientProvider } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import Header from "@/components/Header/Header";
import Footer from "@/components/Footer/Footer";

type Props = {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
};

export function generateStaticParams() {
  return routing.locales.map((locale) => ({
    locale,
  }));
}

export async function generateMetadata({
  params,
}: Omit<Props, "children">): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "LocaleLayout",
  });

  return {
    title: {
      default: t("title"),
      template: `%s | ${t("title")}`,
    },

    description: t("description"),

    robots: {
      index: false,
      follow: true,
    },
  };
}

export default async function LocaleLayout({ children, params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <html lang={locale} dir="ltr">
      <body>
        <NextIntlClientProvider>
          <div className="flex min-h-screen flex-col">
            <Header />

            <main id="main-content" className="flex-1">
              {children}
            </main>

            <Footer />
          </div>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
