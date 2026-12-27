export type NavigationChild = {
  label: string;
  href: string;
};

export type NavigationItem = {
  label: string;
  href: string;
  children?: NavigationChild[];
};

export const navigation: NavigationItem[] = [
  {
    label: "home",
    href: "/",
  },
  {
    label: "aboutUs",
    href: "/about-us",
    children: [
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
    label: "capabilities",
    href: "/capabilities",
    children: [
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
    label: "products",
    href: "/products",
    children: [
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
    label: "qualityFacilities",
    href: "/facilities",
    children: [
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
    label: "news",
    href: "/news",
  },
  {
    label: "contactUs",
    href: "/contact-us",
    children: [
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
];
