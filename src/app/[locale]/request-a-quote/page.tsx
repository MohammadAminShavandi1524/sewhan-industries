import type { Metadata } from "next";

import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";

import { getTranslations, setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import InnerPageLayout from "@/components/layouts/InnerPageLayout";
import RequestQuoteForm from "@/components/rfq/RequestQuoteForm";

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
    namespace: "RFQPage",
  });

  return {
    title: t("title"),
    description: t("description"),
  };
}

export default async function RequestQuotePage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  const t = await getTranslations("RFQPage");

  const navigation = await getTranslations("Header.Navigation");

  const sidebarItems = [
    {
      label: navigation("contactUs"),
      href: "/contact-us",
    },
    {
      label: navigation("requestQuote"),
      href: "/request-a-quote",
    },
    {
      label: navigation("faq"),
      href: "/faq",
    },
  ];

  return (
    <InnerPageLayout
      breadcrumbs={[
        {
          label: navigation("contactUs"),
          href: "/contact-us",
        },
        {
          label: t("title"),
        },
      ]}
      sidebarTitle={navigation("contactUs")}
      sidebarItems={sidebarItems}
    >
      <RequestQuoteForm />
    </InnerPageLayout>
  );
}
