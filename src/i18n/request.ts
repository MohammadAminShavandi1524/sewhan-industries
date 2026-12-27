import { hasLocale } from "next-intl";
import { getRequestConfig } from "next-intl/server";

import { routing } from "./routing";

export default getRequestConfig(async ({ requestLocale }) => {
  const requested = await requestLocale;

  const locale = hasLocale(routing.locales, requested)
    ? requested
    : routing.defaultLocale;

  const [
    commonMessages,
    aboutMessages,
    capabilitiesMessages,
    productsMessages,
    industriesMessages,
    facilitiesMessages,
    qualityMessages,
    contactMessages,
    rfqMessages,
    careersMessages,
    faqMessages,
    privacyMessages,
  ] = await Promise.all([
    import(`../../messages/${locale}.json`),
    import(`../../messages/about/${locale}.json`),
    import(`../../messages/capabilities/${locale}.json`),
    import(`../../messages/products/${locale}.json`),
    import(`../../messages/industries/${locale}.json`),
    import(`../../messages/facilities/${locale}.json`),
    import(`../../messages/quality/${locale}.json`),
    import(`../../messages/contact/${locale}.json`),
    import(`../../messages/rfq/${locale}.json`),
    import(`../../messages/careers/${locale}.json`),
    import(`../../messages/faq/${locale}.json`),
    import(`../../messages/privacy/${locale}.json`),
  ]);

  return {
    locale,
    messages: {
      ...commonMessages.default,
      About: aboutMessages.default,
      CapabilitiesPage: capabilitiesMessages.default,
      ProductsPage: productsMessages.default,
      IndustriesPage: industriesMessages.default,
      FacilitiesPage: facilitiesMessages.default,
      QualityPage: qualityMessages.default,
      ContactPage: contactMessages.default,
      RFQPage: rfqMessages.default,
      CareersPage: careersMessages.default,
      FAQPage: faqMessages.default,
      PrivacyPage: privacyMessages.default,
    },
  };
});
