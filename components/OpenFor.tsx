import { Fragment, type ReactNode } from "react";
import { OpenForDeck } from "@/components/OpenForDeck";
import {
  BotIcon,
  GlobeIcon,
  ServerIcon,
  UsersIcon,
  WorkflowIcon,
  WrenchIcon,
} from "@/components/icons";
import type { OpenForService } from "@/content/profile";

type OpenForProps = {
  services?: OpenForService[];
  headline?: string;
  intro?: string;
};

const DEFAULT_HEADLINE = "Open for *freelance* & collaborations.";
const DEFAULT_INTRO =
  "I take on projects where clean engineering has a direct business outcome:";

function renderServiceIcon(iconName?: string, className = "h-5 w-5") {
  switch (iconName) {
    case "wrench":
      return <WrenchIcon className={className} />;
    case "users":
      return <UsersIcon className={className} />;
    case "server":
      return <ServerIcon className={className} />;
    case "workflow":
      return <WorkflowIcon className={className} />;
    case "globe":
      return <GlobeIcon className={className} />;
    case "bot":
      return <BotIcon className={className} />;
    default:
      return <WrenchIcon className={className} />;
  }
}

function renderHeadline(headline: string): ReactNode {
  const match = headline.match(/^(.*)\*(.+?)\*(.*)$/);
  if (!match) {
    return headline;
  }
  const [, before, emphasis, after] = match;
  return (
    <>
      {before}
      <em className="italic text-emphasis">{emphasis}</em>
      {after}
    </>
  );
}

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
}

export function OpenFor({ services, headline, intro }: OpenForProps) {
  if (!services || services.length === 0) {
    return null;
  }

  const resolvedHeadline = headline?.trim() || DEFAULT_HEADLINE;
  const resolvedIntro = intro?.trim() || DEFAULT_INTRO;

  const header = (
    <div className="section-reveal">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper"
        >
          04
        </span>
        <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
          OPEN FOR
        </span>
      </div>

      <h2
        id="open-for-heading"
        className="mt-3 font-[family-name:var(--font-hero)] text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.1] font-light text-hero-ink"
      >
        {renderHeadline(resolvedHeadline)}
      </h2>

      <p className="mt-4 max-w-[44ch] text-[17px] leading-[1.7] text-card-muted">
        {resolvedIntro}
      </p>
    </div>
  );

  const panels = services.map((service, index) => (
    <div key={service.title} className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <span
          aria-hidden="true"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-hero-ink text-paper"
        >
          {renderServiceIcon(service.icon, "h-5 w-5")}
        </span>
        <span className="font-mono text-[11px] tracking-widest text-label-muted uppercase">
          SERVICE {padTwo(index + 1)}
        </span>
      </div>

      <h3 className="font-[family-name:var(--font-hero)] text-[22px] leading-snug font-medium text-hero-ink">
        {service.title}
      </h3>

      <p className="text-[15px] leading-[1.7] text-card-muted">
        {service.description}
      </p>

      <ul className="flex flex-wrap gap-2" aria-label={`${service.title} capabilities`}>
        {service.tags.map((tag) => (
          <li
            key={tag}
            className="rounded-md bg-hero-pill px-2.5 py-1 text-[12px] font-medium text-hero-ink"
          >
            {tag}
          </li>
        ))}
      </ul>

      <div className="pt-1">
        <a
          href="#contact"
          className="inline-block w-fit font-[family-name:var(--font-hero)] text-[14px] font-medium text-hero-ink underline decoration-2 underline-offset-4 transition-opacity hover:opacity-70"
        >
          Discuss this ↗
        </a>
      </div>
    </div>
  ));

  const cardFaces = services.map((service, index) => (
    <Fragment key={service.title}>
      {service.image ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={service.image}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      ) : (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 overflow-hidden bg-hero-ink"
        >
          <div className="absolute -top-6 right-4 h-36 w-5 rotate-45 rounded-full bg-white/[0.07]" />
          <div className="absolute bottom-8 -left-4 h-28 w-4 rotate-45 rounded-full bg-white/[0.06]" />
          <div className="absolute top-1/3 left-1/3 h-24 w-1.5 rotate-45 rounded-full bg-white/[0.08]" />
          <div className="absolute right-6 bottom-12 h-4 w-4 rounded-full bg-white/[0.07]" />
        </div>
      )}

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/15"
      />

      <span
        aria-hidden="true"
        className="relative z-10 font-mono text-[12px] font-medium text-white/80"
      >
        {padTwo(index + 1)}
      </span>

      <div className="relative z-10 mt-auto flex flex-col gap-2 pb-3">
        <span aria-hidden="true" className="text-white">
          {renderServiceIcon(service.icon, "h-5 w-5")}
        </span>
        <span className="font-[family-name:var(--font-hero)] text-[16px] leading-snug font-medium text-white sm:text-[18px]">
          {service.title}
        </span>
      </div>
    </Fragment>
  ));

  const titles = services.map((s) => s.title);

  return (
    <section
      id="open-for"
      aria-labelledby="open-for-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-hero-bg py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <OpenForDeck
          header={header}
          panels={panels}
          cardFaces={cardFaces}
          titles={titles}
        />
      </div>
    </section>
  );
}
