import type { Metadata } from "next";
import { Button } from "@/components/Button";
import { ContactForm } from "@/components/ContactForm";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with ${profile.name} via email, LinkedIn, GitHub, or the contact form.`,
};

export default function ContactPage() {
  const emailHref =
    profile.links.email === "#" || profile.links.email.startsWith("mailto:")
      ? profile.links.email
      : `mailto:${profile.links.email}`;

  const contactRows: {
    mark: string;
    label: string;
    href: string;
    external: boolean;
  }[] = [
    { mark: "G", label: "Email", href: emailHref, external: false },
    {
      mark: "in",
      label: "LinkedIn",
      href: profile.links.linkedin,
      external: true,
    },
  ];

  if (profile.links.twitter) {
    contactRows.push({
      mark: "t",
      label: "Twitter",
      href: profile.links.twitter,
      external: true,
    });
  }

  if (profile.links.github) {
    contactRows.push({
      mark: "gh",
      label: "GitHub",
      href: profile.links.github,
      external: true,
    });
  }

  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-12">
        <div>
          <h1 className="text-[32px] leading-[1.1] font-bold md:text-[40px]">
            You can contact me on
          </h1>

          <ul className="mt-8 flex flex-col gap-4">
            {contactRows.map((row) => (
              <li key={row.label}>
                <a
                  href={row.href}
                  target={row.external ? "_blank" : undefined}
                  rel={row.external ? "noopener noreferrer" : undefined}
                  className="flex min-h-[56px] items-center gap-4 rounded-[var(--radius-card)] border-2 border-ink bg-paper px-4 text-base font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 border-ink text-sm font-bold"
                  >
                    {row.mark}
                  </span>
                  <span>{row.label}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="mt-6">
            <Button href="/resume.pdf" external variant="outlined">
              Download resume
            </Button>
          </div>
        </div>

        <div className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6 md:p-8">
          <ContactForm fallbackEmail={profile.links.email} />
        </div>
      </div>
    </div>
  );
}
