import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { Product } from "@/data/products.data";

type Props = {
  product: Product;
};

export default function ProductCard({ product }: Props) {
  const t = useTranslations("ProductsPage");

  const title = t(`Items.${product.key}.title`);

  return (
    <li className="flex h-full flex-col border border-border bg-background">
      <Link
        href={`/products/${product.slug}`}
        className="group flex h-full flex-col"
      >
        <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-secondary-bg">
          {product.image ? (
            <Image
              src={product.image}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 300px"
              className="object-contain"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-border/60" />
          )}
        </div>

        <div className="flex flex-1 items-center justify-center px-3 py-4">
          <h3 className="text-center text-[14px] leading-relaxed group-hover:text-accent group-hover:underline">
            {title}
          </h3>
        </div>
      </Link>
    </li>
  );
}
