import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { Capability } from "./capabilities.data";

type Props = {
  item: Capability;
};

export default function CapabilityItem({ item }: Props) {
  const t = useTranslations("Home.Capabilities");

  return (
    <li className="border-r border-b border-border bg-background p-5 md:p-6">
      <h3 className="text-[17px] font-bold">
        <Link href={item.href} className="hover:text-accent hover:underline">
          {t(`Items.${item.id}.title`)}
        </Link>
      </h3>

      <p className="mt-3 text-[14px] leading-[1.8] text-foreground">
        {t(`Items.${item.id}.description`)}
      </p>
    </li>
  );
}
