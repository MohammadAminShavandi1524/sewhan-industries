"use client";

import { useCallback, useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import useEmblaCarousel from "embla-carousel-react";

import HeroSlide from "./HeroSlide";
import HeroControls from "./HeroControls";

import { heroSlides, HERO_AUTOPLAY_DELAY } from "./hero-carousel.data";

export default function HeroCarousel() {
  const t = useTranslations("Home.Hero");

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "start",
    direction: "ltr",
    duration: 25,
    breakpoints: {
      "(prefers-reduced-motion: reduce)": {
        duration: 0,
      },
    },
  });

  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isHovered, setIsHovered] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  /* Keep pagination synchronized */

  useEffect(() => {
    if (!emblaApi) return;

    function updateSelectedIndex() {
      if (!emblaApi) return;

      setSelectedIndex(emblaApi.selectedScrollSnap());
    }

    updateSelectedIndex();

    emblaApi.on("select", updateSelectedIndex);
    emblaApi.on("reInit", updateSelectedIndex);

    return () => {
      emblaApi.off("select", updateSelectedIndex);
      emblaApi.off("reInit", updateSelectedIndex);
    };
  }, [emblaApi]);

  /* Respect reduced motion preference */

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    function handlePreferenceChange() {
      if (mediaQuery.matches) {
        setIsPlaying(false);
      }
    }

    handlePreferenceChange();

    mediaQuery.addEventListener("change", handlePreferenceChange);

    return () => {
      mediaQuery.removeEventListener("change", handlePreferenceChange);
    };
  }, []);

  /* Automatic slide rotation */

  useEffect(() => {
    if (!emblaApi || !isPlaying || isHovered || isFocused) {
      return;
    }

    const timer = window.setInterval(() => {
      if (!document.hidden) {
        emblaApi.scrollNext();
      }
    }, HERO_AUTOPLAY_DELAY);

    return () => {
      window.clearInterval(timer);
    };
  }, [emblaApi, isPlaying, isHovered, isFocused, selectedIndex]);

  const scrollPrevious = useCallback(() => {
    emblaApi?.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    emblaApi?.scrollNext();
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
    },
    [emblaApi],
  );

  function toggleAutoplay() {
    setIsPlaying((previous) => !previous);
  }

  return (
    <section
      role="region"
      aria-roledescription={t("carouselLabel")}
      aria-label={t("label")}
      className="relative w-full overflow-hidden border-b-4 border-accent bg-primary"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) {
          setIsFocused(false);
        }
      }}
    >
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex touch-pan-y touch-pinch-zoom">
          {heroSlides.map((slide, index) => (
            <HeroSlide
              key={slide.id}
              slide={slide}
              active={selectedIndex === index}
            />
          ))}
        </div>
      </div>

      <HeroControls
        selectedIndex={selectedIndex}
        slideCount={heroSlides.length}
        isPlaying={isPlaying}
        onPrevious={scrollPrevious}
        onNext={scrollNext}
        onSelect={scrollTo}
        onToggleAutoplay={toggleAutoplay}
      />
    </section>
  );
}
