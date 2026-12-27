export const languages = ["ko", "en"] as const;

export type Language = (typeof languages)[number];

export const defaultLanguage: Language = "ko";

export const companyName = "Sewhan Industries Co., Ltd.";

export const companyInfo = {
  name: "Sewhan Industries Co., Ltd.",
  koreanName: "세환산업 주식회사",
  brandName: "SEWHAN",
  abbreviation: "SWI",
  established: 2004,
  country: "Republic of Korea",
  headquarters: "Changwon, South Korea",
  email: "info@sewhan-industries.example",
  copyrightYear: 2015,
} as const;
