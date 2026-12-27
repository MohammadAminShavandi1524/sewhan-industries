import { useTranslations } from "next-intl";

import type { CapabilitySectionData } from "./capabilities.data";

type Props = {
  item: CapabilitySectionData;
};

export default function CapabilitySection({ item }: Props) {
  const t = useTranslations("CapabilitiesPage");

  const namespace = `Items.${item.key}`;

  const paragraphs = t.raw(`${namespace}.paragraphs`) as string[];

  const applications = item.hasApplications
    ? (t.raw(`${namespace}.applications`) as string[])
    : [];

  const processes = item.listTitle
    ? (t.raw(`${namespace}.processes`) as string[])
    : [];

  return (
    <section
      id={item.id}
      aria-labelledby={`${item.id}-title`}
      className="scroll-mt-6 border-t border-border pt-6"
    >
      <h2 id={`${item.id}-title`} className="text-[22px]">
        {t(`${namespace}.title`)}
      </h2>

      <div className="mt-4 space-y-3 text-[14px] leading-[1.9]">
        {paragraphs.map((paragraph, index) => (
          <p key={index}>{paragraph}</p>
        ))}
      </div>

      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        {applications.length > 0 && (
          <div>
            <h3 className="mb-2 text-[16px]">{t("applications")}</h3>

            <ul className="list-disc space-y-1 pl-5 text-[14px]">
              {applications.map((application) => (
                <li key={application}>{application}</li>
              ))}
            </ul>
          </div>
        )}

        {item.listTitle && processes.length > 0 && (
          <div>
            <h3 className="mb-2 text-[16px]">{t(item.listTitle)}</h3>

            <ul className="list-disc space-y-1 pl-5 text-[14px]">
              {processes.map((process) => (
                <li key={process}>{process}</li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  );
}
