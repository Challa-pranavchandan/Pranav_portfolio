"use client";

import Image from "next/image";
import { useCallback, useRef, useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon } from "@/components/icons";
import { Placeholder } from "@/components/Placeholder";
import type { ProjectMedia } from "@/content/projects";

type MediaCarouselProps = {
  items: ProjectMedia[];
  label: string;
  emptyLabel?: string;
};

export function MediaCarousel({
  items,
  label,
  emptyLabel = "Screenshots / demo video",
}: MediaCarouselProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);

  const count = items.length;

  const goPrev = useCallback(() => {
    if (count === 0) return;
    setIndex((current) => (current - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    if (count === 0) return;
    setIndex((current) => (current + 1) % count);
  }, [count]);

  if (count === 0) {
    return <Placeholder label={emptyLabel} className="aspect-[16/10] w-full" />;
  }

  const currentItem = items[index];
  const nextItem = items[(index + 1) % count];

  const handleKeyDown = (event: React.KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrev();
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }
  };

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX;
    if (endX === undefined) return;
    const diff = touchStartX.current - endX;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        goNext();
      } else {
        goPrev();
      }
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="group"
      aria-roledescription="carousel"
      aria-label={label}
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="flex flex-col items-center gap-4 md:flex-row"
    >
      <button
        type="button"
        onClick={goPrev}
        aria-label="Previous image"
        className="order-2 hidden h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:border-accent hover:text-accent md:order-1 md:inline-flex"
      >
        <ChevronLeftIcon />
      </button>

      <div className="relative order-1 aspect-[16/10] w-full overflow-hidden border-2 border-ink bg-surface md:order-2">
        {currentItem.type === "image" ? (
          <Image
            src={currentItem.src}
            alt={currentItem.alt}
            width={1200}
            height={750}
            className="h-full w-full object-cover"
          />
        ) : (
          <video
            src={currentItem.src}
            poster={currentItem.poster}
            controls
            playsInline
            aria-label={currentItem.alt}
            className="h-full w-full object-cover"
          />
        )}

        {count > 1 && nextItem.type === "image" ? (
          <Image
            src={nextItem.src}
            alt=""
            width={1200}
            height={750}
            aria-hidden="true"
            className="hidden"
          />
        ) : null}
      </div>

      <button
        type="button"
        onClick={goNext}
        aria-label="Next image"
        className="order-3 hidden h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:border-accent hover:text-accent md:inline-flex"
      >
        <ChevronRightIcon />
      </button>

      <div className="order-2 flex items-center justify-center gap-4 md:hidden">
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous image"
          className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:border-accent hover:text-accent"
        >
          <ChevronLeftIcon />
        </button>
        <button
          type="button"
          onClick={goNext}
          aria-label="Next image"
          className="inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border-2 border-ink bg-paper text-ink hover:border-accent hover:text-accent"
        >
          <ChevronRightIcon />
        </button>
      </div>

      <p className="sr-only" aria-live="polite">
        {index + 1} of {count}
      </p>
    </div>
  );
}
