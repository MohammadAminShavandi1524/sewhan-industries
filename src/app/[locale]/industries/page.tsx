import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import IndustriesContent from "@/components/industries/IndustriesContent";

import { industrySections } from "@/components/industries/industries.data";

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
    namespace: "IndustriesPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function IndustriesPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("IndustriesPage");

  const sidebarItems = industrySections.map((item) => ({
    label: t(`Items.${item.key}.title`),
    href: `/industries#${item.id}`,
  }));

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
      <IndustriesContent />
    </InnerPageLayout>
  );
}
