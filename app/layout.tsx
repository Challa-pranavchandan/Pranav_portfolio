import type { Metadata } from "next";
import { Barlow_Condensed, Inter, Poppins } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Nav, type NavSectionItem } from "@/components/Nav";
import { SkipLink } from "@/components/SkipLink";
import { profile } from "@/content/profile";
import { projects } from "@/content/projects";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500"],
  variable: "--font-barlow-condensed",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL || "https://pranavchandanchalla.site";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${profile.name}, Web Developer`,
    template: `%s | ${profile.name}, Web Developer`,
  },
  description: profile.intro,
  openGraph: {
    type: "website",
    title: `${profile.name}, Web Developer`,
    description: profile.intro,
    images: [
      {
        url: "/images/og.png",
        width: 1200,
        height: 630,
        alt: `${profile.name} portfolio`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name}, Web Developer`,
    description: profile.intro,
    images: ["/images/og.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const navSections: NavSectionItem[] = [
    { id: "about", href: "/#about", label: "About" },
    { id: "work", href: "/#work", label: "Work" },
    ...(profile.skills.length > 0 || profile.featuredStack.length > 0
      ? [{ id: "stack", href: "/#stack", label: "Stack" }]
      : []),
    ...(profile.openFor && profile.openFor.length > 0
      ? [{ id: "open-for", href: "/#open-for", label: "Open For" }]
      : []),
    ...(profile.experience.length > 0
      ? [{ id: "experience", href: "/#experience", label: "Experience" }]
      : []),
    ...(profile.education.length > 0
      ? [{ id: "education", href: "/#education", label: "Education" }]
      : []),
    { id: "contact", href: "/#contact", label: "Contact" },
  ];

  const searchProjects = projects.map((project) => ({
    slug: project.slug,
    title: project.title,
  }));

  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} ${barlowCondensed.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="flex min-h-full flex-col bg-paper text-ink"
      >
        <SkipLink />
        <Suspense
          fallback={
            <header className="sticky top-0 z-50 h-[var(--header-h)] bg-hero-bg/85 backdrop-blur-md">
              <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between px-6 lg:px-8">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-hero-ink font-[family-name:var(--font-hero)] text-[14px] font-semibold tracking-wide text-paper">
                  {profile.name.charAt(0).toUpperCase()}
                </span>
              </div>
            </header>
          }
        >
          <Nav
            name={profile.name}
            primaryRole={profile.roles[0] ?? ""}
            sections={navSections}
            projects={searchProjects}
          />
        </Suspense>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer name={profile.name} links={profile.links} />
      </body>
    </html>
  );
}
