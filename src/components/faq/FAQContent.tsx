import { useTranslations } from "next-intl";

type FAQItem = {
  question: string;
  answer: string;
};

export default function FAQContent() {
  const t = useTranslations("FAQPage");

  const items = t.raw("items") as FAQItem[];

  return (
    <section>
      <h1 className="mb-6 text-[24px] md:text-[28px]">{t("title")}</h1>

      <div className="border-t-2 border-primary">
        {items.map((item, index) => (
          <details key={item.question} className="group border-b border-border">
            <summary className="flex cursor-pointer list-none items-center gap-3 bg-secondary-bg px-4 py-4 text-[14px] font-bold text-primary hover:text-accent [&::-webkit-details-marker]:hidden">
              <span aria-hidden="true" className="shrink-0 text-accent">
                Q{index + 1}.
              </span>

              <span className="flex-1">{item.question}</span>

              <span
                aria-hidden="true"
                className="text-[18px] font-normal group-open:hidden"
              >
                +
              </span>

              <span
                aria-hidden="true"
                className="hidden text-[18px] font-normal group-open:inline"
              >
                −
              </span>
            </summary>

            <div className="border-t border-border bg-background px-4 py-5 text-[14px] leading-[1.9] sm:px-6">
              <p>{item.answer}</p>
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}
