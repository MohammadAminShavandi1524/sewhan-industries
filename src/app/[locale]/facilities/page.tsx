import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import FacilitiesContent from "@/components/facilities/FacilitiesContent";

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
    namespace: "FacilitiesPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function FacilitiesPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("FacilitiesPage");

  const sidebarItems = [
    {
      label: t("ManufacturingEquipment.title"),
      href: "/facilities#manufacturing-equipment",
    },
    {
      label: t("InspectionEquipment.title"),
      href: "/facilities#inspection-equipment",
    },
    {
      label: t("ProductionProcess.title"),
      href: "/facilities#production-process",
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
      <FacilitiesContent />
    </InnerPageLayout>
  );
}
