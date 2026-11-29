"use client";

import { useEffect, useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "@/components/icons";

type CopyEmailPillProps = {
  email: string;
};

export function CopyEmailPill({ email }: CopyEmailPillProps) {
  const [copied, setCopied] = useState(false);
  const emailRef = useRef<HTMLAnchorElement>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const section = document.querySelector<HTMLElement>(
      "[data-contact-section]",
    );
    if (!section || typeof IntersectionObserver === "undefined") {
      return () => {
        if (timerRef.current) {
          clearTimeout(timerRef.current);
        }
      };
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        section.setAttribute(
          "data-marquee-paused",
          entry.isIntersecting ? "false" : "true",
        );
      },
      { threshold: 0 },
    );
    observer.observe(section);

    return () => {
      observer.disconnect();
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    let didCopy = false;

    try {
      await navigator.clipboard.writeText(email);
      didCopy = true;
    } catch {
      const target = emailRef.current;
      if (target) {
        try {
          const selection = window.getSelection();
          const range = document.createRange();
          range.selectNodeContents(target);
          selection?.removeAllRanges();
          selection?.addRange(range);
          document.execCommand("copy");
          didCopy = true;
        } catch {
          didCopy = false;
        }
      }
    }

    if (!didCopy) return;

    setCopied(true);
    if (timerRef.current) {
      clearTimeout(timerRef.current);
    }
    timerRef.current = setTimeout(() => {
      setCopied(false);
    }, 1800);
  }

  return (
    <div className="inline-flex max-w-full flex-row-reverse items-center gap-4 rounded-full border border-card-line bg-paper p-2 pr-6 shadow-[0_12px_30px_rgba(15,23,42,0.08)]">
      <a
        ref={emailRef}
        href={`mailto:${email}`}
        className="rounded-sm font-[family-name:var(--font-hero)] text-[clamp(1rem,2.4vw,1.375rem)] font-normal break-all text-hero-ink transition-opacity hover:opacity-75 sm:break-normal"
      >
        {email}
      </a>

      <button
        type="button"
        onClick={handleCopy}
        aria-label="Copy email address"
        className="inline-flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full bg-hero-ink text-paper motion-safe:transition-transform motion-safe:duration-150 motion-safe:hover:scale-105"
      >
        {copied ? (
          <CheckIcon className="h-5 w-5" />
        ) : (
          <CopyIcon className="h-5 w-5" />
        )}
      </button>

      <span className="sr-only" aria-live="polite">
        {copied ? "Email copied" : ""}
      </span>
    </div>
  );
}
