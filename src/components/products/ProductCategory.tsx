import { useTranslations } from "next-intl";

import { getProductsByCategory, productCategories } from "@/data/products.data";

import ProductCard from "./ProductCard";

type Props = {
  category: (typeof productCategories)[number];
};

export default function ProductCategory({ category }: Props) {
  const t = useTranslations("ProductsPage");

  const items = getProductsByCategory(category.key);

  return (
    <section
      id={category.id}
      aria-labelledby={`${category.id}-title`}
      className="scroll-mt-6 border-t border-border pt-6"
    >
      <h2 id={`${category.id}-title`} className="mb-5 text-[21px]">
        {t(`Categories.${category.key}`)}
      </h2>

      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:gap-4">
        {items.map((product) => (
          <ProductCard key={product.slug} product={product} />
        ))}
      </ul>
    </section>
  );
}
