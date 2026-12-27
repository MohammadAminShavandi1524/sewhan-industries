import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import ProductsContent from "@/components/products/ProductsContent";

import { productCategories } from "@/data/products.data";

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
    namespace: "ProductsPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function ProductsPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("ProductsPage");

  const sidebarItems = productCategories.map((category) => ({
    label: t(`Categories.${category.key}`),
    href: `/products#${category.id}`,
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
      <ProductsContent />
    </InnerPageLayout>
  );
}
