# Pranav's Portfolio

Personal portfolio website for Pranav, a final-year B.Tech Information Technology student and full-stack web developer. Built with the Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (`16.4.6`, App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI Library:** React `19.3.0`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) with custom `@theme` design tokens and `Inter` via `next/font/google`
- **Email Delivery:** [Resend](https://resend.com/) REST API (with automatic console fallback in local development)
- **Tooling:** ESLint `^9` (`eslint-config-next`), Prettier `^3.10.1`

## Pages & Features

- **Home (`/`):** Hero section with rotating role titles (`RoleRotator`), intro summary, featured tech stack, and highlighted projects.
- **About (`/about`):** Bio, optional intro video (`IntroVideo`), education timeline (`Timeline`), experience, skills grouped by category, and LinkedIn profile card (`LinkedInCard`).
- **Projects (`/projects`):** Filterable project showcase (`ProjectCard`, `Chip`) ordered by priority.
- **Project Detail (`/projects/[slug]`):** Dedicated case-study page with problem/role/outcome breakdown, tech stack, live/GitHub links, and an accessible image/video carousel (`MediaCarousel`).
- **Contact (`/contact` & `/api/contact`):** Validated contact form (`ContactForm`) with honeypot spam protection (`website` field) and email delivery via Resend.
- **SEO & Accessibility:** Dynamic `sitemap.ts` and `robots.ts`, Open Graph & Twitter metadata in `app/layout.tsx`, custom `not-found.tsx`, `SkipLink`, and high-contrast `:focus-visible` outlines.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Description |
| --- | --- |
| `RESEND_API_KEY` | Resend API key for sending contact form emails |
| `CONTACT_TO_EMAIL` | Destination email address for contact submissions |
| `CONTACT_FROM_EMAIL` | Sender address (defaults to `onboarding@resend.dev` if omitted) |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, `sitemap.ts`, and `robots.ts` (defaults to `http://localhost:3000`) |

> When `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are not set, `POST /api/contact` logs submissions to the server console and returns `{ ok: true }` for local testing.

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Next.js development server (Turbopack) |
| `npm run build` | Build the application for production |
| `npm run start` | Start the production server |
| `npm run lint` | Run ESLint |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`) |
| `npm run format` | Format all files with Prettier |

## Project Structure

```text
app/
  layout.tsx               Shared header, footer, Inter font, metadata defaults, skip link
  page.tsx                 Home page
  about/page.tsx           About page
  projects/page.tsx        Projects listing page
  projects/[slug]/page.tsx Single project detail page
  contact/page.tsx         Contact page
  api/contact/route.ts     Contact form POST handler (validation, honeypot, Resend)
  not-found.tsx            Custom 404 page
  sitemap.ts               XML sitemap generator
  robots.ts                robots.txt generator
  globals.css              Tailwind v4 import and @theme design tokens
components/
  Nav.tsx                  Header navigation
  MobileMenu.tsx           Full-screen mobile menu
  Footer.tsx               Site footer
  SkipLink.tsx             Skip-to-main-content accessibility link
  Button.tsx               Filled and outlined buttons
  Chip.tsx                 Static and filterable chips
  LinkedInCard.tsx         Custom LinkedIn profile card
  ProjectCard.tsx          Project summary card
  MediaCarousel.tsx        Accessible image/video carousel
  Timeline.tsx             Education timeline
  IntroVideo.tsx           About page intro video
  RoleRotator.tsx          Home page rotating role label
  ContactForm.tsx          Validated contact form
  Placeholder.tsx          Surface-colored media placeholder
  icons.tsx                Inline SVG icons
content/
  profile.ts               Personal info, links, education, experience, skills
  projects.ts              Project entries and helpers
public/
  images/                  Project screenshots, profile photo, og.png
  videos/                  Intro video and project demo clips
```

## Customization

### Updating Profile & Links

Edit `content/profile.ts` to update your name, rotating `roles`, `intro`, `about` bio, `education`, `experience`, `skills`, `featuredStack`, social `links`, `introVideo`, and `linkedinCard`.

### Adding a Project

1. Add a 3:2 cover image and screenshots/demo clips to `public/images/` and `public/videos/`.
2. Add a new entry to `rawProjects` in `content/projects.ts` with a unique `slug`, `order`, `title`, `summary`, `cover`, `media`, `pages`, `links`, `stack`, and optional `problem`, `role`, and `outcome`.

### Changing the Accent Color

Edit `--color-accent` in `app/globals.css`:

```css
--color-accent: #b3401f;
```

Ensure the chosen color maintains at least a 4.5:1 contrast ratio against `--color-paper` (`#ffffff`).

## Content Checklist

Items currently marked `TODO` in the codebase:

- [ ] Profile photo (`public/images/` + `linkedinCard.photo` in `content/profile.ts`)
- [ ] Intro video (20s or less) and poster image (`public/videos/`, `public/images/`, and `introVideo` in `content/profile.ts`)
- [ ] Project cover images, screenshots/demo clips, page counts, links, tech stacks, and outcomes (`content/projects.ts`)
- [ ] Resume PDF at `public/resume.pdf`
- [ ] Final `about` summary (120 words max), `intro`, and `roles` in `content/profile.ts`
- [ ] Class XII and Class X school names and years (`education` in `content/profile.ts`)
- [ ] Real email, LinkedIn, Twitter, and GitHub URLs (`links` in `content/profile.ts`)
- [ ] Social share image at `public/images/og.png` (1200 x 630)
- [ ] Final `--color-accent` token in `app/globals.css`

## Deployment (Vercel)

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Configure `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` under **Project Settings → Environment Variables**.
4. Deploy.
