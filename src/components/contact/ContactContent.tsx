import { useTranslations } from "next-intl";

import ContactInformation from "./ContactInformation";
import ContactForm from "./ContactForm";

export default function ContactContent() {
  const t = useTranslations("ContactPage");

  return (
    <div className="space-y-8">
      <div>
        <h1 className="border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
          {t("title")}
        </h1>

        <p className="mt-5 text-[14px] leading-[1.9]">{t("description")}</p>
      </div>

      <ContactInformation />

      <ContactForm />
    </div>
  );
}
