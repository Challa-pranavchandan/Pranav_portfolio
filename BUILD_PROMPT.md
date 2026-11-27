# Build Prompt: Pranav's Portfolio Website

Paste this whole file into your coding agent (Claude Code, Cursor, etc.) as the first message in an empty project folder. It is self-contained: everything the agent needs from the design document and wireframes is written out below.

---

## 0. Your role and goal

You are a senior frontend engineer. Build a personal portfolio website for **Pranav**, a final-year B.Tech Information Technology student and full-stack developer who is applying for SDE-1 and frontend/full-stack roles.

The site's job is to get interviews by showing real projects within the first minute of a visit. The main visitors are recruiters and hiring engineers, often on a phone, who give the site one to two minutes.

Build exactly what this file describes. Do not add pages, libraries or features that are not listed here.

### How to work

- Work through the **build stages in section 12** in order. After each stage, run the checks listed for it, fix problems, commit, and then continue.
- Do not stop to ask questions unless you are truly blocked. For anything undecided, use the default given in **section 13** and leave a clearly marked `TODO` so it is easy to find and change.
- **Never invent facts.** Where real content is missing (photos, videos, project links, school names, results), build a placeholder and mark it `TODO`. Do not make up numbers, dates, links or achievements.
- Keep every piece of text and every link in the `content/` files, never hard-coded in components or pages.
- At the end, give the final report described in section 14.

---

## 1. Tech stack and setup

| Layer          | Choice                                                          |
| -------------- | --------------------------------------------------------------- |
| Framework      | Next.js (latest stable), App Router, TypeScript in strict mode  |
| Styling        | Tailwind CSS (latest stable), tokens defined once in the theme  |
| Fonts          | Inter via `next/font/google`, weights 400, 500, 600, 700        |
| Images         | `next/image`                                                    |
| Contact form   | A Next.js route handler at `/api/contact` (see section 8)       |
| Hosting target | Vercel (nothing Vercel-specific may be required to run locally) |
| Linting        | ESLint and Prettier                                             |

Setup steps:

1. Create the project with `create-next-app` using TypeScript, Tailwind, ESLint, the App Router and the `src` directory turned **off** (use `app/` at the root, as in section 2). Use the `@/*` import alias.
2. Add Prettier and an `npm run format` script. Add a `typecheck` script (`tsc --noEmit`).
3. Do not install any UI component library, animation library or icon package. Icons are small inline SVG components.
4. Create `.env.example` listing the variables from section 8 and make sure `.env.local` is in `.gitignore`.
5. Initialise git and make the first commit after setup.

---

## 2. Folder structure

Create exactly this structure:

```text
app/
  layout.tsx              shared header, footer, fonts, metadata defaults, skip link
  page.tsx                Home
  about/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  contact/page.tsx
  api/contact/route.ts    form handler
  not-found.tsx
  sitemap.ts
  robots.ts
  globals.css             Tailwind import and @theme tokens
components/
  Nav.tsx  MobileMenu.tsx  Footer.tsx  SkipLink.tsx
  Button.tsx  Chip.tsx  LinkedInCard.tsx
  ProjectCard.tsx  MediaCarousel.tsx  Timeline.tsx
  IntroVideo.tsx  RoleRotator.tsx  ContactForm.tsx
  Placeholder.tsx         grey surface with a label, used wherever media is missing
  icons.tsx               inline SVG icons
content/
  profile.ts
  projects.ts
public/
  images/  videos/
README.md
.env.example
```

Rules for this structure:

- Page files only arrange components and read from `content/`.
- Components take their content as props and contain no hard-coded text, except fixed interface labels such as "Skip to content" or "Previous image".
- Use server components by default. Mark a component `"use client"` only when it needs state or browser events: `MobileMenu`, `RoleRotator`, `MediaCarousel`, `IntroVideo`, `ContactForm`.

---

## 3. Design tokens

The look is flat, bordered and high contrast. One accent color only.

Put these in `app/globals.css` using Tailwind's `@theme` block (Tailwind v4 style; if the installed version differs, define the same tokens in its config):

```css
@import "tailwindcss";

@theme {
  --color-ink: #1a1a1a; /* text, borders, filled buttons */
  --color-paper: #ffffff; /* page background */
  --color-muted: #4a4a4a; /* secondary text, captions */
  --color-surface: #e4e4e4; /* image/video placeholders, badge background */
  --color-divider: #d4d4d4; /* quiet rules, menu dividers */
  --color-accent: #b3401f; /* TODO: temporary accent, replace with one color from Pranav's artwork. Must keep 4.5:1 on paper. */

  --font-sans: var(--font-inter), system-ui, sans-serif;

  --radius-card: 8px; /* cards, inputs, timeline boxes */
  --radius-button: 22px; /* buttons */
  --radius-chip: 20px; /* chips */
}
```

Token rules:

- Borders are `2px solid` in `ink` on cards, buttons, inputs and timeline boxes.
- Spacing uses only 4, 8, 12, 16, 24, 32, 48 and 64 px. No other values.
- No shadows, no gradients, no emoji.
- Never show state by color alone. Add an underline, a mark or a label.
- The accent is used for link hover, the active nav mark and at most one highlight per page.
- Body background is `paper`, body text is `ink`.

---

## 4. Typography and layout

### Type scale

| Role               | Desktop     | Mobile      | Weight |
| ------------------ | ----------- | ----------- | ------ |
| Home title         | 64 px       | 44 px       | 700    |
| Page title         | 48 px       | 34 px       | 700    |
| Section heading    | 32 px       | 28 px       | 700    |
| Card title         | 22 px       | 20 px       | 600    |
| Body               | 16 px       | 16 px       | 400    |
| Small and captions | 13 to 14 px | 13 to 14 px | 400    |
| Buttons and nav    | 16 px       | 16 px       | 600    |

- Body line height 1.6, headings 1.1. Paragraphs stay under 65 characters wide.
- Never use text below 13 px.

### Layout

| Rule            | Value                                                                 |
| --------------- | --------------------------------------------------------------------- |
| Content width   | Max 1100 px, centered                                                 |
| Side padding    | 48 px desktop, 20 px mobile                                           |
| Breakpoint      | 768 px. Below it: menu button, one column, stacked timeline           |
| Section spacing | 56 to 64 px desktop, 40 px mobile                                     |
| Card grid       | Two columns when each card can be at least 440 px wide, otherwise one |
| Touch targets   | At least 44 px tall and wide, 8 px between neighbours                 |

Use a single `Container` pattern (a wrapper with `mx-auto max-w-[1100px] px-5 md:px-12`) so every page lines up.

---

## 5. Component specifications

### Nav

- Logo on the left: a 44 px circle with a 2 px ink border containing the letter "P", linking to `/`.
- On the right: **About**, **Projects**, **Contact** as text links, then an outlined **Resume** button linking to `/resume.pdf` in a new tab.
- A 2 px bottom border separates the nav from the page.
- The current page link has a 3 px ink underline and `aria-current="page"`.
- Under 768 px the right side is replaced by a 44 px menu button (hamburger icon, `aria-label="Open menu"`).

### MobileMenu

- Opens a full-screen white panel with a close button (`aria-label="Close menu"`) in the same position as the menu button.
- Links, each at least 64 px tall with a 2 px divider: **Home, About, Projects, Contact**, then an outlined **Resume** button.
- Behaviour: focus moves inside when opened and returns to the menu button when closed. Closes on Escape, on a link tap and on the close button. The page behind does not scroll while it is open.

### Button

- Two variants: `filled` (ink background, paper text) and `outlined` (paper background, ink text). Both have a 2 px ink border, 22 px radius, 44 px height, 600 weight, 24 px horizontal padding.
- Renders an `<a>` when given an `href` and a `<button>` otherwise.
- External links get `target="_blank"` and `rel="noopener noreferrer"`.
- At most one filled button per section.

### Chip

- 2 px ink border, 20 px radius, 14 px text, 4 to 6 px vertical padding.
- A static label by default. A filter variant (used only if filters are built) is a `<button>` with `aria-pressed`; the selected state is a filled ink background.

### ProjectCard

- 2 px ink border box with 16 to 20 px padding.
- Top to bottom: cover image (3:2, 2 px ink border, grey `Placeholder` if missing), title (card title style), one-line summary in `muted`, then two buttons side by side: **About** (outlined, links to `/projects/[slug]`) and **Links ↗** (outlined, goes to the project's live link, or its GitHub link if there is no live link, in a new tab).
- The whole card is not a link, so the two buttons stay clear targets.

### MediaCarousel

- One image or video at a time inside a 2 px ink bordered box, with `aspect-[16/10]`.
- Previous (`‹`) and next (`›`) round buttons, 52 px, 2 px ink border. On desktop they sit on either side of the media. On mobile they sit centered under it.
- Works with the left and right arrow keys, swipe on touch screens, and loops.
- Announces the position as "2 of 5" to screen readers (visually hidden live text, polite).
- Preloads the next image. Every item has alt text.

### Timeline (Education)

- A vertical 2 px ink line with a 20 px round node (2 px ink border, white fill) per entry.
- **Desktop (768 px and up):** entries alternate: first box on the left of the line, second on the right, and so on.
- **Mobile:** the line sits on the left and every box is on the right.
- Each box: 2 px ink border, 8 px radius, 16 px padding, with the title in 600 weight, then place and year in `muted` at 14 px.

### IntroVideo, RoleRotator, ContactForm, LinkedInCard, Footer, Placeholder

Specified in sections 7 and 8.

### Placeholder

- A `surface` colored box with a 2 px ink border and a centered 14 px `muted` label (for example "Screenshot" or "Intro video"). It is used wherever an image or video file is missing, so the site looks complete before real media exists. Swapping in real media must only require editing the content files and adding the file to `public/`.

### Footer

- Same on every page, 2 px top border. Contains links to LinkedIn, GitHub, Email and Resume, plus the current year and "Pranav".

---

## 6. Content files

Create these typed files first. Components and pages read only from here.

### `content/profile.ts`

```ts
export type Profile = {
  name: string;
  roles: string[]; // rotating line on Home
  intro: string; // Home hero, 2 to 3 short lines
  about: string; // About box, 120 words at most
  education: { title: string; place: string; year: string }[];
  experience: { title: string; place: string; note: string }[];
  skills: { group: string; items: string[] }[];
  links: { email: string; linkedin: string; twitter?: string; github?: string };
  linkedinCard: { headline: string; photo?: string };
};
```

Fill it with:

- `name`: "Pranav".
- `roles`: `["Web developer", "Full-stack developer"]` with a `// TODO: confirm the roles for the rotating line`.
- `intro`: a short placeholder sentence marked `// TODO: write real intro`.
- `about`: a placeholder marked `// TODO: write About me, 120 words at most`.
- `education`:
  1. `{ title: "B.Tech, Information Technology", place: "Guru Ghasidas Central University", year: "Graduating 2026" }`
  2. `{ title: "Class XII", place: "[TODO: school or college name]", year: "[TODO: year]" }`
  3. `{ title: "Class X", place: "[TODO: school name]", year: "[TODO: year]" }`
- `experience`: `[{ title: "Developer intern", place: "Microgrid Technologies Pvt Ltd, Visakhapatnam", note: "Built FastAPI endpoints and React features. Reduced Supabase egress costs by 90%." }]`
- `skills`:
  - Frontend: React
  - Backend: Node.js, Express.js, FastAPI
  - Data: PostgreSQL, MongoDB, Supabase
  - Tools: Docker, Python
- `links`: email, LinkedIn, Twitter and GitHub all set to `"#"` with `// TODO: real URL`.
- `linkedinCard`: `{ headline: "Web developer", photo: undefined }` with a TODO for the photo.

### `content/projects.ts`

```ts
export type Project = {
  slug: string; // lowercase, hyphens, never changes once shared
  title: string;
  summary: string; // one line, shown on the card
  cover?: string; // 3:2 image path under /public
  media: {
    type: "image" | "video";
    src: string;
    alt: string;
    poster?: string;
  }[];
  pages: number; // the "No. of pages" detail
  links: { live?: string; github?: string };
  stack: string[];
  problem?: string;
  role?: string;
  outcome?: string; // one sentence, with a number only if true
  order: number; // lower shows first
};
```

Create four entries. The first three are real projects; the fourth is a placeholder slot.

| order | slug        | title                  | summary                           |
| ----- | ----------- | ---------------------- | --------------------------------- |
| 1     | `ekyc`      | eKYC Automation System | Full-stack eKYC automation        |
| 2     | `contextiq` | ContextIQ              | RAG-powered document Q&A engine   |
| 3     | `claimlens` | ClaimLens              | Insurance claim simulation engine |
| 4     | `project-4` | [TODO: Project name]   | [TODO: one-line description]      |

For every entry: `media` is an empty array or one placeholder item, `pages` is `0` with `// TODO`, `links` are `"#"` with `// TODO`, `stack` is `[]` with `// TODO`, and `problem`, `role` and `outcome` are left undefined with a `// TODO` comment. Do not write any descriptions, technologies or results you were not given.

Export a helper `getProject(slug)` and a sorted `projects` array.

---

## 7. Pages

All pages share the Nav at the top and the Footer at the bottom. Wireframes below are simplified: `[ ]` is a box, `( )` is a button.

### 7.1 Home (`/`)

```text
+--------------------------------------------------------------+
| (P)                          About  Projects  Contact (Resume)|
+--------------------------------------------------------------+
|  Hey,                                   +-----------------+  |
|  I'm Pranav                             |  LinkedIn card  |  |
|  I'm a [ web developer ]                |  photo          |  |
|  intro line ...                         |  name, headline |  |
|  ( Works )  ( Resume )                  +-----------------+  |
|                                          Wanna know me? ->   |
|                                                              |
|  RECOMMENDED: Featured projects (3 cards) and Tech stack     |
+--------------------------------------------------------------+
```

- Hero is a two-column wrap: text column grows, LinkedIn card column is 280 to 340 px wide. On mobile it stacks, text first.
- Title is "Hey," then "I'm Pranav" on the next line (Home title style).
- The role line reads "I'm a" followed by the current role from `RoleRotator`, with a 3 px ink underline under the role.
- **Works** is a filled button linking to `/projects`. **Resume** is outlined, links to `/resume.pdf` in a new tab.
- **LinkedInCard** is a custom card, not the official badge script: 2 px ink border, 16 px radius, `surface` background, a 72 px round photo (placeholder circle if missing), the name, the headline, and a label "LinkedIn". The whole card links to the LinkedIn profile in a new tab. It is 340 px tall on desktop and about 200 px on mobile.
- Below the card: a link "Wanna know me? →" to `/about`.
- **Recommended additions (build them):** a "Featured projects" row of the first three projects as small cards (cover, title), then a "Tech stack" row of chips: React, Node.js, FastAPI, PostgreSQL, Docker, Supabase.

### 7.2 About (`/about`)

```text
+--------------------------------------------------------------+
| Nav                                                          |
+--------------------------------------------------------------+
| [        Intro video (poster, plays once, then stops)      ]  |
| [                  380 px tall on desktop                  ]  |
+--------------------------------------------------------------+
|  About me                                                    |
|  [ bordered box with a short text                          ] |
|                                                              |
|  Education                                                   |
|  [ B.Tech ... ]--o                                           |
|                  o--[ Class XII ... ]                        |
|  [ Class X ... ]-o                                           |
|                                                              |
|  RECOMMENDED: [ Experience ]   [ Skills ]                    |
+--------------------------------------------------------------+
```

1. `IntroVideo`, full width. 380 px tall on desktop, 220 px on mobile, `surface` background, 2 px ink bottom border. If no video file exists, show a `Placeholder` labelled "Intro video".
2. **About me**: section heading, then one bordered box (2 px ink, 8 px radius, 28 px padding) holding `profile.about`.
3. **Education**: section heading, then the `Timeline` with `profile.education`.
4. **Recommended additions (build them):** two bordered boxes side by side that wrap on mobile: **Experience** (`profile.experience`) and **Skills** (each group as a bold label followed by its chips).

### 7.3 Projects (`/projects`)

```text
+--------------------------------------------------------------+
| Nav                                                          |
+--------------------------------------------------------------+
|  Projects                                                    |
|  RECOMMENDED: (All) (Full-stack) (AI)    <- only if > 6 items |
|  +-----------------------+  +-----------------------+        |
|  | [image]               |  | [image]               |        |
|  | eKYC Automation System|  | ContextIQ             |        |
|  | summary               |  | summary               |        |
|  | (About) (Links)       |  | (About) (Links)       |        |
|  +-----------------------+  +-----------------------+        |
|  (two more cards)                                            |
+--------------------------------------------------------------+
```

- Page title "Projects" (Page title style), then the grid of `ProjectCard` sorted by `order`.
- Do **not** build the filter chips now (there are fewer than six projects). Leave a short code comment saying where they would go.

### 7.4 Single project (`/projects/[slug]`)

```text
+--------------------------------------------------------------+
| Nav                                                          |
+--------------------------------------------------------------+
|  <- All projects                       [Project title]       |
|  ( < )  [        media: image or video          ]  ( > )     |
|  +---------------------------+  RECOMMENDED:                 |
|  | Details                   |  Overview                     |
|  | No. of pages: n           |  problem / role / outcome     |
|  | Links: (Live) (GitHub)    |  Tech stack: chips            |
|  +---------------------------+                               |
+--------------------------------------------------------------+
```

- Use `generateStaticParams` so every project gets a static page. Unknown slugs call `notFound()`.
- Top row: a "← All projects" text link to `/projects` and the project title (40 px on desktop, 32 px on mobile).
- `MediaCarousel` with the project's `media`. If `media` is empty, show one `Placeholder` labelled "Screenshots / demo video".
- **Details** box: "No. of pages" with `project.pages`, and a "Links" row with **Live ↗** and **GitHub ↗** outlined buttons (only show the ones that exist).
- **Recommended additions (build them):** an Overview box showing problem, role and outcome (skip any that are undefined; if all are undefined show a muted "TODO: add overview" line during development only) and the tech stack as chips.
- Set the page title and description from the project (see section 9).

### 7.5 Contact (`/contact`)

```text
+--------------------------------------------------------------+
| Nav                                                          |
+--------------------------------------------------------------+
|  You can contact me on             +-----------------------+ |
|  [G]  Email                        | Or send a message     | |
|  [in] LinkedIn                     | Name    [          ]  | |
|  [t]  Twitter                      | Email   [          ]  | |
|  RECOMMENDED: [gh] GitHub          | Message [          ]  | |
|  ( Download resume )               | ( Send )              | |
|                                    +-----------------------+ |
+--------------------------------------------------------------+
```

- Left column: the heading "You can contact me on" (Page title style, a little smaller is fine), then link rows. Each row is a 56 px tall link with a 2 px ink border, 8 px radius, a 32 px circle at the left holding the short mark ("G", "in", "t", "gh"), then the label.
- Order: Email, LinkedIn, Twitter, then the recommended extras: GitHub and an outlined **Download resume** button.
- The Twitter row only renders if `links.twitter` is set.
- Right column: `ContactForm` in a 2 px ink bordered box with 28 px padding. On mobile the columns stack, links first.

### 7.6 Not found

- Simple page: "Page not found", short sentence, and two buttons: **Home** (filled) and **Projects** (outlined).

---

## 8. Behaviour

### IntroVideo (About)

- Shows the poster first, then autoplays **muted** and `playsInline`, plays **once** (no loop), and stops on the last frame.
- A visible play / replay button is always present (44 px, labelled). The video never plays sound by itself.
- If the visitor has `prefers-reduced-motion: reduce`, do not autoplay: show the poster with the play button.
- Lazy-load the video so it does not delay the rest of the page.
- If no video file is configured, render the `Placeholder` and no controls.
- Keep the video source and poster path in `content/profile.ts` (add `introVideo?: { src: string; poster: string }`).

### RoleRotator (Home)

- Cycles through `profile.roles` every 3 seconds with a 200 ms fade. Pauses on hover and on keyboard focus.
- Screen readers get the first role as static text only. Do not use a live region.
- With `prefers-reduced-motion: reduce`, show the first role and never change it.
- With only one role, render it statically.

### MediaCarousel

As in section 5. Use `role="group"` with `aria-roledescription="carousel"` and an accessible label.

### ContactForm

- Fields: Name (required), Email (valid email), Message (at least 10 characters). Each field has a visible `<label>`.
- Validate on submit and on blur. Error text appears under the field in 14 px, linked with `aria-describedby`, and the first invalid field receives focus. No popups or alerts.
- A hidden spam field (honeypot). If it is filled, silently pretend success.
- The Send button is disabled and shows "Sending…" while the request runs.
- On success, replace the form with a confirmation message ("Thanks, I'll reply soon") and move focus to it.
- On failure, show the error and a `mailto:` link to `profile.links.email` as a fallback.
- `POST /api/contact` in `app/api/contact/route.ts`:
  - Re-validate on the server and return JSON `{ ok: true }` or `{ ok: false, error }` with the right status code.
  - If `RESEND_API_KEY` and `CONTACT_TO_EMAIL` are set, send the message using the Resend REST API with `fetch` (no extra package). If they are not set, log the message to the server console and return `{ ok: true }` so the form can be tested locally. Add a `// TODO` explaining this.
  - Never expose keys to the browser.
- `.env.example`: `RESEND_API_KEY=`, `CONTACT_TO_EMAIL=`, `CONTACT_FROM_EMAIL=`.

### Links

- External links and the resume open in a new tab with `rel="noopener noreferrer"`. Internal links never open a new tab.

---

## 9. Accessibility, performance and SEO

### Accessibility (WCAG 2.2 AA)

- Text contrast at least 4.5:1 (3:1 for text 24 px and above).
- Everything works with the keyboard alone, in a logical order, with a visible focus ring: 3 px ink outline with a 2 px offset, on every interactive element.
- One `h1` per page, headings in order. Use landmarks: `header`, `nav`, `main`, `footer`.
- A "Skip to content" link is the first focusable element and jumps to `main`.
- Use real `<button>` and `<a>`, never clickable `div`s. Icon-only controls have an `aria-label`. Decorative SVG gets `aria-hidden="true"`.
- Respect `prefers-reduced-motion` everywhere.

### Performance (mobile, 4G)

| Metric                           | Target                  |
| -------------------------------- | ----------------------- |
| Largest Contentful Paint         | Under 2.5 s             |
| Cumulative Layout Shift          | Under 0.1               |
| Interaction to Next Paint        | Under 200 ms            |
| First-load JavaScript            | Under 150 KB compressed |
| Lighthouse (all four categories) | 90 or higher            |

- Use `next/image` with set width and height. Only the first visible image is `priority`.
- Load video and below-the-fold images lazily. No third-party scripts at all.

### SEO and sharing

- Each page exports its own `metadata` with a title and description. Title format: `"Page | Pranav, Web Developer"`. Project pages use the project title and summary.
- Add Open Graph and Twitter card metadata with a share image at `/images/og.png` (1200 by 630). If the file does not exist, note it as a TODO in the README.
- `app/sitemap.ts` lists all pages and every project. `app/robots.ts` allows everything and points to the sitemap. Read the site URL from `NEXT_PUBLIC_SITE_URL` (default `http://localhost:3000`).
- Add `Person` JSON-LD on Home.
- No tracking cookies and no analytics at launch.

---

## 10. Code rules

- TypeScript strict. No `any`.
- Components are `PascalCase.tsx`. Content and image files are lowercase with hyphens. Route folders are lowercase.
- Style only with Tailwind classes and the tokens in section 3. No hard-coded colors or pixel values outside the token scale (the 1100 px content width, 44 px touch targets and the sizes in this file are the allowed exceptions).
- ESLint and Prettier must pass and `npm run build` must finish with no warnings before each commit.
- Commit messages are short, imperative, and start with `feat:`, `fix:`, `docs:` or `chore:`. Make one commit per stage at least.
- `.env.local` is git-ignored. Never commit keys.

---

## 11. Content that does not exist yet

You will not have these files. Build around them with placeholders and list them in the README under "Content to add":

- Profile photo
- Intro video (20 seconds or less) and its poster image
- Screenshots or demo clips for each project
- Live and GitHub links, and one true result per project
- `public/resume.pdf`
- About me text (120 words at most)
- School names and years for Class XII and Class X
- Real LinkedIn, email, Twitter and GitHub URLs
- A share image at `public/images/og.png`

---

## 12. Build stages

Do these in order. Finish each stage, run its checks, and commit before starting the next.

### Stage 1: Setup, tokens, layout

- Project setup from section 1, `globals.css` tokens, Inter font, `layout.tsx` with skip link, `Nav`, `MobileMenu`, `Footer`.
- Create empty-but-valid pages for all routes so navigation works.
- **Check:** the nav works at 390, 768 and 1280 px; the mobile menu opens, closes with Escape and returns focus; keyboard focus rings are visible.

### Stage 2: Shared components and content

- `Button`, `Chip`, `Placeholder`, `icons`, `ProjectCard`, `Timeline`, `MediaCarousel`, `LinkedInCard`.
- `content/profile.ts` and `content/projects.ts` as in section 6.
- **Check:** typecheck passes; each component renders correctly with placeholder data.

### Stage 3: Home, Projects, Single project

- Build Home (7.1), Projects (7.3) and Single project (7.4) including `RoleRotator`, `generateStaticParams` and per-project metadata.
- **Check:** the three project pages exist at `/projects/ekyc`, `/projects/contextiq`, `/projects/claimlens`; unknown slugs show the 404 page; the carousel works with the keyboard.

### Stage 4: About and Contact

- Build About (7.2) with `IntroVideo` and the stacked/alternating `Timeline`, and Contact (7.5) with `ContactForm` and `/api/contact`.
- **Check:** the timeline alternates on desktop and stacks on mobile; the form validates, shows sending and success states, and works locally without email keys.

### Stage 5: Quality pass

- Accessibility pass (keyboard only, headings, labels, contrast), `prefers-reduced-motion`, metadata, sitemap, robots, JSON-LD, 404 page.
- Run a production build and Lighthouse (mobile) on every page and fix anything under 90.
- Write the README (section 14).
- **Check:** all items in the definition of done below.

---

## 13. Defaults for undecided items

Use these now and mark each with `TODO`:

| Item                   | Default                                                                       |
| ---------------------- | ----------------------------------------------------------------------------- |
| Accent color           | `#B3401F` as `--color-accent`, a single variable so it is one-line to change  |
| Circled "G" on Contact | Treat as Email (Gmail)                                                        |
| Twitter                | Show the row, link `"#"`, hide it automatically if `links.twitter` is removed |
| Rotating roles         | "Web developer", "Full-stack developer"                                       |
| "No. of pages"         | Label stays "No. of pages", value is `project.pages`                          |
| Contact form service   | Resend REST API when env vars are set, console log otherwise                  |
| Domain                 | Not needed; read the site URL from `NEXT_PUBLIC_SITE_URL`                     |
| Filters on Projects    | Not built; comment only                                                       |

---

## 14. Definition of done and final report

A page is done when:

- It matches the wireframe at 390, 768 and 1280 px.
- It can be used with the keyboard alone and passes an automated accessibility check.
- Lighthouse is 90 or higher on mobile and there are no console errors.
- No text hard-coded in components, and no unmarked placeholder text remains. Every placeholder is marked `TODO` in code and listed in the README.
- Every link that has a real target works.

Write `README.md` with: how to install and run (`npm install`, `npm run dev`, `npm run build`), the folder structure, how to add a project (add one entry to `content/projects.ts` and its images to `public/images/`), how to change the accent color, the environment variables, a "Content to add" checklist from section 11, and how to deploy to Vercel.

When everything is finished, reply with a short report that lists:

1. What was built, stage by stage.
2. The commands to run the site.
3. Lighthouse mobile scores per page.
4. Every `TODO` and placeholder, grouped as content, decisions and technical.
5. Anything in this prompt you could not do and why.
