"use client";

import { useRouter } from "next/navigation";
import { type RefObject, useEffect, useMemo, useRef, useState } from "react";
import { CloseIcon, SearchIcon } from "@/components/icons";

export type SearchResultItem = {
  id: string;
  label: string;
  href: string;
  category: "Section" | "Project";
};

type SearchDialogProps = {
  isOpen: boolean;
  onClose: () => void;
  items: SearchResultItem[];
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function SearchDialog({
  isOpen,
  onClose,
  items,
  triggerRef,
}: SearchDialogProps) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q),
    );
  }, [items, query]);

  const safeIndex =
    filtered.length === 0 ? -1 : Math.min(activeIndex, filtered.length - 1);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        dialog.showModal();
      }
      inputRef.current?.focus();
    } else if (dialog.open) {
      dialog.close();
      triggerRef.current?.focus();
    }
  }, [isOpen, triggerRef]);

  function handleNavigate(item: SearchResultItem) {
    onClose();
    setQuery("");
    setActiveIndex(0);

    if (item.href.startsWith("/#") && window.location.pathname === "/") {
      const targetId = item.href.slice(2);
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView();
        window.history.replaceState(null, "", item.href);
        return;
      }
    }
    router.push(item.href);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDialogElement>) {
    if (event.key === "Escape") {
      event.preventDefault();
      onClose();
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex((prev) => (prev + 1) % filtered.length);
      }
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      if (filtered.length > 0) {
        setActiveIndex(
          (prev) => (prev - 1 + filtered.length) % filtered.length,
        );
      }
    } else if (event.key === "Enter" && safeIndex >= 0) {
      event.preventDefault();
      const chosen = filtered[safeIndex];
      if (chosen) handleNavigate(chosen);
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Jump to section or project"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === dialogRef.current) {
          onClose();
        }
      }}
      onKeyDown={handleKeyDown}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-card-line bg-paper p-0 text-hero-ink shadow-xl backdrop:bg-[rgba(15,23,42,0.35)]"
    >
      <div className="flex items-center gap-3 border-b border-card-line px-4 py-3">
        <SearchIcon className="h-4 w-4 shrink-0 text-label-muted" />
        <input
          ref={inputRef}
          type="search"
          value={query}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
          }}
          placeholder="Jump to section or project..."
          aria-label="Jump to section or project"
          className="w-full bg-transparent text-[14px] text-hero-ink placeholder:text-label-muted focus:outline-none"
        />
        <button
          type="button"
          onClick={onClose}
          aria-label="Close search"
          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-label-muted transition-colors hover:bg-hero-bg hover:text-hero-ink"
        >
          <CloseIcon className="h-4 w-4" />
        </button>
      </div>

      <ul
        role="listbox"
        aria-label="Search results"
        className="max-h-72 overflow-y-auto p-2"
      >
        {filtered.length === 0 ? (
          <li className="px-3 py-6 text-center text-[14px] text-label-muted">
            No matching sections or projects.
          </li>
        ) : (
          filtered.map((item, idx) => {
            const isHighlighted = idx === safeIndex;
            return (
              <li key={item.id} role="option" aria-selected={isHighlighted}>
                <button
                  type="button"
                  onMouseEnter={() => setActiveIndex(idx)}
                  onClick={() => handleNavigate(item)}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-[14px] transition-colors ${
                    isHighlighted
                      ? "bg-hero-pill font-medium text-nav-ink-hover"
                      : "text-hero-ink hover:bg-[#EEF1F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-[11px] text-label-muted">
                    {item.category}
                  </span>
                </button>
              </li>
            );
          })
        )}
      </ul>
    </dialog>
  );
}
