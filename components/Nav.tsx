"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useRef, useState } from "react";
import { MenuIcon } from "@/components/icons";
import { MobileMenu } from "@/components/MobileMenu";

type NavProps = {
  brandInitial: string;
};

const NAV_LINKS = [
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/contact", label: "Contact" },
];

const MOBILE_LINKS = [{ href: "/", label: "Home" }, ...NAV_LINKS];

const RESUME_HREF = "/resume.pdf";

export function Nav({ brandInitial }: NavProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  const handleClose = useCallback(() => {
    setMenuOpen(false);
  }, []);

  return (
    <header className="border-b-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-4 md:px-12">
        <Link
          href="/"
          aria-label="Home"
          className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-lg font-bold text-ink hover:border-accent hover:text-accent"
        >
          {brandInitial}
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={`inline-flex min-h-11 items-center text-base font-semibold text-ink hover:text-accent ${
                  isActive
                    ? "underline decoration-[3px] underline-offset-8"
                    : ""
                }`}
              >
                {item.label}
              </Link>
            );
          })}
          <a
            href={RESUME_HREF}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-[var(--radius-button)] border-2 border-ink bg-paper px-6 text-base font-semibold text-ink hover:border-accent hover:text-accent"
          >
            Resume
          </a>
        </nav>

        <button
          ref={menuButtonRef}
          type="button"
          onClick={() => setMenuOpen(true)}
          aria-label="Open menu"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          className="inline-flex h-11 w-11 items-center justify-center text-ink hover:text-accent md:hidden"
        >
          <MenuIcon />
        </button>
      </div>

      <MobileMenu
        isOpen={menuOpen}
        onClose={handleClose}
        pathname={pathname}
        links={MOBILE_LINKS}
        resumeHref={RESUME_HREF}
        brandInitial={brandInitial}
        triggerRef={menuButtonRef}
      />
    </header>
  );
}
