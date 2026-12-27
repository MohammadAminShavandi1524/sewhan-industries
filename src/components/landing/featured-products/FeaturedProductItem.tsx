import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { FeaturedProduct } from "./featured-products.data";

type Props = {
  item: FeaturedProduct;
};

export default function FeaturedProductItem({ item }: Props) {
  const t = useTranslations("Home.FeaturedProducts");

  const title = t(`Items.${item.id}`);

  return (
    <li className="flex h-full flex-col border border-border bg-background">
      <Link href={item.href} className="group flex h-full flex-col">
        <div className="relative aspect-[4/3] overflow-hidden border-b border-border bg-secondary-bg">
          {item.image ? (
            <Image
              src={item.image}
              alt={title}
              fill
              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 240px"
              className="object-cover"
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
