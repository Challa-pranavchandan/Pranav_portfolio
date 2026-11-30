"use client";

import { type ReactNode, useEffect, useRef } from "react";

type AboutTagsRevealProps = {
  children: ReactNode;
};

/** Animates About section skill tags on scroll entry and pauses ambient motion offscreen. */
export function AboutTagsReveal({ children }: AboutTagsRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion || typeof IntersectionObserver === "undefined") {
      return;
    }

    const rect = el.getBoundingClientRect();
    if (!el.dataset.tagsState) {
      if (rect.bottom <= 0) {
        el.dataset.tagsState = "settled";
      } else if (rect.top < window.innerHeight * 0.95) {
        el.dataset.tagsState = "pop";
      } else {
        el.dataset.tagsState = "ready";
      }
    }

    el.dataset.tagsVisible =
      rect.bottom > 0 && rect.top < window.innerHeight ? "true" : "false";

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        el.dataset.tagsVisible = entry.isIntersecting ? "true" : "false";
        if (entry.isIntersecting && el.dataset.tagsState === "ready") {
          requestAnimationFrame(() => {
            el.dataset.tagsState = "in";
          });
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
