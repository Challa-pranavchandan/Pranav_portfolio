import Link from "next/link";
import type { ReactNode } from "react";

type ButtonProps = {
  children: ReactNode;
  variant?: "filled" | "outlined";
  href?: string;
  external?: boolean;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  onClick?: () => void;
  className?: string;
  ariaLabel?: string;
};

export function Button({
  children,
  variant = "outlined",
  href,
  external = false,
  type = "button",
  disabled = false,
  onClick,
  className = "",
  ariaLabel,
}: ButtonProps) {
  const baseClasses =
    "inline-flex h-11 items-center justify-center gap-2 rounded-[var(--radius-button)] border-2 border-ink px-6 text-base font-semibold motion-safe:transition-all motion-safe:duration-150 motion-safe:active:scale-[0.98] [@media(hover:hover)]:hover:-translate-y-px disabled:cursor-not-allowed disabled:opacity-60";

  const variantClasses =
    variant === "filled"
      ? "bg-ink text-paper hover:border-accent hover:bg-accent"
      : "bg-paper text-ink hover:border-accent hover:text-accent";

  const classes = `${baseClasses} ${variantClasses} ${className}`.trim();

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          className={classes}
        >
          {children}
        </a>
      );
    }

    return (
      <Link href={href} aria-label={ariaLabel} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      aria-label={ariaLabel}
      className={classes}
    >
      {children}
    </button>
  );
}
