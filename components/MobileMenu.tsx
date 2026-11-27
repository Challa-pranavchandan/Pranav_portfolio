"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { CloseIcon } from "@/components/icons";

type NavItem = {
  href: string;
  label: string;
};

type MobileMenuProps = {
  isOpen: boolean;
  onClose: () => void;
  pathname: string;
  links: NavItem[];
  resumeHref: string;
  brandInitial: string;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

export function MobileMenu({
  isOpen,
  onClose,
  pathname,
  links,
  resumeHref,
  brandInitial,
  triggerRef,
}: MobileMenuProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);

  useEffect(() => {
    if (isOpen) {
      wasOpenRef.current = true;
      document.body.style.overflow = "hidden";
      closeButtonRef.current?.focus();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") {
          onClose();
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = "";
      };
    } else if (wasOpenRef.current) {
      wasOpenRef.current = false;
      triggerRef.current?.focus();
    }
  }, [isOpen, onClose, triggerRef]);

  if (!isOpen) {
    return null;
  }

  return (
    <div
      id="mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label="Navigation menu"
      className="fixed inset-0 z-50 flex flex-col bg-paper md:hidden"
    >
      <div className="border-b-2 border-ink">
        <div className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            aria-label="Home"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-lg font-bold text-ink hover:border-accent hover:text-accent"
          >
            {brandInitial}
          </Link>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex h-11 w-11 items-center justify-center text-ink hover:text-accent"
          >
            <CloseIcon />
          </button>
        </div>
      </div>

      <nav
        aria-label="Mobile"
        className="mx-auto flex w-full max-w-[1100px] flex-1 flex-col px-5 py-4"
      >
        <ul className="flex flex-col">
          {links.map((item) => {
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href ||
                  pathname.startsWith(`${item.href}/`);
            return (
              <li key={item.href} className="border-b-2 border-divider">
                <Link
                  href={item.href}
                  onClick={onClose}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex min-h-16 items-center text-lg font-semibold text-ink hover:text-accent ${
                    isActive
                      ? "underline decoration-[3px] underline-offset-8"
                      : ""
                  }`}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="mt-6">
          <a
            href={resumeHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={onClose}
            className="inline-flex h-11 w-full items-center justify-center rounded-[var(--radius-button)] border-2 border-ink bg-paper px-6 text-base font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Resume
          </a>
        </div>
      </nav>
    </div>
  );
}
