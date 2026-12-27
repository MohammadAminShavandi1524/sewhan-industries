export type FooterLink = {
  label: string;
  href: string;
};

export type FooterColumnData = {
  title: string;
  links: FooterLink[];
};

export const footerNavigation: FooterColumnData[] = [
  {
    title: "company",
    links: [
      {
        label: "aboutUs",
        href: "/about-us",
      },
      {
        label: "history",
        href: "/about-us#history",
      },
      {
        label: "facilities",
        href: "/facilities",
      },
      {
        label: "qualityManagement",
        href: "/quality",
      },
      {
        label: "careers",
        href: "/careers",
      },
      {
        label: "news",
        href: "/news",
      },
    ],
  },
  {
    title: "capabilities",
    links: [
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
    ],
  },
  {
    title: "support",
    links: [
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
      {
        label: "privacyPolicy",
        href: "/privacy-policy",
      },
      {
        label: "sitemap",
        href: "/sitemap",
      },
    ],
  },
];

export const footerBottomLinks: FooterLink[] = [
  {
    label: "privacyPolicy",
    href: "/privacy-policy",
  },
  {
    label: "termsOfUse",
    href: "/privacy-policy#terms-of-use",
  },
  {
    label: "sitemap",
    href: "/sitemap",
  },
];
