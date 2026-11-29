import Image from "next/image";
import { RoleRotator } from "@/components/RoleRotator";

type HeroProps = {
  name: string;
  roles: string[];
};

export function Hero({ name, roles }: HeroProps) {
  return (
    <section
      id="about"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[calc(100svh-var(--header-h))] w-full scroll-mt-[calc(var(--header-h)+16px)] items-stretch overflow-hidden bg-hero-bg font-[family-name:var(--font-hero)]"
    >
      <div className="mx-auto flex w-full max-w-[1440px] flex-col justify-between px-6 pt-12 lg:grid lg:grid-cols-12 lg:items-stretch lg:pt-0 lg:pr-8 lg:pl-[7%]">
        <div className="z-10 flex flex-col items-center justify-center text-center lg:col-span-6 lg:items-start lg:py-16 lg:text-left">
          <p className="hero-animate-up text-[32px] leading-tight font-light text-hero-ink motion-safe:animate-[hero-fade-up_600ms_ease-out_0ms_both] lg:text-[56px]">
            Hello , I&apos;m
          </p>

          <h1
            id="hero-heading"
            className="hero-animate-up mt-1 text-[64px] leading-[1.05] font-light tracking-[-0.02em] text-hero-ink motion-safe:animate-[hero-fade-up_600ms_ease-out_100ms_both] lg:text-[clamp(80px,7.8vw,120px)]"
          >
            {name}
          </h1>

          <div className="hero-animate-up mt-2 min-h-[1.3em] text-[32px] leading-tight font-light text-hero-ink motion-safe:animate-[hero-fade-up_600ms_ease-out_200ms_both] lg:text-[52px]">
            <RoleRotator roles={roles} />
          </div>

          <div className="hero-animate-up mt-10 motion-safe:animate-[hero-fade-up_600ms_ease-out_300ms_both]">
            <a
              href="/resume.pdf"
              download
              className="inline-block border-b-2 border-hero-ink pb-0.5 text-[32px] leading-tight font-light text-hero-ink transition-opacity hover:opacity-70 lg:text-[30px]"
            >
              Download Resume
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
        </div>
      </div>
    </section>
  );
}
