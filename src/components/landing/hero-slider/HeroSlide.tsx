import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import type { HeroSlideData } from "./hero-carousel.data";

type Props = {
  slide: HeroSlideData;
  active: boolean;
};

export default function HeroSlide({ slide, active }: Props) {
  const t = useTranslations(`Home.Hero.${slide.key}`);
  const heroT = useTranslations("Home.Hero");

  const Heading = slide.id === 1 ? "h1" : "h2";

  return (
    <div
      role="group"
      aria-roledescription={heroT("slideLabel")}
      aria-label={`${slide.id} / 3`}
      aria-hidden={!active}
      inert={!active}
      className="relative min-w-0 flex-[0_0_100%]"
    >
      <div className="relative flex h-[410px] items-center overflow-hidden bg-primary md:h-[440px] lg:h-[460px] xl:h-[480px]">
        <Image
          src={slide.image}
          alt=""
          fill
          sizes="100vw"
          loading={slide.id === 1 ? "eager" : "lazy"}
          fetchPriority={slide.id === 1 ? "high" : "auto"}
          className="object-cover object-center"
        />

        <div aria-hidden="true" className="absolute inset-0 bg-black/50" />

        <div className="site-container relative z-10">
          <div className="max-w-[740px] px-5 pb-8 sm:px-8 lg:px-10">
            <Heading className="text-[30px] leading-[1.25] font-bold text-white sm:text-[38px] lg:text-[42px]">
              {t("title")}
            </Heading>

            <p className="mt-5 max-w-[620px] text-[14px] leading-[1.8] text-white md:text-[16px]">
              {t("description")}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-2.5">
              <Link
                href={slide.primaryHref}
                className="inline-flex min-h-11 items-center justify-center border border-accent bg-accent px-5 py-2.5 text-[13px] font-bold text-white hover:bg-accent-hover"
              >
                {t("primaryButton")}
              </Link>

              {slide.secondaryHref && (
                <Link
                  href={slide.secondaryHref}
                  className="inline-flex min-h-11 items-center justify-center border border-white bg-black/10 px-5 py-2.5 text-[13px] font-bold text-white hover:bg-white hover:text-primary"
                >
                  {t("secondaryButton")}
                </Link>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
