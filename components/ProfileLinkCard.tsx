import type { ReactNode } from "react";
import { ArrowUpRightIcon } from "@/components/icons";

type ProfileLinkCardProps = {
  platform: string;
  href: string;
  handle: string;
  icon: ReactNode;
};

/** Server component rendering an external profile link card in the About section. */
export function ProfileLinkCard({
  platform,
  href,
  handle,
  icon,
}: ProfileLinkCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${platform} profile (opens in new tab)`}
      className="group inline-flex w-full items-center gap-4 rounded-2xl border border-[var(--color-card-line)] bg-white px-4 py-3.5 shadow-sm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink motion-safe:transition-all motion-safe:duration-150 sm:w-auto sm:min-w-[240px] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-[#C5CCD4] [@media(hover:hover)]:hover:shadow-[0_8px_20px_rgba(15,23,42,0.08)]"
    >
      <span
        aria-hidden="true"
        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#333333] text-white"
      >
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block font-[family-name:var(--font-hero)] text-[16px] leading-tight font-medium text-[#333333]">
          {platform}
        </span>
        <span className="mt-0.5 block truncate font-mono text-[13px] leading-tight text-[#666666]">
          {handle}
        </span>
      </span>
      <ArrowUpRightIcon className="ml-auto h-4 w-4 shrink-0 text-[#777777] motion-safe:transition-transform motion-safe:duration-150 [@media(hover:hover)]:group-hover:translate-x-[2px] [@media(hover:hover)]:group-hover:-translate-y-[2px]" />
    </a>
  );
}
