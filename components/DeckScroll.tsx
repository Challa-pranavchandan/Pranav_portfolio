"use client";

import { type ReactNode, useEffect, useRef } from "react";

type DeckScrollProps = {
  children: ReactNode;
};

function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

export function DeckScroll({ children }: DeckScrollProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    let rafId: number | null = null;
    let inView = false;

    const updateCards = () => {
      rafId = null;
      const items = Array.from(
        root.querySelectorAll<HTMLElement>("[data-deck-item]"),
      );
      if (items.length < 2) return;

      for (let i = 0; i < items.length - 1; i += 1) {
        const current = items[i];
        const next = items[i + 1];
        const cardRect = current.getBoundingClientRect();
        const nextRect = next.getBoundingClientRect();
        const nextStickyTop = parseFloat(getComputedStyle(next).top) || 0;

        const travelDistance = Math.max(cardRect.bottom - nextStickyTop, 1);
        const progress = clamp(
          (cardRect.bottom - nextRect.top) / travelDistance,
          0,
          1,
        );

        const scale = 1 - progress * 0.05;
        const dim = progress * 0.06;

        current.style.setProperty("--scale", scale.toFixed(4));
        current.style.setProperty("--dim", dim.toFixed(4));
      }
    };

    const scheduleUpdate = () => {
      if (!inView || rafId !== null) return;
      rafId = requestAnimationFrame(updateCards);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        inView = entry.isIntersecting;
        if (inView) {
          scheduleUpdate();
          window.addEventListener("scroll", scheduleUpdate, { passive: true });
          window.addEventListener("resize", scheduleUpdate, { passive: true });
        } else {
          window.removeEventListener("scroll", scheduleUpdate);
          window.removeEventListener("resize", scheduleUpdate);
          if (rafId !== null) {
            cancelAnimationFrame(rafId);
            rafId = null;
          }
        }
      },
      { threshold: 0 },
    );

    observer.observe(root);

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return <div ref={rootRef}>{children}</div>;
}
