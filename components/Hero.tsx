import Image from "next/image";
import {
  ArrowRightIcon,
  ArrowUpRightIcon,
  MailIcon,
  PinIcon,
} from "@/components/icons";
import { RoleRotator } from "@/components/RoleRotator";

type HeroProps = {
  name: string;
  roles: string[];
  location?: string;
  availability?: string;
  availableForWork?: boolean;
  hasOpenFor?: boolean;
};

export function Hero({
  name,
  roles,
  location,
  availability,
  availableForWork = true,
  hasOpenFor = false,
}: HeroProps) {
  const resolvedAvailability =
    availability?.trim() || "Available for projects";
  const resolvedLocation = location?.trim() || "";
  const badgeHref = hasOpenFor ? "#open-for" : "#contact";

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-var(--header-h))] w-full items-stretch overflow-hidden bg-hero-bg font-[family-name:var(--font-hero)]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between px-6 pt-12 lg:grid lg:grid-cols-12 lg:items-stretch lg:pt-0 lg:pr-8 lg:pl-[7%]">
        <div className="z-10 flex flex-col items-center justify-center text-center lg:col-span-6 lg:items-start lg:py-16 lg:text-left">
          {availableForWork ? (
            <p
              aria-label={
                resolvedLocation
                  ? `Availability: ${resolvedAvailability}, ${resolvedLocation}`
                  : `Availability: ${resolvedAvailability}`
              }
              className="mb-6 inline-flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 rounded-full border border-card-line bg-paper/80 px-4 py-2 text-[14px] font-normal text-hero-ink shadow-sm backdrop-blur-sm lg:justify-start"
            >
              <span aria-hidden="true" className="hero-status-dot shrink-0" />
              <span>{resolvedAvailability}</span>
              {resolvedLocation ? (
                <span className="inline-flex items-center gap-1.5">
                  <span aria-hidden="true">·</span>
                  <PinIcon className="h-4 w-4 text-label-muted" />
                  <span>{resolvedLocation}</span>
                </span>
              ) : null}
            </p>
          ) : null}

          <p className="hero-animate-up text-[32px] leading-tight font-light text-hero-ink motion-safe:animate-[hero-fade-up_600ms_ease-out_0ms_both] lg:text-[56px]">
            Hello , I&apos;m
          </p>

          <h1
            id="hero-heading"
            className="hero-animate-up mt-1 text-[64px] leading-[1.05] font-light tracking-[-0.02em] text-hero-ink motion-safe:animate-[hero-fade-up_600ms_ease-out_100ms_both] lg:text-[clamp(80px,7.8vw,120px)]"
          >
            {name}
          </h1>

          <div className="mt-2 min-h-[1.3em] text-[32px] leading-tight font-light text-hero-ink lg:text-[52px]">
            <RoleRotator roles={roles} />
          </div>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
            <a
              href="#work"
              className="group inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-hero-ink px-6 py-3.5 text-[15px] font-medium text-paper shadow-[0_10px_24px_rgba(15,23,42,0.18)] transition-colors hover:bg-nav-ink-hover sm:w-auto"
            >
              <span>View My Work</span>
              <ArrowRightIcon className="h-[18px] w-[18px] transition-transform duration-150 motion-safe:group-hover:translate-x-[3px]" />
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-card-line bg-paper px-6 py-3.5 text-[15px] font-medium text-hero-ink transition-all duration-150 hover:border-chip-border-hover motion-safe:hover:-translate-y-0.5 sm:w-auto"
            >
              <MailIcon className="h-[18px] w-[18px]" />
              <span>Get in Touch</span>
            </a>
          </div>
        </div>

        <div className="relative flex items-end justify-center pt-[50px] lg:col-span-6 lg:justify-end">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 overflow-visible"
          >
            <div className="absolute top-[6%] right-[4%] h-[280px] w-[28px] rotate-45 rounded-full bg-hero-pill/65 lg:top-[4%] lg:right-[6%] lg:h-[500px] lg:w-[45px]" />
            <div className="absolute bottom-[10%] left-[6%] h-[160px] w-[22px] rotate-45 rounded-full bg-hero-pill/65 lg:bottom-[12%] lg:left-[8%] lg:h-[260px] lg:w-[32px]" />
            <div className="absolute top-[14%] right-[14%] hidden h-[220px] w-[4px] rotate-45 rounded-full bg-hero-pill/70 lg:block" />
            <div className="absolute right-[4%] bottom-[16%] hidden h-[180px] w-[5px] rotate-45 rounded-full bg-hero-pill/65 lg:block" />
            <div className="absolute top-[28%] left-[14%] hidden h-[140px] w-[3px] rotate-45 rounded-full bg-hero-pill/60 lg:block" />
            <div className="absolute bottom-[22%] left-[12%] h-6 w-6 rounded-full bg-hero-pill/65 lg:bottom-[26%] lg:left-[10%] lg:h-9 lg:w-9" />
            <div className="absolute bottom-[8%] left-[22%] h-5 w-5 rounded-full bg-hero-pill/65 lg:bottom-[10%] lg:left-[24%] lg:h-8 lg:w-8" />
          </div>

          <div className="hero-animate-right relative z-10 flex h-[380px] w-full max-w-[420px] items-end justify-center motion-safe:animate-[hero-fade-right_700ms_ease-out_150ms_both] sm:h-[460px] lg:h-[calc(95svh-var(--header-h))] lg:max-h-[820px] lg:max-w-[680px]">
            <Image
              src="/images/profile-hero.png"
              alt={`${name} portrait`}
              width={1024}
              height={1024}
              priority
              className="h-full w-auto max-w-none translate-y-3 object-contain object-bottom drop-shadow-[0_0_40px_rgba(255,255,255,0.8)]"
            />
          </div>

          {availableForWork ? (
            <a
              href={badgeHref}
              aria-label="Open for freelance and collaborations, see services"
              className="hero-badge group absolute bottom-[22%] left-[8%] z-20 flex h-[88px] w-[88px] items-center justify-center rounded-full border-4 border-paper bg-hero-ink shadow-[0_14px_30px_rgba(15,23,42,0.22)] sm:left-[18%] sm:h-[112px] sm:w-[112px] lg:left-[4%]"
            >
              <svg
                viewBox="0 0 112 112"
                aria-hidden="true"
                className="hero-badge-ring h-full w-full"
              >
                <defs>
                  <path
                    id="badge-circle"
                    d="M 56, 16 a 40,40 0 1,1 -0.01,0"
                  />
                </defs>
                <text
                  fill="#ffffff"
                  fontSize="9.5"
                  fontWeight="500"
                  letterSpacing="2"
                  className="font-[family-name:var(--font-hero)]"
                >
                  <textPath
                    href="#badge-circle"
                    textLength="244"
                    lengthAdjust="spacing"
                  >
                    OPEN FOR FREELANCE · COLLABORATIONS ·{" "}
                  </textPath>
                </text>
              </svg>

              <span
                aria-hidden="true"
                className="pointer-events-none absolute flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/12"
              >
                <ArrowUpRightIcon className="h-5 w-5 text-paper transition-transform duration-150 motion-safe:group-hover:translate-x-[2px] motion-safe:group-hover:-translate-y-[2px]" />
              </span>
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
