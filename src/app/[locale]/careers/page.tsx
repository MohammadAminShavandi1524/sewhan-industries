import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import CareersContent from "@/components/careers/CareersContent";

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
    namespace: "CareersPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function CareersPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("CareersPage");

  return (
    <InnerPageLayout
      breadcrumbs={[
        {
          label: t("title"),
        },
      ]}
    >
      <CareersContent />
    </InnerPageLayout>
  );
}
