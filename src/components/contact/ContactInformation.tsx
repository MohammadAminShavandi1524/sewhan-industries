import { useTranslations } from "next-intl";

const departments = [
  {
    key: "general",
    email: "info@sewhan-industries.example",
  },
  {
    key: "sales",
    email: "sales@sewhan-industries.example",
  },
  {
    key: "engineering",
    email: "engineering@sewhan-industries.example",
  },
  {
    key: "quality",
    email: "quality@sewhan-industries.example",
  },
] as const;

export default function ContactInformation() {
  const t = useTranslations("ContactPage");

  return (
    <section id="contact-information" className="scroll-mt-6 space-y-6">
      <div>
        <h2 className="mb-3 text-[21px]">{t("Information.title")}</h2>

        <address className="text-[14px] leading-[1.9] not-italic">
          <strong className="text-primary">
            {t("Information.companyName")}
          </strong>

          <p>{t("Information.address")}</p>
        </address>
      </div>

      <table className="classic-table">
        <tbody>
          {departments.map((department) => (
            <tr key={department.key}>
              <th scope="row" className="w-[35%] text-[13px] sm:text-[14px]">
                {t(`Departments.${department.key}`)}
              </th>

              <td className="font-english text-[13px] break-all sm:text-[14px]">
                {department.email}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div>
        <h2 className="mb-2 text-[18px]">{t("BusinessHours.title")}</h2>

        <p>{t("BusinessHours.weekdays")}</p>

        <p className="text-muted-foreground">{t("BusinessHours.closed")}</p>
      </div>
    </section>
  );
}
