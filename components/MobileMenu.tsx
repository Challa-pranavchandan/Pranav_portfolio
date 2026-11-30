"use client";

import Link from "next/link";
import { type RefObject, useEffect, useRef } from "react";
import { CloseIcon, ExternalLinkIcon } from "@/components/icons";

export type MobileNavItem = {
  id: string;
  href: string;
  label: string;
};

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  activeId: string;
  links: MobileNavItem[];
  initials: string;
  triggerRef: RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({
  isOpen,
  onClose,
  activeId,
  links,
  initials,
  triggerRef,
}: MobileMenuProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const pendingTargetIdRef = useRef<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          onClose();
          return;
        }

        if (event.key === "Tab" && panelRef.current) {
          const focusables = panelRef.current.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );
          if (focusables.length === 0) return;

          const first = focusables[0];
          const last = focusables[focusables.length - 1];

          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
          }
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      const targetId = pendingTargetIdRef.current;
      pendingTargetIdRef.current = null;
      if (targetId) {
        document.getElementById(targetId)?.scrollIntoView();
      } else {
        triggerRef.current?.focus({ preventScroll: true });
      }
    }
  }, [isOpen, onClose, triggerRef]);

  function handleNavClick(
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) {
    if (href.startsWith("/#") && window.location.pathname === "/") {
      const targetId = href.slice(2);
      if (document.getElementById(targetId)) {
        event.preventDefault();
        pendingTargetIdRef.current = targetId;
        window.history.replaceState(null, "", href);
        onClose();
        return;
      }
    }

    onClose();
  }

  if (!isOpen) {
    return null;
  }

  return (
    <div
      ref={panelRef}
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-[60] flex h-dvh flex-col bg-paper lg:hidden"
    >
      <div className="border-b border-card-line bg-hero-bg/85 backdrop-blur-md">
        <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[1200px] items-center justify-between px-4 sm:px-6">
          <Link
            href="/"
            onClick={onClose}
            aria-label="Home"
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-hero-ink font-[family-name:var(--font-hero)] text-[14px] font-semibold tracking-wide text-paper"
          >
            {initials}
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-card-line bg-paper text-nav-ink transition-colors duration-150 hover:border-chip-border-hover hover:text-nav-ink-hover"
          >
            <CloseIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="mx-auto flex w-full max-w-[1200px] flex-1 flex-col justify-between overflow-y-auto px-4 py-6 sm:px-6 sm:py-8"
      >
        <ul className="flex flex-col gap-1.5 sm:gap-2">
          {links.map((item) => {
            const isActive = item.id === activeId;
            return (
              <li key={item.id}>
                <Link
                  href={item.href}
                  onClick={(event) => handleNavClick(event, item.href)}
                  aria-current={isActive ? "location" : undefined}
                  className={`flex min-h-12 items-center gap-3 rounded-xl px-3 py-2 font-[family-name:var(--font-hero)] text-[26px] leading-tight font-light transition-colors duration-150 sm:text-[32px] ${
                    isActive
                      ? "bg-hero-pill font-normal text-nav-ink-hover"
                      : "text-hero-ink hover:bg-[#EEF1F5]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-hero-ink"
                    />
                  ) : null}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="flex flex-col gap-3 pt-6 sm:pt-8">
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            aria-label="Resume (opens in new tab)"
            className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-card-line bg-paper px-5 py-3 font-[family-name:var(--font-hero)] text-[16px] font-medium text-hero-ink transition-colors duration-150 hover:border-chip-border-hover hover:bg-hero-bg"
          >
            <span>Resume</span>
            <ExternalLinkIcon className="h-4 w-4 text-label-muted" />
          </a>
          <Link
            href="/#contact"
            onClick={(event) => handleNavClick(event, "/#contact")}
            className="group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl bg-hero-ink px-5 py-3 font-[family-name:var(--font-hero)] text-[16px] font-medium text-paper transition-colors duration-150 hover:bg-nav-ink-hover"
          >
            <span>Let&apos;s talk</span>
            <span
              aria-hidden="true"
              className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
            >
              ↗
            </span>
          </Link>
        </div>
      </nav>
    </div>
  );
}
