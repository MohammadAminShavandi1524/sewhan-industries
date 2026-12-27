import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import QualityContent from "@/components/quality/QualityContent";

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
    namespace: "QualityPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function QualityPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("QualityPage");

  const sidebarItems = [
    {
      label: t("QualityControl.title"),
      href: "/quality#quality-control",
    },
    {
      label: t("Documentation.title"),
      href: "/quality#quality-documentation",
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
      <QualityContent />
    </InnerPageLayout>
  );
}
