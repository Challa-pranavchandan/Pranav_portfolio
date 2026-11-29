"use client";

import { ArrowUpIcon } from "@/components/icons";

export function BackToTop() {
  const handleClick = () => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: prefersReducedMotion ? "auto" : "smooth",
    });

    const target = document.getElementById("main-content") ?? document.body;
    if (!target.hasAttribute("tabindex")) {
      target.setAttribute("tabindex", "-1");
    }
    target.focus({ preventScroll: true });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className="group inline-flex min-h-[40px] cursor-pointer items-center gap-2 font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink transition-colors hover:text-nav-ink-hover"
    >
      <span>Back to top</span>
      <ArrowUpIcon className="h-4 w-4 transition-transform duration-150 motion-safe:group-hover:-translate-y-0.5" />
    </button>
  );
}
