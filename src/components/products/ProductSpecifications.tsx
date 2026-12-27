import { useTranslations } from "next-intl";

import type { ProductSpecification } from "@/data/products.data";

type Props = {
  specifications: ProductSpecification[];
};

export default function ProductSpecifications({ specifications }: Props) {
  const t = useTranslations("ProductsPage");

  if (!specifications.length) {
    return null;
  }

  return (
    <section aria-labelledby="product-specifications-title">
      <h2 id="product-specifications-title" className="mb-4 text-[21px]">
        {t("Details.specifications")}
      </h2>

      <table className="classic-table">
        <tbody>
          {specifications.map((item) => (
            <tr key={item.label}>
              <th
                scope="row"
                className="w-[45%] text-[13px] sm:w-[40%] sm:text-[14px]"
              >
                {t(`Specifications.${item.label}`)}
              </th>

              <td className="text-[13px] sm:text-[14px]">
                {item.translated ? t(`Values.${item.value}`) : item.value}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
