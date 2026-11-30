export type ProjectMedia = {
  type: "image" | "video";
  src: string;
  alt: string;
  poster?: string;
};

export type Project = {
  slug: string; // lowercase, hyphens, never changes once shared
  title: string;
  summary: string; // one line, shown on the card
  cover?: string; // 3:2 image path under /public
  media: ProjectMedia[];
  pages: number; // the "No. of pages" detail
  links: { live?: string; github?: string };
  stack: string[];
  problem?: string;
  role?: string;
  meta?: string;
  outcome?: string; // one sentence, with a number only if true
  order: number; // lower shows first
};

const rawProjects: Project[] = [
  {
    order: 1,
    slug: "lita",
    title: "LITA (Livin In The Art)",
    summary:
      "Editorial contemporary fine art e-commerce platform with Medusa v2, Next.js 15, bespoke commissions, B2B trade workflows, and Razorpay/UPI payments.",
    cover: "/images/projects/lita.jpg",
    media: [
      {
        type: "image",
        src: "/images/projects/lita.jpg",
        alt: "Livin In The Art (LITA) storefront hero featuring contemporary fine art and navigation for Artwork, Exhibitions, Services, and Artists",
      },
    ],
    pages: 16,
    links: {
      live: "#",
      github: "https://github.com/Challa-pranavchandan/LITA",
    },
    stack: [
      "Next.js 15",
      "Medusa v2",
      "TypeScript",
      "Supabase",
      "Razorpay",
      "Cloudflare R2",
      "Redis",
      "Tailwind CSS",
      "Turborepo",
    ],
    meta: "Full-Stack E-Commerce · Next.js 15 & Medusa v2",
    problem:
      "Fine art collectors, interior designers, and architects in India need more than a standard catalog—requiring bespoke commission briefs, B2B trade onboarding, exhibition curation, and India-first INR payments.",
    role: "Built a Turborepo monorepo combining a Next.js 15 App Router storefront (ISR, GSAP, Framer Motion, Tailwind CSS) with a Medusa v2 commerce backend, custom modules (commissions, trade, gallery, exhibitions, journal, wishlist), Supabase PostgreSQL, Cloudflare R2 media storage, Resend emails, and Razorpay + Manual UPI checkout.",
    outcome:
      "Delivered an end-to-end contemporary fine art platform for the Indian market (INR) with on-demand ISR cache revalidation, presigned R2 commission uploads, Upstash Redis rate limiting, and custom Medusa Admin workflows.",
  },
  {
    order: 2,
    slug: "ekyc",
    title: "eKYC Automation System",
    summary:
      "Automated identity verification platform with a 4-step applicant KYC wizard, Tesseract.js OCR extraction, biometric face matching, and an admin review portal.",
    cover: "/images/projects/ekyc.png",
    media: [
      {
        type: "image",
        src: "/images/projects/ekyc.png",
        alt: "E-KYC Identity Verification Portal showing the 4-step applicant wizard with personal information and identity document OCR upload",
      },
    ],
    pages: 3,
    links: {
      live: "#",
      github: "https://github.com/Challa-pranavchandan/Ekyc-_Automation_System",
    },
    stack: [
      "React 19",
      "Node.js",
      "Express.js",
      "MongoDB",
      "Tesseract.js",
      "Vite",
      "Cloudinary",
      "JWT",
    ],
    meta: "Full-Stack Web App · Modular Monolith",
    problem:
      "Traditional KYC relies on physical documents and manual verification, creating slow customer onboarding and fraud risks while requiring high-latency OCR and biometric tasks to stay decoupled from transactional flows.",
    role: "Built a modular monolith with React 19 (Vite), Express.js v5, and MongoDB/Mongoose, featuring JWT RBAC auth, a 4-step applicant KYC wizard, Tesseract.js OCR polling, biometric face matching, Cloudinary/local uploads, and an admin review portal with audit logs and webhooks.",
    outcome:
      "Delivered an end-to-end eKYC workflow from Draft to Verified status with a black-and-white Dark/Light UI, automated document extraction, selfie-to-ID face verification, and compliance audit trails.",
  },
  {
    order: 3,
    slug: "weather-io",
    title: "weather.io",
    summary:
      "Real-time weather, air quality, and 5-day forecast dashboard with a server-side OpenWeatherMap API proxy.",
    cover: "/images/projects/weatherio.png",
    media: [
      {
        type: "image",
        src: "/images/projects/weatherio.png",
        alt: "weather.io dashboard showing current weather, air quality index, today's highlights, hourly forecast, and 5-day forecast",
      },
    ],
    pages: 1,
    links: {
      live: "https://realtime-weather-app-psi.vercel.app",
      github: "https://github.com/Challa-pranavchandan/RealtimeWeatherApp-main",
    },
    stack: [
      "HTML",
      "CSS",
      "JavaScript (ES Modules)",
      "Node.js",
      "Vercel Serverless",
      "OpenWeatherMap API",
    ],
    meta: "Web App · Vanilla JS & Serverless Proxy",
    problem:
      "Client-side weather apps often expose API keys in browser requests while needing debounced city search, geolocation fallback, and timezone-accurate data across multiple weather endpoints.",
    role: "Built the vanilla HTML/CSS/ES module dashboard, hash-based router (#/current-location, #/weather), 500 ms debounced geocoding search, and server-side API proxy (dev-server.js locally and Vercel Serverless Functions in production) with GitHub Actions CI/CD.",
    outcome:
      "Deployed live on Vercel with zero-exposure OPENWEATHER_API_KEY proxying across 5 endpoints, 24-hour 3-hour interval forecasts, 5-day outlooks, and 1–5 AQI health monitoring.",
  },
];

export const projects: Project[] = [...rawProjects].sort(
  (a, b) => a.order - b.order,
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
