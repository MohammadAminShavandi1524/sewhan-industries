import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import SitemapContent from "@/components/sitemap/SitemapContent";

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
    namespace: "Footer",
  });

  return {
    title: t("Links.sitemap"),
  };
}

export default async function SitemapPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("Footer");

  return (
    <InnerPageLayout
      breadcrumbs={[
        {
          label: t("Links.sitemap"),
        },
      ]}
    >
      <SitemapContent />
    </InnerPageLayout>
  );
}
