import { useTranslations } from "next-intl";

import { ChevronLeft, ChevronRight, Pause, Play } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  selectedIndex: number;
  slideCount: number;
  isPlaying: boolean;
  onPrevious: () => void;
  onNext: () => void;
  onSelect: (index: number) => void;
  onToggleAutoplay: () => void;
};

export default function HeroControls({
  selectedIndex,
  slideCount,
  isPlaying,
  onPrevious,
  onNext,
  onSelect,
  onToggleAutoplay,
}: Props) {
  const t = useTranslations("Home.Hero.Controls");

  return (
    <>
      {/* Previous button */}

      <button
        type="button"
        onClick={onPrevious}
        aria-label={t("previous")}
        className="absolute top-1/2 left-2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/25 text-white hover:bg-black/60 sm:flex lg:left-5 lg:size-12"
      >
        <ChevronLeft className="size-6" strokeWidth={1.5} aria-hidden="true" />
      </button>

      {/* Next button */}

      <button
        type="button"
        onClick={onNext}
        aria-label={t("next")}
        className="absolute top-1/2 right-2 z-20 hidden size-10 -translate-y-1/2 items-center justify-center border border-white/40 bg-black/25 text-white hover:bg-black/60 sm:flex lg:right-5 lg:size-12"
      >
        <ChevronRight className="size-6" strokeWidth={1.5} aria-hidden="true" />
      </button>

      {/* Pagination and autoplay */}

      <div className="absolute inset-x-0 bottom-5 z-20 flex items-center justify-center gap-1">
        {Array.from({ length: slideCount }).map((_, index) => (
          <button
            key={index}
            type="button"
            onClick={() => onSelect(index)}
            aria-label={t("goToSlide", {
              number: index + 1,
            })}
            aria-current={selectedIndex === index ? "true" : undefined}
            className="flex size-7 items-center justify-center"
          >
            <span
              aria-hidden="true"
              className={cn(
                "block size-2.5 rounded-full border border-white",
                selectedIndex === index
                  ? "bg-white"
                  : "bg-transparent hover:bg-white/50",
              )}
            />
          </button>
        ))}

        <span aria-hidden="true" className="mx-1 h-4 w-px bg-white/40" />

        <button
          type="button"
          onClick={onToggleAutoplay}
          aria-label={isPlaying ? t("pause") : t("play")}
          className="flex size-7 items-center justify-center text-white hover:bg-white/15"
        >
          {isPlaying ? (
            <Pause className="size-4" strokeWidth={2} aria-hidden="true" />
          ) : (
            <Play className="size-4" strokeWidth={2} aria-hidden="true" />
          )}
        </button>
      </div>
    </>
  );
}
