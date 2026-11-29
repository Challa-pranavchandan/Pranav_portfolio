# Pranav's Portfolio

Personal portfolio website for Pranav, a final-year B.Tech Information Technology student and full-stack web developer. Built with the Next.js App Router, React 19, TypeScript, and Tailwind CSS v4.

## Tech Stack

- **Framework:** [Next.js 16](https://nextjs.org/) (`16.4.6`, App Router, Turbopack, `cacheComponents`, `partialPrefetching`)
- **UI Library:** React `19.3.0`
- **Language:** TypeScript `^5`
- **Styling:** Tailwind CSS `4.3.3` (`@tailwindcss/turbopack`) with custom `@theme` design tokens and `Inter`, `Poppins`, and `Barlow Condensed` via `next/font/google`
- **Tooling:** ESLint `^9` (`eslint-config-next`), Prettier `^3.10.1`

## Pages & Features

- **Home (`/`):** Single-page showcase featuring:
  - **Hero (`Hero`, `BadgeCard`):** Intro headline, pendulum-animated profile badge (`usePendulum`), and hero portrait.
  - **About (`AboutSection`, `EducationSteps`, `ProfileLinkCard`):** Bio summary, education steps, and GitHub / LeetCode profile cards.
  - **Work (`ProjectDeck`, `DeckCard`, `DeckScroll`):** Interactive stacked project deck linking to project case studies.
  - **Tech Stack (`TechStack`, `TechStackFilter`):** Filterable skills showcase with technology logos.
  - **Open For (`OpenFor`, `OpenForDeck`):** Services and roles available for (Backend Systems & APIs, Automation, Websites & Web Apps, AI/LLM Integrations).
  - **Experience (`ExperienceTimeline`, `ExperienceCard`, `TimelineProgress`):** Interactive timeline of work experience.
  - **Contact (`ContactCta`, `CopyEmailPill`):** Direct contact call-to-action with one-click email copy.
- **About (`/about`):** Dedicated about page with `AboutSection`, `IntroVideo`, `AboutTabs`, and `Timeline`.
- **Projects (`/projects`):** Project listing grid (`ProjectCard`) ordered by priority.
- **Project Detail (`/projects/[slug]`):** Static case-study pages (`generateStaticParams`) with problem/role/outcome breakdown, tech stack (`Chip`), live/GitHub links, and an accessible image/video carousel (`MediaCarousel`).
- **Navigation, Search & Accessibility:** Sticky header (`Nav`), command/search dialog (`SearchDialog`), full-screen mobile drawer (`MobileMenu`), `BackToTop`, `SkipLink`, `not-found.tsx`, `sitemap.ts`, `robots.ts`, `Person` JSON-LD, and Open Graph / Twitter metadata.

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables (optional)

Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable               | Description                                                                                               |
| ---------------------- | --------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_SITE_URL` | Canonical site URL used for metadata, `sitemap.ts`, and `robots.ts` (defaults to `http://localhost:3000`) |

### 3. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Available Scripts

| Command             | Description                                      |
| ------------------- | ------------------------------------------------ |
| `npm run dev`       | Start the Next.js development server (Turbopack) |
| `npm run build`     | Build the application for production             |
| `npm run start`     | Start the production server                      |
| `npm run lint`      | Run ESLint                                       |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`)    |
| `npm run format`    | Format all files with Prettier                   |

## Project Structure

```text
app/
  layout.tsx               Shared header, footer, fonts, metadata defaults, skip link
  page.tsx                 Home page (Hero, About, Work, Stack, Open For, Experience, Contact)
  about/page.tsx           About page
  projects/page.tsx        Projects listing page
  projects/[slug]/page.tsx Single project detail page
  not-found.tsx            Custom 404 page
  sitemap.ts               XML sitemap generator
  robots.ts                robots.txt generator
  globals.css              Tailwind v4 import and @theme design tokens
components/
  Nav.tsx                  Header navigation with section links and search trigger
  MobileMenu.tsx           Full-screen mobile menu
  SearchDialog.tsx         Quick navigation & project search modal
  Footer.tsx               Site footer
  SkipLink.tsx             Skip-to-main-content accessibility link
  BackToTop.tsx            Scroll-to-top button
  Hero.tsx                 Home hero section
  BadgeCard.tsx            Interactive hanging profile badge
  AboutSection.tsx         About summary, education steps, and GitHub/LeetCode cards
  AboutTabs.tsx            Tabbed about/experience/skills view
  EducationSteps.tsx       Education progression cards
  EducationReveal.tsx      Scroll-reveal wrapper for education section
  ProjectDeck.tsx          Stacked project deck section
  DeckCard.tsx             Individual deck card
  DeckScroll.tsx           Scroll-linked deck interaction
  TechStack.tsx            Tech stack section
  TechStackFilter.tsx      Category filter for tech stack
  OpenFor.tsx              Services / open-for section
  OpenForDeck.tsx          Interactive service cards
  ExperienceTimeline.tsx   Experience timeline section
  ExperienceCard.tsx       Individual experience card
  Timeline.tsx             Alternating/stacked education timeline
  TimelineProgress.tsx     Scroll progress indicator for timeline
  ContactCta.tsx           Home contact call-to-action section
  CopyEmailPill.tsx        Click-to-copy email pill
  ProfileLinkCard.tsx      GitHub / LeetCode link card
  LinkedInCard.tsx         Custom LinkedIn profile card
  ProjectCard.tsx          Project summary card
  MediaCarousel.tsx        Accessible image/video carousel
  IntroVideo.tsx           About page intro video
  RoleRotator.tsx          Rotating role label
  Button.tsx               Filled and outlined buttons
  Chip.tsx                 Static and filterable chips
  Placeholder.tsx          Surface-colored media placeholder
  icons.tsx                Inline SVG icons
content/
  profile.ts               Personal info, links, education, experience, skills, openFor
  projects.ts              Project entries and helpers
hooks/
  usePendulum.ts           Pendulum physics hook for BadgeCard
lib/
  skillAbbr.ts             Skill abbreviation helpers
public/
  images/                  Hero/badge photos, tech logos, project screenshots, og.png
  videos/                  Intro video and project demo clips
```

## Customization

### Updating Profile & Links

Edit [content/profile.ts](content/profile.ts) to update your `name`, `roles`, `intro`, `about`, `education`, `experience`, `skills`, `featuredStack`, `openFor`, `links` (`email`, `linkedin`, `twitter`, `github`, `leetcode`), `introVideo`, and `linkedinCard`.

### Adding a Project

1. Add a 3:2 cover image and screenshots/demo clips to `public/images/` and `public/videos/`.
2. Add a new entry to `rawProjects` in [content/projects.ts](content/projects.ts) with a unique `slug`, `order`, `title`, `summary`, `cover`, `media`, `pages`, `links`, `stack`, and optional `problem`, `role`, and `outcome`.

### Changing the Accent Color

Edit `--color-accent` in [app/globals.css](app/globals.css):

```css
--color-accent: #b3401f;
```

Ensure the chosen color maintains at least a 4.5:1 contrast ratio against `--color-paper` (`#ffffff`).

## Content Checklist

Items currently marked `TODO` in the codebase:

- [ ] Intro video (20s or less) and poster image (`public/videos/`, `public/images/`, and `introVideo` in `content/profile.ts`)
- [ ] Project cover images, screenshots/demo clips, page counts, links, tech stacks, and outcomes (`content/projects.ts`)
- [ ] Resume PDF at `public/resume.pdf`
- [ ] Final `about` summary (120 words max), `intro`, and `roles` in `content/profile.ts`
- [ ] Real email, LinkedIn, Twitter, GitHub, and LeetCode URLs (`links` in `content/profile.ts`)
- [ ] Social share image at `public/images/og.png` (1200 x 630)
- [ ] Final `--color-accent` token in `app/globals.css`

## Deployment (Vercel)

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in [Vercel](https://vercel.com/).
3. Optionally set `NEXT_PUBLIC_SITE_URL` under **Project Settings → Environment Variables**.
4. Deploy.
