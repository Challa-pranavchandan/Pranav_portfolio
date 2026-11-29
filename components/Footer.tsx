import { BackToTop } from "@/components/BackToTop";

type FooterProps = {
  name: string;
  links: {
    linkedin: string;
    github?: string;
    email: string;
  };
};

async function getCurrentYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer({ name, links }: FooterProps) {
  const year = await getCurrentYear();
  const firstName = name.trim().split(/\s+/)[0] || name.trim();
  const emailHref =
    links.email === "#" || links.email.startsWith("mailto:")
      ? links.email
      : `mailto:${links.email}`;

  return (
    <footer className="relative isolate overflow-hidden border-t border-card-line bg-hero-bg">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col items-start gap-3 py-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4 lg:py-8">
          <p className="text-[14px] text-label-muted">
            &copy; {year} {name}. All rights reserved.
          </p>

          <nav aria-label="Footer" className="hidden md:block">
            <ul className="flex items-center gap-5">
              <li>
                <a
                  href={links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-label-muted transition-colors hover:text-nav-ink-hover hover:underline hover:underline-offset-4"
                >
                  LinkedIn
                </a>
              </li>
              {links.github ? (
                <li>
                  <a
                    href={links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-label-muted transition-colors hover:text-nav-ink-hover hover:underline hover:underline-offset-4"
                  >
                    GitHub
                  </a>
                </li>
              ) : null}
              <li>
                <a
                  href={emailHref}
                  className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-label-muted transition-colors hover:text-nav-ink-hover hover:underline hover:underline-offset-4"
                >
                  Email
                </a>
              </li>
              <li>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[40px] items-center text-[14px] font-medium text-label-muted transition-colors hover:text-nav-ink-hover hover:underline hover:underline-offset-4"
                >
                  Resume
                </a>
              </li>
            </ul>
          </nav>

          <BackToTop />
        </div>

        <div aria-hidden="true" className="h-px w-full bg-card-line" />

        <div
          className="overflow-hidden pt-4"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <p
            aria-hidden="true"
            className="footer-wordmark footer-wordmark-reveal -mb-[0.22em] text-center font-[family-name:var(--font-hero)] text-[clamp(6rem,23vw,21rem)] font-semibold tracking-[-0.04em] whitespace-nowrap select-none"
          >
            {firstName}
            <span className="inline-block h-[0.16em] w-[0.16em] rounded-full bg-emphasis" />
          </p>
        </div>
      </div>
    </footer>
  );
}
