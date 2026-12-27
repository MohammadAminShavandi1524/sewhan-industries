import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { getLatestNews, formatNewsDate } from "@/data/news.data";

export default function LatestNews() {
  const t = useTranslations("News");

  const latestNews = getLatestNews(3);

  return (
    <section
      id="latest-news"
      aria-labelledby="latest-news-title"
      className="bg-background py-9 md:py-11"
    >
      <div className="site-container">
        <h2
          id="latest-news-title"
          className="border-b-2 border-primary pb-3 text-[22px] md:text-[26px]"
        >
          {t("title")}
        </h2>

        <ul className="mt-2">
          {latestNews.map((item) => (
            <li
              key={item.id}
              className="flex items-start justify-between gap-4 border-b border-border px-1 py-4 sm:items-center sm:px-3"
            >
              <Link
                href={`/news/${item.slug}`}
                className="text-[14px] text-foreground hover:text-accent hover:underline"
              >
                {t(`Items.${item.id}.title`)}
              </Link>

              <time
                dateTime={item.date}
                className="shrink-0 font-english text-[12px] text-muted-foreground sm:text-[13px]"
              >
                {formatNewsDate(item.date)}
              </time>
            </li>
          ))}
        </ul>

        <div className="mt-5 flex justify-end">
          <Link
            href="/news"
            className="inline-block border border-primary bg-primary px-4 py-2 text-[13px] text-white hover:bg-primary-hover"
          >
            {t("viewAll")}
          </Link>
        </div>
      </div>
    </section>
  );
}
