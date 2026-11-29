"use client";

import { type ReactNode, useEffect, useRef } from "react";

type EducationRevealProps = {
  children: ReactNode;
};

export function EducationReveal({ children }: EducationRevealProps) {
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
    if (rect.top < window.innerHeight * 0.95) {
      return;
    }

    el.dataset.eduState = "ready";

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          requestAnimationFrame(() => {
            el.dataset.eduState = "in";
          });
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, []);

  return <div ref={ref}>{children}</div>;
}
