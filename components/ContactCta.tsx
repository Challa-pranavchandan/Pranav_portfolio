import type { CSSProperties, ReactNode } from "react";
import { CopyEmailPill } from "@/components/CopyEmailPill";
import { GitHubIcon, LinkedInIcon, WhatsAppIcon } from "@/components/icons";
import type { Profile } from "@/content/profile";

type ContactCtaProps = {
  links: Profile["links"];
  headline?: string;
  headlineEmphasis?: string;
  blurb?: string;
};

const DEFAULT_HEADLINE = "Let's build something.";
const DEFAULT_EMPHASIS = "something.";
const DEFAULT_BLURB =
  "Have a project, an internship or a role in mind? Send me a message.";

function normalizeWhatsAppUrl(value: string): string {
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#") return trimmed;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  const digits = trimmed.replace(/\D/g, "");
  if (!digits) return "#";
  const international = digits.length === 10 ? `91${digits}` : digits;
  return `https://wa.me/${international}`;
}

function isRealValue(value?: string): value is string {
  if (!value) return false;
  const trimmed = value.trim();
  if (!trimmed || trimmed === "#") return false;
  if (trimmed.toLowerCase().includes("todo") || trimmed.startsWith("[")) {
    return false;
  }
  return true;
}

function renderHeadline(headline: string, emphasis?: string): ReactNode {
  if (!emphasis) return headline;
  const index = headline.indexOf(emphasis);
  if (index === -1) {
    return (
      <>
        {headline} <em className="italic text-emphasis">{emphasis}</em>
      </>
    );
  }
  const before = headline.slice(0, index);
  const after = headline.slice(index + emphasis.length);
  return (
    <>
      {before}
      <em className="italic text-emphasis">{emphasis}</em>
      {after}
    </>
  );
}

function GhostStar() {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="rgba(51, 51, 51, 0.09)"
      aria-hidden="true"
      className="h-[0.8em] w-[0.8em] shrink-0"
    >
      <path d="M32 2 Q34 30 62 32 Q34 34 32 62 Q30 34 2 32 Q30 30 32 2 Z" />
    </svg>
  );
}

export function ContactCta({
  links,
  headline,
  headlineEmphasis,
  blurb,
}: ContactCtaProps) {
  const resolvedHeadline = isRealValue(headline) ? headline : DEFAULT_HEADLINE;
  const resolvedEmphasis = isRealValue(headlineEmphasis)
    ? headlineEmphasis
    : resolvedHeadline === DEFAULT_HEADLINE
      ? DEFAULT_EMPHASIS
      : undefined;
  const resolvedBlurb = isRealValue(blurb) ? blurb : DEFAULT_BLURB;

  const email = isRealValue(links.email)
    ? links.email.trim().replace(/^mailto:/i, "")
    : undefined;

  const socialItems = [
    links.linkedin
      ? { label: "LinkedIn", url: links.linkedin.trim(), Icon: LinkedInIcon }
      : null,
    links.github
      ? { label: "GitHub", url: links.github.trim(), Icon: GitHubIcon }
      : null,
    links.whatsapp
      ? {
          label: "WhatsApp",
          url: normalizeWhatsAppUrl(links.whatsapp),
          Icon: WhatsAppIcon,
        }
      : null,
  ].filter(
    (
      item,
    ): item is {
      label: string;
      url: string;
      Icon: typeof LinkedInIcon;
    } => item !== null,
  );

  const ghostItems = [0, 1, 2];

  return (
    <section
      id="contact"
      data-contact-section
      aria-labelledby="contact-heading"
      className="relative isolate scroll-mt-[calc(var(--header-h)+16px)] overflow-hidden bg-hero-bg py-24 text-center lg:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 flex items-center overflow-hidden select-none"
      >
        <div className="contact-marquee-track flex w-max items-center font-[family-name:var(--font-hero)] text-[clamp(5rem,13vw,11rem)] leading-none font-semibold tracking-[0.02em] whitespace-nowrap">
          {[0, 1].map((half) => (
            <div key={half} className="flex shrink-0 items-center gap-12 pr-12">
              {ghostItems.map((item) => (
                <span key={item} className="inline-flex items-center gap-12">
                  <span className="contact-ghost-text">LET&apos;S TALK</span>
                  <GhostStar />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <div
        aria-hidden="true"
        className="contact-glass-pane pointer-events-none absolute top-1/2 left-1/2 z-[1] h-[calc(100%-6rem)] w-[calc(100%-3rem)] -translate-x-1/2 -translate-y-1/2 rounded-[2rem] sm:w-[min(92%,920px)] lg:h-[calc(100%-10rem)]"
      />

      <div className="relative z-10 mx-auto max-w-[1200px] px-6 lg:px-8">
        <div
          style={{ "--contact-range": "entry 0% cover 20%" } as CSSProperties}
          className="contact-reveal flex items-center justify-center gap-3"
        >
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper">
            07
          </span>
          <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
            CONTACT
          </span>
        </div>

        <h2
          id="contact-heading"
          style={{ "--contact-range": "entry 4% cover 24%" } as CSSProperties}
          className="contact-reveal mt-4 font-[family-name:var(--font-hero)] text-[clamp(2.5rem,7vw,5.5rem)] leading-[1.05] font-light text-hero-ink"
        >
          {renderHeadline(resolvedHeadline, resolvedEmphasis)}
        </h2>

        <p
          style={{ "--contact-range": "entry 8% cover 28%" } as CSSProperties}
          className="contact-reveal mx-auto mt-6 max-w-[48ch] text-[17px] leading-[1.7] text-card-muted"
        >
          {resolvedBlurb}
        </p>

        {email ? (
          <div
            style={
              { "--contact-range": "entry 12% cover 32%" } as CSSProperties
            }
            className="contact-reveal mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row"
          >
            <CopyEmailPill email={email} />
          </div>
        ) : null}

        {socialItems.length > 0 ? (
          <div
            style={
              { "--contact-range": "entry 16% cover 36%" } as CSSProperties
            }
            className={`contact-reveal flex flex-wrap justify-center gap-3 ${email ? "mt-8" : "mt-10"}`}
          >
            {socialItems.map(({ label, url, Icon }) => {
              const isExternal = isRealValue(url);
              return (
                <a
                  key={label}
                  href={isExternal ? url : "#contact"}
                  target={isExternal ? "_blank" : undefined}
                  rel={isExternal ? "noopener noreferrer" : undefined}
                  aria-label={
                    isExternal ? `${label} (opens in new tab)` : label
                  }
                  className="social-circle-link relative inline-flex h-[52px] w-[52px] items-center justify-center rounded-full border border-card-line bg-paper text-hero-ink"
                >
                  <Icon className="h-5 w-5" />
                  <span
                    aria-hidden="true"
                    className="social-tooltip pointer-events-none absolute -top-9 left-1/2 -translate-x-1/2 rounded-md bg-hero-ink px-2.5 py-1 text-[12px] font-medium whitespace-nowrap text-paper opacity-0 transition-opacity duration-150"
                  >
                    {label}
                  </span>
                </a>
              );
            })}
          </div>
        ) : null}
      </div>
    </section>
  );
}
