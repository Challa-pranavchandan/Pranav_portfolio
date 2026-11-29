"use client";

import {
  type CSSProperties,
  type KeyboardEvent,
  type PointerEvent,
  type ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeftIcon, ArrowRightIcon, MailIcon } from "@/components/icons";

type OpenForDeckProps = {
  header: ReactNode;
  panels: ReactNode[];
  cardFaces: ReactNode[];
  titles: string[];
};

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

function getWrappedOffset(index: number, activeIndex: number, total: number): number {
  let offset = index - activeIndex;
  if (offset > total / 2) offset -= total;
  if (offset < -total / 2) offset += total;
  return offset;
}

export function OpenForDeck({
  header,
  panels,
  cardFaces,
  titles,
}: OpenForDeckProps) {
  const total = titles.length;
  const [activeIndex, setActiveIndex] = useState(0);
  const [hasChanged, setHasChanged] = useState(false);

  const stageRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipeStartRef = useRef<{ x: number; y: number; pointerId: number } | null>(
    null,
  );
  const rafRef = useRef<number | null>(null);

  const selectIndex = useCallback(
    (nextIndex: number) => {
      const normalized = ((nextIndex % total) + total) % total;
      setActiveIndex((prev) => {
        if (prev !== normalized) {
          setHasChanged(true);
        }
        return normalized;
      });
    },
    [total],
  );

  const resetTilt = useCallback(() => {
    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
      rafRef.current = null;
    }
    const activeTab = tabRefs.current[activeIndex];
    if (activeTab) {
      activeTab.style.setProperty("--rx", "0deg");
      activeTab.style.setProperty("--ry", "0deg");
    }
  }, [activeIndex]);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    // Clear tilt when active card changes
    for (const tab of tabRefs.current) {
      if (tab) {
        tab.style.setProperty("--rx", "0deg");
        tab.style.setProperty("--ry", "0deg");
      }
    }
  }, [activeIndex]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    let targetIndex: number | null = null;
    if (event.key === "ArrowRight") {
      targetIndex = (activeIndex + 1) % total;
    } else if (event.key === "ArrowLeft") {
      targetIndex = (activeIndex - 1 + total) % total;
    } else if (event.key === "Home") {
      targetIndex = 0;
    } else if (event.key === "End") {
      targetIndex = total - 1;
    }

    if (targetIndex !== null) {
      event.preventDefault();
      selectIndex(targetIndex);
      tabRefs.current[targetIndex]?.focus();
    }
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    swipeStartRef.current = {
      x: event.clientX,
      y: event.clientY,
      pointerId: event.pointerId,
    };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStartRef.current;
    swipeStartRef.current = null;
    if (!start || start.pointerId !== event.pointerId) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) >= 40 && Math.abs(dx) > Math.abs(dy)) {
      if (dx < 0) {
        selectIndex(activeIndex + 1);
      } else {
        selectIndex(activeIndex - 1);
      }
    }
  };

  const handlePointerCancel = () => {
    swipeStartRef.current = null;
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (
      typeof window !== "undefined" &&
      !window.matchMedia(
        "(hover: hover) and (min-width: 640px) and (prefers-reduced-motion: no-preference)",
      ).matches
    ) {
      return;
    }

    const stage = stageRef.current;
    const activeTab = tabRefs.current[activeIndex];
    if (!stage || !activeTab) return;

    const rect = stage.getBoundingClientRect();
    const nx = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
    const ny = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
    const clampedX = Math.max(-1, Math.min(1, nx));
    const clampedY = Math.max(-1, Math.min(1, ny));

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }

    rafRef.current = requestAnimationFrame(() => {
      activeTab.style.setProperty("--rx", `${(-clampedY * 4).toFixed(2)}deg`);
      activeTab.style.setProperty("--ry", `${(clampedX * 4).toFixed(2)}deg`);
      rafRef.current = null;
    });
  };

  return (
    <div className="flex flex-col items-center gap-12 lg:grid lg:grid-cols-2 lg:items-center lg:gap-16">
      <div className="w-full max-w-[560px] lg:max-w-none">
        {header}

        <div className="mt-8 rounded-2xl border border-card-line border-l-[3px] border-l-hero-ink bg-paper p-6 shadow-sm">
          <div className="grid grid-cols-1 grid-rows-1">
            {panels.map((panel, index) => {
              const isActive = index === activeIndex;
              return (
                <div
                  key={titles[index]}
                  id={`open-for-panel-${index}`}
                  role="tabpanel"
                  aria-labelledby={`open-for-tab-${index}`}
                  aria-hidden={!isActive}
                  inert={!isActive || undefined}
                  className={`col-start-1 row-start-1 motion-safe:transition-opacity motion-safe:duration-200 ${
                    isActive
                      ? "visible opacity-100"
                      : "invisible pointer-events-none opacity-0"
                  }`}
                >
                  {panel}
                </div>
              );
            })}
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => selectIndex(activeIndex - 1)}
              aria-label="Previous service"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-card-line bg-paper text-hero-ink transition-colors hover:border-chip-border-hover hover:bg-hero-bg"
            >
              <ArrowLeftIcon className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={() => selectIndex(activeIndex + 1)}
              aria-label="Next service"
              className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-card-line bg-paper text-hero-ink transition-colors hover:border-chip-border-hover hover:bg-hero-bg"
            >
              <ArrowRightIcon className="h-4 w-4" />
            </button>

            <span
              aria-hidden="true"
              className="ml-1 font-mono text-[13px] text-label-muted"
            >
              {padTwo(activeIndex + 1)} / {padTwo(total)}
            </span>
          </div>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl bg-hero-ink px-5 py-3 font-[family-name:var(--font-hero)] text-[14px] font-medium text-paper shadow-[0_8px_20px_rgba(15,23,42,0.18)] transition-colors hover:bg-nav-ink-hover"
          >
            <MailIcon className="h-4 w-4" />
            <span>Start a project</span>
          </a>
        </div>
      </div>

      <div className="flex w-full flex-col items-center">
        <div
          ref={stageRef}
          role="tablist"
          aria-label="Services"
          onKeyDown={handleKeyDown}
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={handlePointerCancel}
          onPointerMove={handlePointerMove}
          onPointerLeave={resetTilt}
          className="open-for-stage relative mx-auto h-[320px] w-full max-w-[460px] touch-pan-y select-none [perspective:1200px] sm:h-[420px]"
        >
          {cardFaces.map((face, index) => {
            const isActive = index === activeIndex;
            const offset = getWrappedOffset(index, activeIndex, total);
            const absOffset = Math.abs(offset);

            return (
              <button
                key={titles[index]}
                ref={(el) => {
                  tabRefs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`open-for-tab-${index}`}
                aria-selected={isActive}
                aria-controls={`open-for-panel-${index}`}
                aria-label={titles[index]}
                tabIndex={isActive ? 0 : -1}
                data-collapsed={absOffset > 2 ? "true" : undefined}
                onClick={() => {
                  if (!isActive) {
                    selectIndex(index);
                  }
                }}
                style={
                  {
                    "--o": offset,
                    "--abs": absOffset,
                  } as CSSProperties
                }
                className={`open-for-card absolute bottom-0 left-1/2 -ml-[85px] flex h-[240px] w-[170px] flex-col justify-between overflow-hidden rounded-3xl p-4 text-left sm:-ml-[105px] sm:h-[290px] sm:w-[210px] sm:p-5 ${
                  isActive
                    ? "cursor-default ring-1 ring-white/90 shadow-[0_30px_60px_rgba(15,23,42,0.25)]"
                    : "cursor-pointer shadow-[0_14px_30px_rgba(15,23,42,0.16)]"
                }`}
              >
                {face}
                <span
                  aria-hidden="true"
                  className="relative z-10 font-mono text-[11px] tracking-widest text-white/75"
                >
                  {isActive ? "NOW SHOWING" : "TAP TO VIEW"}
                </span>
              </button>
            );
          })}
        </div>

        <p
          aria-hidden="true"
          className="mt-5 text-center font-mono text-[11px] tracking-widest text-[#888888]"
        >
          <span className="hidden [@media(hover:hover)]:inline">
            HOVER TO FAN · CLICK A CARD · ← → KEYS
          </span>
          <span className="inline [@media(hover:hover)]:hidden">
            TAP A CARD · SWIPE
          </span>
        </p>

        <div className="sr-only" aria-live="polite" aria-atomic="true">
          {hasChanged
            ? `Service ${activeIndex + 1} of ${total}: ${titles[activeIndex]}`
            : ""}
        </div>
      </div>
    </div>
  );
}
