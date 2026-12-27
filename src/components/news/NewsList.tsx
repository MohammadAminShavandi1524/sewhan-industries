import { useLocale, useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { getAllNews, formatNewsDate } from "@/data/news.data";

export default function NewsList() {
  const t = useTranslations("News");
  const locale = useLocale();

  const items = getAllNews();

  const labels =
    locale === "ko"
      ? {
          number: "번호",
          title: "제목",
          date: "등록일",
        }
      : {
          number: "No.",
          title: "Title",
          date: "Date",
        };

  return (
    <section>
      <h1 className="mb-6 text-[24px] md:text-[28px]">{t("title")}</h1>

      <table className="classic-table">
        <thead>
          <tr>
            <th scope="col" className="hidden w-16 sm:table-cell">
              {labels.number}
            </th>

            <th scope="col">{labels.title}</th>

            <th scope="col" className="w-28 sm:w-32">
              {labels.date}
            </th>
          </tr>
        </thead>

        <tbody>
          {items.map((item, index) => (
            <tr key={item.id} className="hover:bg-secondary-bg">
              <td className="hidden text-[13px] text-muted-foreground sm:table-cell">
                {items.length - index}
              </td>

              <td className="text-[14px]">
                <Link
                  href={`/news/${item.slug}`}
                  className="hover:text-accent hover:underline"
                >
                  {t(`Items.${item.id}.title`)}
                </Link>
              </td>

              <td className="font-english text-[12px] whitespace-nowrap text-muted-foreground sm:text-[13px]">
                <time dateTime={item.date}>{formatNewsDate(item.date)}</time>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
