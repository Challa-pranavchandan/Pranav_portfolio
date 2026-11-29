"use client";

import { type ReactNode, useEffect, useRef } from "react";

type TimelineProgressProps = {
  children: ReactNode;
};

export function TimelineProgress({ children }: TimelineProgressProps) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      el.style.setProperty("--progress", "100%");
      return;
    }

    let rafId: number | null = null;
    let isListening = false;

    const updateProgress = () => {
      rafId = null;
      const rect = el.getBoundingClientRect();
      const viewportAnchor = window.innerHeight * 0.6;
      const raw = (viewportAnchor - rect.top) / Math.max(rect.height, 1);
      const pct = Math.max(0, Math.min(1, raw)) * 100;
      el.style.setProperty("--progress", `${pct.toFixed(2)}%`);
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = requestAnimationFrame(updateProgress);
    };

    const startListening = () => {
      if (!isListening) {
        isListening = true;
        window.addEventListener("scroll", onScroll, { passive: true });
      }
      updateProgress();
    };

    const stopListening = () => {
      if (isListening) {
        isListening = false;
        window.removeEventListener("scroll", onScroll);
      }
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startListening();
        } else {
          updateProgress();
          stopListening();
        }
      },
      { rootMargin: "100px 0px 100px 0px" },
    );

    observer.observe(el);
    updateProgress();

    return () => {
      observer.disconnect();
      stopListening();
    };
  }, []);

  return (
    <div ref={containerRef} className="relative mt-12">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 bottom-6 left-[16px] w-px -translate-x-1/2 bg-timeline-line md:left-[36px]"
      >
        <div className="timeline-progress-fill absolute top-0 left-1/2 w-[2px] -translate-x-1/2 rounded-full" />
        <div className="timeline-progress-marker absolute left-1/2 h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-hero-ink bg-paper shadow-[0_0_0_6px_rgba(51,51,51,0.12)]" />
      </div>

      {children}
    </div>
  );
}
