"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ExternalLinkIcon, MenuIcon, SearchIcon } from "@/components/icons";
import { MobileMenu } from "@/components/MobileMenu";
import type { SearchResultItem } from "@/components/SearchDialog";

const SearchDialog = dynamic(
  () => import("@/components/SearchDialog").then((m) => m.SearchDialog),
  { ssr: false },
);

export type NavSectionItem = {
  id: string;
  href: string;
  label: string;
};

type NavProps = {
  name: string;
  primaryRole: string;
  sections: NavSectionItem[];
  projects: { slug: string; title: string }[];
};

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "";
  if (parts.length === 1) return parts[0].charAt(0).toUpperCase();
  return (parts[0].charAt(0) + parts[1].charAt(0)).toUpperCase();
}

export function Nav({ name, primaryRole, sections, projects }: NavProps) {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [scrollSpyId, setScrollSpyId] = useState<string>(
    sections[0]?.id ?? "about",
  );
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [hasOpenedSearch, setHasOpenedSearch] = useState(false);
  const [pillRect, setPillRect] = useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const pillRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  const initials = useMemo(() => getInitials(name), [name]);

  const activeId = useMemo(() => {
    if (pathname === "/") return scrollSpyId;
    if (pathname === "/about" || pathname.startsWith("/about/")) {
      return "about";
    }
    if (pathname === "/projects" || pathname.startsWith("/projects/")) {
      return "work";
    }
    return "";
  }, [pathname, scrollSpyId]);

  const searchItems: SearchResultItem[] = useMemo(() => {
    const sectionItems: SearchResultItem[] = sections.map((section) => ({
      id: `section-${section.id}`,
      label: section.label,
      href: section.href,
      category: "Section",
    }));
    const projectItems: SearchResultItem[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      href: `/projects/${project.slug}`,
      category: "Project",
    }));
    return [...sectionItems, ...projectItems];
  }, [sections, projects]);

  const openSearch = useCallback(() => {
    setHasOpenedSearch(true);
    setSearchOpen(true);
  }, []);

  const closeSearch = useCallback(() => {
    setSearchOpen(false);
  }, []);

  const closeMenu = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useEffect(() => {
    const updateScrolled = () => {
      setScrolled(window.scrollY > 8);
    };
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    if (pathname !== "/") return;

    const elements = sections
      .map((s) => document.getElementById(s.id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0].target.id) {
          setScrollSpyId(visible[0].target.id);
        }
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [pathname, sections]);

  useEffect(() => {
    const measure = () => {
      const activeEl = activeId ? linkRefs.current[activeId] : null;
      if (!activeEl) {
        setPillRect({ left: 0, width: 0 });
        return;
      }
      setPillRect({
        left: activeEl.offsetLeft,
        width: activeEl.offsetWidth,
      });
    };

    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [activeId, sections]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const isTyping =
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target instanceof HTMLSelectElement ||
        Boolean(target?.isContentEditable);

      if (isTyping) return;

      const isSlash = event.key === "/" && !event.metaKey && !event.ctrlKey;
      const isCmdK =
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k";

      if (isSlash || isCmdK) {
        event.preventDefault();
        openSearch();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSearch]);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 1024px)");
    const handleMediaChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };
    mediaQuery.addEventListener("change", handleMediaChange);
    return () => mediaQuery.removeEventListener("change", handleMediaChange);
  }, []);

  return (
    <>
      <header
        data-scrolled={scrolled ? "true" : "false"}
        className="sticky top-0 z-50 h-[var(--header-h)] border-b border-transparent bg-hero-bg/85 backdrop-blur-md transition-colors duration-150 data-[scrolled=true]:border-card-line"
      >
        <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-2 px-4 sm:gap-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            aria-label={`${name} — Home`}
            className="inline-flex shrink-0 items-center gap-3 rounded-xl"
          >
            <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-hero-ink font-[family-name:var(--font-hero)] text-[14px] font-semibold tracking-wide text-paper">
              {initials}
            </span>
            <span className="hidden sm:flex sm:flex-col">
              <span className="font-[family-name:var(--font-hero)] text-[14px] leading-tight font-medium text-hero-ink">
                {name}
              </span>
              {primaryRole ? (
                <span className="font-mono text-[11px] leading-tight text-[#777777]">
                  {primaryRole}
                </span>
              ) : null}
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden lg:block">
            <div
              ref={pillRef}
              className="relative flex items-center gap-1 rounded-2xl border border-card-line bg-paper/70 p-1.5 shadow-sm"
            >
              <span
                aria-hidden="true"
                style={{
                  width: `${pillRect.width}px`,
                  transform: `translateX(${pillRect.left}px)`,
                  opacity: pillRect.width > 0 ? 1 : 0,
                }}
                className="pointer-events-none absolute top-1.5 bottom-1.5 left-0 rounded-xl bg-hero-pill motion-safe:transition-[transform,width] motion-safe:duration-250 motion-safe:ease-out"
              />
              {sections.map((item) => {
                const isActive = item.id === activeId;
                return (
                  <Link
                    key={item.id}
                    ref={(el) => {
                      linkRefs.current[item.id] = el;
                    }}
                    href={item.href}
                    aria-current={isActive ? "location" : undefined}
                    className={`relative z-10 inline-flex flex-col items-center justify-center rounded-xl px-2.5 py-2 font-[family-name:var(--font-hero)] text-[13px] transition-colors duration-150 min-[1100px]:px-4 min-[1100px]:text-[14px] ${
                      isActive
                        ? `font-medium text-nav-ink-hover ${pillRect.width === 0 ? "bg-hero-pill" : ""}`
                        : "font-normal text-nav-ink hover:bg-[#EEF1F5] hover:text-nav-ink-hover"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`mt-0.5 h-1 w-1 rounded-full ${
                        isActive ? "bg-hero-ink" : "bg-transparent"
                      }`}
                    />
                  </Link>
                );
              })}
            </div>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              ref={searchButtonRef}
              type="button"
              onClick={openSearch}
              aria-label="Search"
              className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-card-line bg-paper text-nav-ink transition-colors duration-150 hover:border-chip-border-hover hover:text-nav-ink-hover sm:inline-flex"
            >
              <SearchIcon className="h-4 w-4" />
            </button>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Resume (opens in new tab)"
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-xl border border-card-line bg-paper px-2.5 py-2 font-[family-name:var(--font-hero)] text-[13px] font-medium whitespace-nowrap text-hero-ink transition-colors duration-150 hover:border-chip-border-hover hover:bg-hero-bg hover:text-nav-ink-hover sm:px-3 min-[1100px]:px-4 min-[1100px]:py-2.5 min-[1100px]:text-[14px]"
            >
              <span>Resume</span>
              <ExternalLinkIcon className="h-3.5 w-3.5 text-label-muted transition-colors duration-150 group-hover:text-nav-ink-hover" />
            </a>

            <Link
              href="/#contact"
              className="group inline-flex min-h-10 items-center gap-1.5 rounded-xl bg-hero-ink px-3 py-2 font-[family-name:var(--font-hero)] text-[13px] font-medium whitespace-nowrap text-paper transition-colors duration-150 hover:bg-nav-ink-hover sm:px-3.5 min-[1100px]:px-5 min-[1100px]:py-2.5 min-[1100px]:text-[14px]"
            >
              <span>Let&apos;s talk</span>
              <span
                aria-hidden="true"
                className="motion-safe:transition-transform motion-safe:duration-150 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5"
              >
                ↗
              </span>
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Open menu"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-card-line bg-paper text-nav-ink transition-colors duration-150 hover:border-chip-border-hover hover:text-nav-ink-hover lg:hidden"
            >
              <MenuIcon className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>

      <MobileMenu
        isOpen={menuOpen}
        onClose={closeMenu}
        activeId={activeId}
        links={sections}
        initials={initials}
        triggerRef={menuButtonRef}
      />

      {hasOpenedSearch ? (
        <SearchDialog
          isOpen={searchOpen}
          onClose={closeSearch}
          items={searchItems}
          triggerRef={searchButtonRef}
        />
      ) : null}
    </>
  );
}
