import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import NewsDetails from "@/components/news/NewsDetails";

import { newsItems, getNewsBySlug } from "@/data/news.data";

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return newsItems.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const item = getNewsBySlug(slug);

  if (!item) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "News",
  });

  return {
    title: t(`Items.${item.id}.title`),
  };
}

export default async function NewsDetailsPage({ params }: Props) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const item = getNewsBySlug(slug);

  if (!item) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("News");

  return (
    <InnerPageLayout
      breadcrumbs={[
        {
          label: t("title"),
          href: "/news",
        },
        {
          label: t(`Items.${item.id}.title`),
        },
      ]}
    >
      <NewsDetails item={item} />
    </InnerPageLayout>
  );
}
