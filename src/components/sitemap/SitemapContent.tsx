import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

const sitemapGroups = [
  {
    title: "aboutUs",
    href: "/about-us",
    items: [
      {
        label: "companyOverview",
        href: "/about-us#company-overview",
      },
      {
        label: "ceoMessage",
        href: "/about-us#ceo-message",
      },
      {
        label: "history",
        href: "/about-us#history",
      },
      {
        label: "visionValues",
        href: "/about-us#vision-values",
      },
    ],
  },
  {
    title: "capabilities",
    href: "/capabilities",
    items: [
      {
        label: "cncMilling",
        href: "/capabilities#cnc-milling",
      },
      {
        label: "cncTurning",
        href: "/capabilities#cnc-turning",
      },
      {
        label: "fiveAxisMachining",
        href: "/capabilities#5-axis-machining",
      },
      {
        label: "precisionGrinding",
        href: "/capabilities#precision-grinding",
      },
      {
        label: "surfaceTreatment",
        href: "/capabilities#surface-treatment",
      },
      {
        label: "assemblyServices",
        href: "/capabilities#assembly-services",
      },
      {
        label: "materials",
        href: "/capabilities#materials",
      },
      {
        label: "industries",
        href: "/industries",
      },
    ],
  },
  {
    title: "products",
    href: "/products",
    items: [
      {
        label: "precisionMachinedParts",
        href: "/products#precision-machined-parts",
      },
      {
        label: "shaftsBushings",
        href: "/products#shafts-bushings",
      },
      {
        label: "flangesHousings",
        href: "/products#flanges-housings",
      },
      {
        label: "customComponents",
        href: "/products#custom-components",
      },
      {
        label: "jigsFixtures",
        href: "/products#jigs-fixtures",
      },
    ],
  },
  {
    title: "qualityFacilities",
    href: "/quality",
    items: [
      {
        label: "qualityManagement",
        href: "/quality",
      },
      {
        label: "manufacturingEquipment",
        href: "/facilities#manufacturing-equipment",
      },
      {
        label: "inspectionEquipment",
        href: "/facilities#inspection-equipment",
      },
      {
        label: "productionProcess",
        href: "/facilities#production-process",
      },
    ],
  },
  {
    title: "news",
    href: "/news",
    items: [],
  },
  {
    title: "contactUs",
    href: "/contact-us",
    items: [
      {
        label: "contactUs",
        href: "/contact-us",
      },
      {
        label: "requestQuote",
        href: "/request-a-quote",
      },
      {
        label: "faq",
        href: "/faq",
      },
    ],
  },
] as const;

const additionalLinks = [
  {
    label: "careers",
    href: "/careers",
  },
  {
    label: "privacyPolicy",
    href: "/privacy-policy",
  },
  {
    label: "termsOfUse",
    href: "/privacy-policy#terms-of-use",
  },
] as const;

export default function SitemapContent() {
  const navigation = useTranslations("Header.Navigation");
  const footer = useTranslations("Footer");

  return (
    <section>
      <h1 className="mb-7 border-b-2 border-primary pb-4 text-[24px] md:text-[28px]">
        {footer("Links.sitemap")}
      </h1>

      <nav aria-label={footer("Links.sitemap")}>
        <div className="grid items-start gap-x-8 gap-y-7 sm:grid-cols-2 lg:grid-cols-3">
          {sitemapGroups.map((group) => (
            <section key={group.title}>
              <h2 className="border-b border-border-secondary bg-secondary-bg px-4 py-3 text-[17px]">
                <Link
                  href={group.href}
                  className="hover:text-accent hover:underline"
                >
                  {navigation(group.title)}
                </Link>
              </h2>

              {group.items.length > 0 && (
                <ul className="list-disc space-y-2 py-4 pr-3 pl-8 text-[14px]">
                  {group.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="hover:text-accent hover:underline"
                      >
                        {navigation(item.label)}
                      </Link>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-border pt-5 text-[14px]">
          <li>
            <Link href="/" className="hover:text-accent hover:underline">
              {navigation("home")}
            </Link>
          </li>

          {additionalLinks.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="hover:text-accent hover:underline"
              >
                {footer(`Links.${item.label}`)}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </section>
  );
}
