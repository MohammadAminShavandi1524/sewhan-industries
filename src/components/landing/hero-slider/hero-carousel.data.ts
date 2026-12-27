export type HeroSlideData = {
  id: number;
  key: string;
  image: string;
  primaryHref: string;
  secondaryHref?: string;
};

export const heroSlides: HeroSlideData[] = [
  {
    id: 1,
    key: "slide01",
    image: "/images/hero/1.webp",
    primaryHref: "/capabilities",
    secondaryHref: "/request-a-quote",
  },
  {
    id: 2,
    key: "slide02",
    image: "/images/hero/2.webp",
    primaryHref: "/products",
  },
  {
    id: 3,
    key: "slide03",
    image: "/images/hero/3.webp",
    primaryHref: "/quality",
  },
];

export const HERO_AUTOPLAY_DELAY = 6000;
