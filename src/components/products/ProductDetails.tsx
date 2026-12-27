import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { Product } from "@/data/products.data";

import ProductSpecifications from "./ProductSpecifications";

type Props = {
  product: Product;
};

export default function ProductDetails({ product }: Props) {
  const t = useTranslations("ProductsPage");

  const title = t(`Items.${product.key}.title`);

  const paragraphs = product.hasOverview
    ? (t.raw(`Items.${product.key}.paragraphs`) as string[])
    : [];

  const applications = product.hasApplications
    ? (t.raw(`Items.${product.key}.applications`) as string[])
    : [];

  const documents = product.hasDocuments
    ? (t.raw(`Items.${product.key}.documents`) as string[])
    : [];

  return (
    <article className="space-y-8">
      <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
        {title}
      </h1>

      <div className="grid items-start gap-6 md:grid-cols-[40%_1fr]">
        <div className="relative aspect-[4/3] overflow-hidden border border-border bg-secondary-bg">
          {product.image ? (
            <Image
              src={product.image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 400px"
              className="object-contain"
            />
          ) : (
            <div aria-hidden="true" className="absolute inset-0 bg-border/60" />
          )}
        </div>

        <div>
          <dl className="border-t border-border text-[14px]">
            {product.code && (
              <div className="grid grid-cols-[120px_1fr] border-b border-border">
                <dt className="bg-secondary-bg px-3 py-3 font-bold text-primary">
                  {t("Details.productCode")}
                </dt>

                <dd className="px-3 py-3 font-english">{product.code}</dd>
              </div>
            )}

            <div className="grid grid-cols-[120px_1fr] border-b border-border">
              <dt className="bg-secondary-bg px-3 py-3 font-bold text-primary">
                {t("Details.category")}
              </dt>

              <dd className="px-3 py-3">
                {t(`Categories.${product.category}`)}
              </dd>
            </div>
          </dl>

          {paragraphs.length > 0 && (
            <section className="mt-6">
              <h2 className="mb-3 text-[18px]">{t("Details.overview")}</h2>

              <div className="space-y-3 text-[14px] leading-[1.9]">
                {paragraphs.map((paragraph, index) => (
                  <p key={index}>{paragraph}</p>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {product.specifications?.length ? (
        <ProductSpecifications specifications={product.specifications} />
      ) : null}

      {applications.length > 0 && (
        <section>
          <h2 className="mb-3 text-[21px]">{t("Details.applications")}</h2>

          <ul className="list-disc space-y-1.5 pl-5 text-[14px]">
            {applications.map((application) => (
              <li key={application}>{application}</li>
            ))}
          </ul>
        </section>
      )}

      {documents.length > 0 && (
        <section>
          <h2 className="mb-3 text-[21px]">{t("Details.documents")}</h2>

          <ul className="list-disc space-y-1.5 pl-5 text-[14px]">
            {documents.map((document) => (
              <li key={document}>{document}</li>
            ))}
          </ul>
        </section>
      )}

      <div className="border-t border-border pt-5">
        <Link
          href="/request-a-quote"
          className="inline-block border border-primary bg-primary px-5 py-2.5 text-[14px] text-white hover:bg-primary-hover"
        >
          {t("Details.requestQuote")}
        </Link>
      </div>
    </article>
  );
}
