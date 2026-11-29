"use client";

import { type ReactNode, useEffect, useRef, useState } from "react";
import { LayersIcon } from "@/components/icons";

type TechStackFilterProps = {
  categories: string[];
  categoryCounts: Record<string, number>;
  totalCount: number;
  children: ReactNode;
};

export function TechStackFilter({
  categories,
  categoryCounts,
  totalCount,
  children,
}: TechStackFilterProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const listContainerRef = useRef<HTMLDivElement>(null);
  const hasInteractedRef = useRef(false);

  const visibleCount =
    activeCategory === "All"
      ? totalCount
      : (categoryCounts[activeCategory] ?? 0);

  useEffect(() => {
    if (!hasInteractedRef.current) return;
    const container = listContainerRef.current;
    if (!container) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const chips = container.querySelectorAll<HTMLElement>("[data-category]");

    let visibleIndex = 0;
    chips.forEach((chip) => {
      const matches =
        activeCategory === "All" || chip.dataset.category === activeCategory;

      if (matches) {
        chip.removeAttribute("data-hidden");
        if (!prefersReducedMotion) {
          chip.removeAttribute("data-entering");
          void chip.offsetWidth;
          const staggerMs = Math.min(visibleIndex * 20, 300);
          chip.style.setProperty("--stagger", `${staggerMs}ms`);
          chip.setAttribute("data-entering", "true");
        } else {
          chip.removeAttribute("data-entering");
        }
        visibleIndex += 1;
      } else {
        chip.setAttribute("data-hidden", "true");
        chip.removeAttribute("data-entering");
      }
    });
  }, [activeCategory]);

  const handleSelect = (category: string) => {
    hasInteractedRef.current = true;
    setActiveCategory(category);
  };

  const allFilters = ["All", ...categories];

  return (
    <div className="mt-8">
      <div className="no-scrollbar max-w-full overflow-x-auto [mask-image:linear-gradient(to_right,black_calc(100%-24px),transparent)] sm:[mask-image:none]">
        <div
          role="group"
          aria-label="Filter skills by category"
          className="inline-flex w-max snap-x items-center gap-1 rounded-2xl border border-card-line bg-hero-bg p-1.5 sm:flex-wrap"
        >
          {allFilters.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => handleSelect(category)}
                className={`inline-flex shrink-0 snap-start items-center gap-2 rounded-xl px-4 py-2 font-[family-name:var(--font-hero)] text-[14px] font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-hero-ink text-paper shadow-sm"
                    : "bg-transparent text-label-muted hover:bg-paper hover:text-hero-ink"
                }`}
              >
                {category === "All" ? (
                  <LayersIcon className="h-4 w-4 shrink-0" />
                ) : null}
                <span>{category}</span>
              </button>
            );
          })}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">
        Showing {visibleCount} of {totalCount} skills
      </p>

      <div ref={listContainerRef}>{children}</div>
    </div>
  );
}
