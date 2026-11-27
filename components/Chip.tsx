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
    "inline-flex items-center rounded-[var(--radius-chip)] border-2 border-ink px-3 py-1 text-[14px] font-medium";

  if (onClick !== undefined || pressed !== undefined) {
    const stateClasses = pressed
      ? "bg-ink text-paper"
      : "bg-paper text-ink hover:border-accent hover:text-accent";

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
    <span className={`${baseClasses} bg-paper text-ink ${className}`.trim()}>
      {children}
    </span>
  );
}
