export type FeaturedProduct = {
  id: string;
  href: string;
  image?: string;
};

export const featuredProducts: FeaturedProduct[] = [
  {
    id: "precisionMachinedParts",
    href: "/products#precision-machined-parts",
  },
  {
    id: "shaftsBushings",
    href: "/products#shafts-bushings",
  },
  {
    id: "flangesHousings",
    href: "/products#flanges-housings",
  },
  {
    id: "customComponents",
    href: "/products#custom-components",
  },
  {
    id: "jigsFixtures",
    href: "/products#jigs-fixtures",
  },
];
