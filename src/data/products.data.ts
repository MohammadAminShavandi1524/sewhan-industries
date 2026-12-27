export type ProductCategoryKey =
  | "precisionMachinedParts"
  | "shaftsBushings"
  | "flangesHousings"
  | "customComponents"
  | "jigsFixtures";

export type ProductSpecification = {
  label: string;
  value: string;
  translated?: boolean;
};

export type Product = {
  key: string;
  slug: string;
  category: ProductCategoryKey;
  code?: string;
  image?: string;
  hasOverview?: boolean;
  hasApplications?: boolean;
  hasDocuments?: boolean;
  specifications?: ProductSpecification[];
};

export const productCategories = [
  {
    key: "precisionMachinedParts",
    id: "precision-machined-parts",
  },
  {
    key: "shaftsBushings",
    id: "shafts-bushings",
  },
  {
    key: "flangesHousings",
    id: "flanges-housings",
  },
  {
    key: "customComponents",
    id: "custom-components",
  },
  {
    key: "jigsFixtures",
    id: "jigs-fixtures",
  },
] as const;

export const products: Product[] = [
  // Precision Machined Parts

  {
    key: "aluminumMountingPlate",
    slug: "aluminum-mounting-plate",
    category: "precisionMachinedParts",
  },
  {
    key: "precisionSupportBracket",
    slug: "precision-support-bracket",
    category: "precisionMachinedParts",
  },
  {
    key: "precisionMountingPlate",
    slug: "precision-mounting-plate",
    category: "precisionMachinedParts",
    code: "SWI-MP-003",
    hasOverview: true,
    specifications: [
      {
        label: "material",
        value: "SUS304",
      },
      {
        label: "process",
        value: "cncMilling",
        translated: true,
      },
      {
        label: "dimensions",
        value: "250 × 180 × 15 mm",
      },
      {
        label: "surfaceFinish",
        value: "Ra 1.6 μm",
      },
      {
        label: "surfaceTreatment",
        value: "passivation",
        translated: true,
      },
      {
        label: "customization",
        value: "available",
        translated: true,
      },
    ],
  },

  // Shafts & Bushings

  {
    key: "precisionDriveShaft",
    slug: "precision-drive-shaft",
    category: "shaftsBushings",
    code: "SWI-SH-001",
    hasOverview: true,
    hasApplications: true,
    hasDocuments: true,
    specifications: [
      {
        label: "material",
        value: "SCM440",
      },
      {
        label: "process",
        value: "cncTurningGrinding",
        translated: true,
      },
      {
        label: "diameter",
        value: "35 mm",
      },
      {
        label: "overallLength",
        value: "240 mm",
      },
      {
        label: "surfaceFinish",
        value: "Ra 0.8 μm",
      },
      {
        label: "criticalTolerance",
        value: "±0.01 mm",
      },
      {
        label: "heatTreatment",
        value: "uponRequest",
        translated: true,
      },
      {
        label: "customization",
        value: "available",
        translated: true,
      },
    ],
  },
  {
    key: "stainlessSteelShaft",
    slug: "stainless-steel-shaft",
    category: "shaftsBushings",
  },
  {
    key: "bronzeBushing",
    slug: "bronze-bushing",
    category: "shaftsBushings",
  },

  // Flanges & Housings

  {
    key: "aluminumBearingHousing",
    slug: "aluminum-bearing-housing",
    category: "flangesHousings",
    code: "SWI-HS-002",
    hasOverview: true,
    specifications: [
      {
        label: "material",
        value: "A6061-T6",
      },
      {
        label: "process",
        value: "cncMilling",
        translated: true,
      },
      {
        label: "dimensions",
        value: "120 × 90 × 65 mm",
      },
      {
        label: "surfaceTreatment",
        value: "clearAnodizing",
        translated: true,
      },
      {
        label: "surfaceFinish",
        value: "Ra 1.6 μm",
      },
      {
        label: "customization",
        value: "available",
        translated: true,
      },
    ],
  },
  {
    key: "motorHousing",
    slug: "motor-housing",
    category: "flangesHousings",
  },
  {
    key: "connectingFlange",
    slug: "connecting-flange",
    category: "flangesHousings",
  },

  // Custom Components

  {
    key: "roboticArmBracket",
    slug: "robotic-arm-bracket",
    category: "customComponents",
  },
  {
    key: "sensorMount",
    slug: "sensor-mount",
    category: "customComponents",
  },
  {
    key: "linearGuideSupport",
    slug: "linear-guide-support",
    category: "customComponents",
  },

  // Jigs & Fixtures

  {
    key: "machiningFixture",
    slug: "machining-fixture",
    category: "jigsFixtures",
  },
  {
    key: "assemblyJig",
    slug: "assembly-jig",
    category: "jigsFixtures",
  },
  {
    key: "inspectionFixture",
    slug: "inspection-fixture",
    category: "jigsFixtures",
  },
];

export function getProductsByCategory(category: ProductCategoryKey) {
  return products.filter((product) => product.category === category);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}
