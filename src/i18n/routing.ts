import { defineRouting } from "next-intl/routing";
import { defaultLanguage, languages } from "@/constants";

export const routing = defineRouting({
  locales: languages,
  defaultLocale: defaultLanguage,
  localeDetection: false,
  localePrefix: "always",
});
