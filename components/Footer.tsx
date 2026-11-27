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
  const emailHref =
    links.email === "#" || links.email.startsWith("mailto:")
      ? links.email
      : `mailto:${links.email}`;

  return (
    <footer className="border-t-2 border-ink bg-paper">
      <div className="mx-auto flex max-w-[1100px] flex-col gap-4 px-5 py-8 md:flex-row md:items-center md:justify-between md:px-12">
        <p className="text-sm text-muted">
          &copy; {year} {name}
        </p>

        <ul className="flex flex-wrap items-center gap-2 md:gap-4">
          <li>
            <a
              href={links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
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
                className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
              >
                GitHub
              </a>
            </li>
          ) : null}
          <li>
            <a
              href={emailHref}
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
            >
              Email
            </a>
          </li>
          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center px-2 text-sm font-semibold text-ink underline-offset-4 hover:text-accent hover:underline"
            >
              Resume
            </a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
