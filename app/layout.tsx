import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Suspense } from "react";
import { Footer } from "@/components/Footer";
import { Nav } from "@/components/Nav";
import { SkipLink } from "@/components/SkipLink";
import { profile } from "@/content/profile";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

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
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-paper text-ink">
        <SkipLink />
        <Suspense
          fallback={
            <header className="border-b-2 border-ink bg-paper">
              <div className="mx-auto flex max-w-[1100px] items-center justify-between px-5 py-4 md:px-12">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-ink text-lg font-bold text-ink">
                  {profile.name.charAt(0)}
                </span>
              </div>
            </header>
          }
        >
          <Nav brandInitial={profile.name.charAt(0)} />
        </Suspense>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer name={profile.name} links={profile.links} />
      </body>
    </html>
  );
}
