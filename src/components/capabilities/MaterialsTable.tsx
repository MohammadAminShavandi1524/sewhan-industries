import { useTranslations } from "next-intl";

import { machiningMaterials } from "./capabilities.data";

export default function MaterialsTable() {
  const t = useTranslations("CapabilitiesPage.Materials");

  return (
    <section
      id="materials"
      aria-labelledby="materials-title"
      className="scroll-mt-6 border-t border-border pt-6"
    >
      <h2 id="materials-title" className="mb-5 text-[22px]">
        {t("title")}
      </h2>

      <table className="classic-table">
        <thead>
          <tr>
            <th scope="col" className="w-[40%]">
              {t("material")}
            </th>

            <th scope="col">{t("grades")}</th>
          </tr>
        </thead>

        <tbody>
          {machiningMaterials.map((item) => (
            <tr key={item.key}>
              <th scope="row" className="text-[14px]">
                {t(`Items.${item.key}`)}
              </th>

              <td className="font-english text-[14px]">{item.grades}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
