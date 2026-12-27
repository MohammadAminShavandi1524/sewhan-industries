import { notFound } from "next/navigation";
import { hasLocale } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { routing } from "@/i18n/routing";

import HeroCarousel from "@/components/landing/hero-slider/HeroCarousel";
import CompanyOverview from "@/components/landing/company-overview/CompanyOverview";
import FeaturedProducts from "@/components/landing/featured-products/FeaturedProducts";
import Capabilities from "@/components/landing/capabilities/Capabilities";
import Industries from "@/components/landing/industries/Industries";
import CompanyStatistics from "@/components/landing/company-statistics/CompanyStatistics";
import LatestNews from "@/components/landing/latest-news/LatestNews";

type Props = {
  params: Promise<{
    locale: string;
  }>;
};

export default async function IndexPage({ params }: Props) {
  const { locale } = await params;

  if (!hasLocale(routing.locales, locale)) {
    notFound();
  }

  setRequestLocale(locale);

  return (
    <>
      <HeroCarousel />

      <CompanyOverview />

      <FeaturedProducts />

      <Capabilities />

      <Industries />

      <CompanyStatistics />

      <LatestNews />
    </>
  );
}
