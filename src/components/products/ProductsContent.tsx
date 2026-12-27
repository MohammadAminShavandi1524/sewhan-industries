import { useTranslations } from "next-intl";

import { productCategories } from "@/data/products.data";

import ProductCategory from "./ProductCategory";

export default function ProductsContent() {
  const t = useTranslations("ProductsPage");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("heading")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      {productCategories.map((category) => (
        <ProductCategory key={category.id} category={category} />
      ))}
    </div>
  );
}
