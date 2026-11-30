"use client";

import { type CSSProperties, useId, useState } from "react";
import { Chip } from "@/components/Chip";

type DeckStackChipsProps = {
  stack: string[];
  initialCount?: number;
};

/** Renders project stack chips with an interactive +N toggle to reveal remaining items. */
export function DeckStackChips({
  stack,
  initialCount = 5,
}: DeckStackChipsProps) {
  const [expanded, setExpanded] = useState(false);
  const listId = useId();

  if (stack.length === 0) {
    return null;
  }

  const initialItems = stack.slice(0, initialCount);
  const extraCount = Math.max(0, stack.length - initialItems.length);
  const visibleItems = expanded ? stack : initialItems;

  return (
    <ul id={listId} className="mt-5 flex flex-wrap items-center gap-2">
      {visibleItems.map((item, index) => {
        const isExtra = index >= initialCount;
        const extraIndex = index - initialCount;

        return (
          <li
            key={`${item}-${index}`}
            style={
              isExtra
                ? ({
                    "--stagger": `${Math.min(extraIndex * 35, 210)}ms`,
                  } as CSSProperties)
                : undefined
            }
            className={isExtra ? "deck-stack-chip-in" : undefined}
          >
            <Chip className="rounded-md font-mono text-[12px]">{item}</Chip>
          </li>
        );
      })}

      {extraCount > 0 ? (
        <li>
          <button
            type="button"
            aria-expanded={expanded}
            aria-controls={listId}
            aria-label={
              expanded
                ? "Show fewer technologies"
                : `Show ${extraCount} more ${extraCount === 1 ? "technology" : "technologies"}`
            }
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex cursor-pointer items-center rounded-md bg-hero-pill px-3 py-1 font-mono text-[12px] font-medium text-hero-ink transition-colors duration-150 hover:bg-hero-ink hover:text-paper"
          >
            {expanded ? "Show less" : `+${extraCount}`}
          </button>
        </li>
      ) : null}
    </ul>
  );
}
