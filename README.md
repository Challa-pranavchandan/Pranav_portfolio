# Pranav's Portfolio

Personal portfolio website for Pranav, a final-year B.Tech Information Technology student and full-stack developer.

## Install and run

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

For a production build:

```bash
npm run build
npm run start
```

Other useful scripts:

- `npm run lint` — run ESLint
- `npm run typecheck` — run TypeScript (`tsc --noEmit`)
- `npm run format` — format files with Prettier

## Folder structure

```text
app/
  layout.tsx              shared header, footer, fonts, metadata defaults, skip link
  page.tsx                Home
  about/page.tsx          About
  projects/page.tsx       Projects
  projects/[slug]/page.tsx Single project
  contact/page.tsx        Contact
  api/contact/route.ts    Contact form handler
  not-found.tsx           404 page
  sitemap.ts              XML sitemap
  robots.ts               robots.txt
  globals.css             Tailwind import and @theme tokens
components/
  Nav.tsx                 Header navigation
  MobileMenu.tsx          Full-screen mobile menu
  Footer.tsx              Site footer
  SkipLink.tsx            Skip to main content link
  Button.tsx              Filled and outlined buttons
  Chip.tsx                Static and filterable chips
  LinkedInCard.tsx        Custom LinkedIn profile card
  ProjectCard.tsx         Project summary card
  MediaCarousel.tsx       Accessible image/video carousel
  Timeline.tsx            Education timeline
  IntroVideo.tsx          About page intro video
  RoleRotator.tsx         Home page rotating role label
  ContactForm.tsx         Validated contact form
  Placeholder.tsx         Surface-colored media placeholder
  icons.tsx               Inline SVG icons
content/
  profile.ts              All personal info, links, education, experience, skills
  projects.ts             Project entries and helpers
public/
  images/                 Project screenshots, profile photo, og.png
  videos/                 Intro video and project demo clips
```

## How to add a project

1. Add the project's cover image (3:2) and screenshots/videos to `public/images/` and `public/videos/`.
2. Add a new entry to `rawProjects` in `content/projects.ts` with a unique `slug`, `order`, `title`, `summary`, `cover`, `media`, `pages`, `links`, `stack`, and optional `problem`, `role`, and `outcome`.

## How to change the accent color

Edit `--color-accent` in `app/globals.css`:

```css
--color-accent: #b3401f;
```

Make sure the chosen color maintains at least a 4.5:1 contrast ratio on `#FFFFFF` (`paper`).

## Environment variables

Copy `.env.example` to `.env.local`:

```text
RESEND_API_KEY=
CONTACT_TO_EMAIL=
CONTACT_FROM_EMAIL=
NEXT_PUBLIC_SITE_URL=http://localhost:3000
```

- When `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, `/api/contact` sends email via the Resend REST API.
- When they are not set, `/api/contact` logs submissions to the server console and returns `{ ok: true }` for local testing.

## Content to add

- [ ] Profile photo (`public/images/` + `linkedinCard.photo` in `content/profile.ts`)
- [ ] Intro video (20 seconds or less) and its poster image (`public/videos/` + `public/images/` + `introVideo` in `content/profile.ts`)
- [ ] Screenshots or demo clips for each project (`public/images/` + `public/videos/` + `content/projects.ts`)
- [ ] Live and GitHub links, page counts, tech stacks, and one verified outcome per project (`content/projects.ts`)
- [ ] `public/resume.pdf`
- [ ] About me text (120 words at most, `about` in `content/profile.ts`) and real Home `intro` and `roles`
- [ ] School names and years for Class XII and Class X (`education` in `content/profile.ts`)
- [ ] Real LinkedIn, email, Twitter, and GitHub URLs (`links` in `content/profile.ts`)
- [ ] Share image at `public/images/og.png` (1200 x 630)
- [ ] Final `--color-accent` in `app/globals.css`

## Deploy to Vercel

1. Push the repository to GitHub, GitLab, or Bitbucket.
2. Import the project in Vercel.
3. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL`, `CONTACT_FROM_EMAIL`, and `NEXT_PUBLIC_SITE_URL` in Vercel Project Settings -> Environment Variables.
4. Deploy.
