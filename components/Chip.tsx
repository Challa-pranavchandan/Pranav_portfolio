import type { ReactNode } from "react";

type ChipProps = {
  children: ReactNode;
  pressed?: boolean;
  onClick?: () => void;
  size?: "sm" | "md";
  className?: string;
};

export function Chip({
  children,
  pressed,
  onClick,
  size = "sm",
  className = "",
}: ChipProps) {
  const sizeClasses =
    size === "md"
      ? "border border-card-line px-5 py-2.5 text-base"
      : "px-3 py-1 text-[13px]";
  const baseClasses = `inline-flex items-center rounded-full font-medium ${sizeClasses}`;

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
