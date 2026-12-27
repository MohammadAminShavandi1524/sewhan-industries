import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import AboutContent from "@/components/aboutUs/AboutContent";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "About",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("About");

  const sidebarItems = [
    {
      label: t("Navigation.companyOverview"),
      href: "/about-us#company-overview",
    },
    {
      label: t("Navigation.ceoMessage"),
      href: "/about-us#ceo-message",
    },
    {
      label: t("Navigation.history"),
      href: "/about-us#history",
    },
    {
      label: t("Navigation.visionValues"),
      href: "/about-us#vision-values",
    },
  ];

  return (
    <InnerPageLayout
      breadcrumbs={[
        {
          label: t("title"),
        },
      ]}
      sidebarTitle={t("title")}
      sidebarItems={sidebarItems}
    >
      <AboutContent />
    </InnerPageLayout>
  );
}
