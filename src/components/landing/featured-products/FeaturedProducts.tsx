import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import FeaturedProductItem from "./FeaturedProductItem";

import { featuredProducts } from "./featured-products.data";

export default function FeaturedProducts() {
  const t = useTranslations("Home.FeaturedProducts");

  return (
    <section
      id="featured-products"
      aria-labelledby="featured-products-title"
      className="border-y border-border bg-secondary-bg py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="featured-products-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <p className="mt-5 max-w-[1050px] text-[14px] leading-[1.8] text-foreground md:text-[15px]">
          {t("description")}
        </p>

        <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-5 lg:gap-4">
          {featuredProducts.map((item) => (
            <FeaturedProductItem key={item.id} item={item} />
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <Link
            href="/products"
            className="inline-block border border-primary bg-primary px-4 py-2 text-[13px] text-white hover:bg-primary-hover"
          >
            {t("button")}
          </Link>
        </div>
      </div>
    </section>
  );
}
