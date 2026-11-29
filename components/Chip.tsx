import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  pressed?: boolean;
  onClick?: () => void;
  className?: string;
};

export function Chip({
  children,
  pressed,
  onClick,
  className = "",
}: ChipProps) {
  const baseClasses =
    "inline-flex items-center rounded-full px-3 py-1 text-[13px] font-medium";

  if (onClick !== undefined || pressed !== undefined) {
    const stateClasses = pressed
      ? "bg-hero-ink text-paper"
      : "bg-hero-pill text-hero-ink transition-opacity hover:opacity-80";

    return (
      <button
        type="button"
        aria-pressed={Boolean(pressed)}
        onClick={onClick}
        className={`${baseClasses} min-h-11 ${stateClasses} ${className}`.trim()}
      >
        {children}
      </button>
    );
  }

  return (
    <span
      className={`${baseClasses} bg-hero-pill text-hero-ink ${className}`.trim()}
    >
      {children}
    </span>
  );
}
