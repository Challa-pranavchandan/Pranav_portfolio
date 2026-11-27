"use client";

import { useEffect, useState } from "react";

type RoleRotatorProps = {
  roles: string[];
};

export function RoleRotator({ roles }: RoleRotatorProps) {
  const [index, setIndex] = useState(0);
  const [visible, setVisible] = useState(true);
  const [paused, setPaused] = useState(false);

  const firstRole = roles[0] ?? "";
  const canRotate = roles.length > 1;

  useEffect(() => {
    if (!canRotate || paused) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    let timeoutId: ReturnType<typeof setTimeout> | undefined;
    const intervalId = setInterval(() => {
      setVisible(false);
      timeoutId = setTimeout(() => {
        setIndex((current) => (current + 1) % roles.length);
        setVisible(true);
      }, 200);
    }, 3000);

    return () => {
      clearInterval(intervalId);
      if (timeoutId !== undefined) {
        clearTimeout(timeoutId);
      }
    };
  }, [canRotate, paused, roles.length]);

  if (roles.length === 0) {
    return null;
  }

  if (!canRotate) {
    return (
      <span className="underline decoration-[3px] underline-offset-8">
        {firstRole}
      </span>
    );
  }

  return (
    <span
      tabIndex={0}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="inline-block underline decoration-[3px] underline-offset-8"
    >
      <span className="sr-only">{firstRole}</span>
      <span
        aria-hidden="true"
        className={`inline-block transition-opacity duration-200 motion-reduce:transition-none ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {roles[index]}
      </span>
    </span>
  );
}

