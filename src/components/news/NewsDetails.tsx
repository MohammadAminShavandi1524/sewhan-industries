import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { formatNewsDate, type NewsItem } from "@/data/news.data";

type Props = {
  item: NewsItem;
};

export default function NewsDetails({ item }: Props) {
  const t = useTranslations("News");
  const locale = useLocale();

  const paragraphs = t.raw(`Items.${item.id}.paragraphs`) as string[];

  return (
    <article>
      <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
        {t(`Items.${item.id}.title`)}
      </h1>

      <div className="flex items-center gap-3 border-b border-border bg-secondary-bg px-4 py-3 text-[13px]">
        <span className="font-bold text-primary">
          {locale === "ko" ? "등록일" : "Date"}
        </span>

        <time
          dateTime={item.date}
          className="font-english text-muted-foreground"
        >
          {formatNewsDate(item.date)}
        </time>
      </div>

      <div className="min-h-40 space-y-4 py-7 text-[14px] leading-[1.9]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="flex justify-center border-t border-border pt-5">
        <Link
          href="/news"
          className="inline-block border border-primary bg-primary px-6 py-2.5 text-[14px] text-white hover:bg-primary-hover"
        >
          {locale === "ko" ? "목록" : "Back to List"}
        </Link>
      </div>
    </article>
  );
}
