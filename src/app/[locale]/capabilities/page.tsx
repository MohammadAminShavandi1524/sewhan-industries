import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import CapabilitiesContent from "@/components/capabilities/CapabilitiesContent";

import { capabilitySections } from "@/components/capabilities/capabilities.data";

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
    namespace: "CapabilitiesPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function CapabilitiesPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("CapabilitiesPage");

  const sidebarItems = [
    ...capabilitySections.map((item) => ({
      label: t(`Items.${item.key}.title`),
      href: `/capabilities#${item.id}`,
    })),
    {
      label: t("Materials.title"),
      href: "/capabilities#materials",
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
      <CapabilitiesContent />
    </InnerPageLayout>
  );
}
