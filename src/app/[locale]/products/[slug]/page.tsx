import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import ProductDetails from "@/components/products/ProductDetails";

import {
  products,
  productCategories,
  getProductBySlug,
} from "@/data/products.data";

type Props = {
  params: Promise<{
    locale: string;
    slug: string;
  }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  const t = await getTranslations({
    locale,
    namespace: "ProductsPage",
  });

  const title = t(`Items.${product.key}.title`);

  const description = product.hasOverview
    ? (t.raw(`Items.${product.key}.paragraphs`) as string[])[0]
    : `${title} — ${t(`Categories.${product.category}`)}`;

  return {
    title,
    description,
  };
}

export default async function ProductDetailsPage({ params }: Props) {
  const { locale, slug } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  const product = getProductBySlug(slug);

  if (!product) {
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
          href: "/products",
        },
        {
          label: t(`Items.${product.key}.title`),
        },
      ]}
      sidebarTitle={t("title")}
      sidebarItems={sidebarItems}
    >
      <ProductDetails product={product} />
    </InnerPageLayout>
  );
}
