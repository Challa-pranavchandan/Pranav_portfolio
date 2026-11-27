# Portfolio Website: Design Document and Rules

Nov 27, 2026 · @Pranav

## Overview and goals

This site exists to get Pranav interviews for SDE-1 and frontend or full-stack roles by showing real projects within the first minute of a visit.

**Audience**

- Primary: recruiters and hiring engineers, often on a phone, giving the site one to two minutes.
- Secondary: freelance clients who want to see finished work and reach him quickly.

**Success criteria**

- A visitor reaches the resume, the projects and the contact details within two clicks from any page.
- Every project shows what it does, what Pranav built and one concrete result.
- Mobile Lighthouse scores of 90 or higher for performance, accessibility, best practices and SEO.
- Every live and GitHub link works on launch day.

**Out of scope at launch**

- Blog, CMS, user accounts and an art shop. The shop is a separate project.
- Analytics beyond a basic page-view counter.

## Sitemap and routes

The site has five pages, and every project gets its own shareable address.

| Route              | Page           | Purpose                                     | Reached from                       |
| ------------------ | -------------- | ------------------------------------------- | ---------------------------------- |
| /                  | Home           | Introduce Pranav, point to Works and Resume | Logo, any page                     |
| /about             | About          | Intro video, About me, Education timeline   | Nav, "Wanna know me?" link on Home |
| /projects          | Projects       | Card grid of all projects                   | Nav, Works button on Home          |
| /projects/\[slug\] | Single project | Media, details and links for one project    | About button on a project card     |
| /contact           | Contact        | Email, LinkedIn, Twitter and a message form | Nav                                |
| /resume.pdf        | Resume         | Static PDF, opens in a new tab              | Resume button on every page        |

**Navigation rules**

- The nav order is About, Projects, Contact, then a Resume button. The logo always links to /.
- The current page is marked with an underline and `aria-current="page"`.
- On screens under 768 px the nav collapses into a menu button that opens a full-screen list.
- A project slug is lowercase with hyphens, for example `ekyc`, and never changes once shared.
- Unknown addresses show a simple 404 page with links back to Home and Projects.

## Tech stack and project structure

The proposed stack is Next.js with TypeScript and Tailwind CSS on Vercel, because Pranav already works in React and almost every page can be built ahead of time.

| Layer        | Choice                                       | Why                                                           |
| ------------ | -------------------------------------------- | ------------------------------------------------------------- |
| Framework    | Next.js App Router, TypeScript               | Static pages and one route per project from a single template |
| Styling      | Tailwind CSS, tokens set in the config       | Colors, spacing and type are defined once                     |
| Content      | Typed files in /content                      | No CMS needed for five pages and a handful of projects        |
| Contact form | Formspree or Resend                          | Open decision, see the last section                           |
| Media        | next/image, MP4 and WebM video with a poster | Fast loads and a still image before the video plays           |
| Hosting      | Vercel with a custom domain                  | Free tier, deploys on every push                              |

**Folder structure**

```text
app/
  layout.tsx            shared nav, footer, fonts
  page.tsx              Home
  about/page.tsx
  projects/page.tsx
  projects/[slug]/page.tsx
  contact/page.tsx
  not-found.tsx
components/
  Nav.tsx  MobileMenu.tsx  Button.tsx  Chip.tsx
  ProjectCard.tsx  MediaCarousel.tsx  Timeline.tsx
  IntroVideo.tsx  RoleRotator.tsx  ContactForm.tsx
content/
  profile.ts            name, roles, links, education
  projects.ts           one typed entry per project
public/
  resume.pdf
  images/  videos/
```

## Design principles and tokens

The look is flat, bordered and high-contrast, exactly as in the wireframes, with one accent color still to be chosen.

**Principles**

1. Show work first: projects and the resume are never more than one click away.
2. One job per section: each block on a page answers a single question.
3. Plain and sturdy: borders and spacing do the work, not shadows or gradients.
4. Same thing, same look: every button, chip and card follows its component rule.

**Tokens**

| Token   | Value                                          | Use                                                 |
| ------- | ---------------------------------------------- | --------------------------------------------------- |
| ink     | #1A1A1A                                        | Text, borders, filled buttons                       |
| paper   | #FFFFFF                                        | Page background                                     |
| muted   | #4A4A4A                                        | Secondary text, captions                            |
| surface | #E4E4E4                                        | Image and video placeholders, badge background      |
| divider | #D4D4D4                                        | Menu dividers, quiet rules                          |
| accent  | To be chosen                                   | Link hover, active nav mark, one highlight per page |
| border  | 2px solid ink                                  | Cards, buttons, inputs, timeline boxes              |
| radius  | 8px cards and inputs, 22px buttons, 20px chips | Corners                                             |
| spacing | 4, 8, 12, 16, 24, 32, 48, 64 px                | Gaps and padding, no other values                   |

**Rules**

- No shadows, gradients or emoji. Icons are inline SVG or a single icon set.
- One accent only, and it must reach 4.5:1 contrast against paper. Pick it from one of Pranav's own artworks so the site feels like his.
- Never rely on color alone to show state: add an underline, a mark or a label.

## Typography and layout

The site uses Inter in four weights, a single content width of 1100 px, and two layouts: desktop and mobile.

**Type scale**

| Role               | Desktop     | Mobile      | Weight |
| ------------------ | ----------- | ----------- | ------ |
| Home title         | 64 px       | 44 px       | 700    |
| Page title         | 48 px       | 34 px       | 700    |
| Section heading    | 32 px       | 28 px       | 700    |
| Card title         | 22 px       | 20 px       | 600    |
| Body               | 16 px       | 16 px       | 400    |
| Small and captions | 13 to 14 px | 13 to 14 px | 400    |
| Buttons and nav    | 16 px       | 16 px       | 600    |

- Inter is loaded with `next/font`, so it is self-hosted and causes no layout shift.
- Body line height is 1.6, headings 1.1. Paragraphs stay under 65 characters wide.
- Never go below 13 px for text a visitor has to read.

**Layout**

| Rule            | Value                                                                 |
| --------------- | --------------------------------------------------------------------- |
| Content width   | Max 1100 px, centered                                                 |
| Side padding    | 48 px desktop, 20 px mobile                                           |
| Breakpoint      | 768 px. Below it: menu button, one column, stacked timeline           |
| Section spacing | 56 to 64 px desktop, 40 px mobile                                     |
| Card grid       | Two columns when each card can be at least 440 px wide, otherwise one |
| Touch targets   | At least 44 px tall and wide, with 8 px between neighbors             |

Desktop wireframes are drawn at 1280 px and mobile at 390 px. Check the build at 390, 768 and 1280 px before calling a page done.

## Component rules

Every repeated element is one component, built once and reused on every page.

| Component      | Rules                                                                                                                                                                                                                       |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nav            | Logo circle on the left, About, Projects, Contact and a Resume button on the right. Sticky is optional. Under 768 px it becomes a menu button that opens a full-screen list with Home, About, Projects, Contact and Resume. |
| Button         | Two kinds: filled (ink background, paper text) for the main action, outlined (2 px ink border) for the rest. 44 px tall, 22 px radius, 600 weight. One filled button per section at most.                                   |
| Chip           | 2 px ink border, 20 px radius, 14 px text. Used for tech stack, skills and filters. Chips are labels unless they sit in a filter row, where they are buttons.                                                               |
| Project card   | Image or video still on top, title, one-line description, then an About button (opens the project page) and a Links button. The whole card is not a link, so the two buttons stay clear targets.                            |
| Media carousel | One image or video at a time with previous and next buttons. Buttons have labels, work with the keyboard and loop. Swipe works on touch screens.                                                                            |
| Timeline       | Vertical line with a round node per entry. Desktop alternates boxes left and right, mobile stacks every box on the right. Each box holds title, place and year.                                                             |
| Form           | Name, email and message, each with a visible label. Inline error text under the field, never a popup. A Send button that shows a sending state, then a success or failure message.                                          |
| LinkedIn card  | A custom card with photo, name and headline that links to the profile. The official badge script is not used.                                                                                                               |
| Footer         | Links to LinkedIn, GitHub, email and the resume, plus the year. Same on every page.                                                                                                                                         |

**Component rules that apply to all**

- Each component accepts its content as props and holds no hard-coded text.
- Each has a visible keyboard focus ring: 3 px ink outline with a 2 px offset.
- Each is checked in default, hover, focus, active and disabled states where those apply.

## Page specs

Each page below lists its sections in order. Items marked recommended are additions beyond the original sketch.

### Home

1. Nav.
2. Hero: "Hey, I'm Pranav", a rotating role line starting with web developer, two to three lines of intro, a filled Works button and an outlined Resume button.
3. LinkedIn card beside the hero on desktop and below it on mobile, then a "Wanna know me?" link to About.
4. Recommended: three featured projects and a tech stack row.
5. Footer.

### About

1. Nav.
2. Intro video, full width, 380 px tall on desktop and 220 px on mobile. It shows a poster first, plays once, muted, then stops.
3. About me: one bordered box, at most 120 words.
4. Education timeline: B.Tech in Information Technology at Guru Ghasidas Central University (graduating 2026), then Class XII and Class X.
5. Recommended: Experience (developer intern at Microgrid Technologies Pvt Ltd, Visakhapatnam) and Skills grouped as Frontend, Backend, Data and Tools.
6. Footer.

### Projects

1. Nav and page title.
2. Recommended: filter chips such as All, Full-stack and AI, added once there are more than six projects.
3. Card grid, strongest project first. Launch set: eKYC Automation System, ContextIQ and ClaimLens, plus a fourth slot for the next project.
4. Footer.

### Single project

1. Nav, a back link to All projects, the project title.
2. Media carousel with previous and next buttons.
3. Details: number of pages (confirm the meaning, see the last section) and Live and GitHub link buttons.
4. Recommended: overview covering the problem, Pranav's role and one measurable outcome, then a tech stack row.
5. Footer.

### Contact

1. Nav and the line "You can contact me on".
2. Link rows for Email, LinkedIn and Twitter. Recommended: GitHub and a Download resume button.
3. Message form with name, email and message.
4. Footer.

## Content model

All text and links live in two typed files, so a new project is one new entry and no page code changes.

```ts
type Project = {
  slug: string; // "ekyc": lowercase, hyphens, never changes
  title: string;
  summary: string; // one line, shown on the card
  cover: string; // 3:2 image path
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
  outcome?: string; // one sentence, with a number if it is true
  order: number; // lower shows first
};

type Profile = {
  name: string;
  roles: string[]; // rotating line on Home
  intro: string; // Home hero, 2 to 3 lines
  about: string; // About box, 120 words at most
  education: { title: string; place: string; year: string }[];
  links: { email: string; linkedin: string; twitter?: string; github?: string };
};
```

**Content rules**

- Every image and video needs alt text or a text description.
- Images are WebP, 1200 px wide at most, under 200 KB. Videos are MP4 plus WebM, under 5 MB.
- The intro video is 20 seconds or less and has a poster image.
- File names are lowercase with hyphens, for example `ekyc-dashboard.webp`.
- An outcome or number appears only if it is true and Pranav can explain it in an interview.

## Behavior rules

Motion and interaction are limited to five features, and each one has a fallback for visitors who cannot or do not want to use it.

**Intro video (About)**

- Shows the poster image first, then autoplays muted and inline, plays once and stops on the last frame.
- A visible play or replay button is always present. The video never plays sound on its own.
- With reduced-motion turned on, it does not autoplay: the poster stays with a play button.
- It loads lazily, after the page content.

**Rotating role line (Home)**

- Cycles through `profile.roles` every 3 seconds with a 200 ms fade, and pauses on hover and focus.
- Screen readers get the first role as static text, not a live-updating region.
- With reduced-motion turned on, it shows the first role and never changes.

**Media carousel (Single project)**

- Previous and next buttons, left and right arrow keys, and swipe on touch screens.
- It loops, shows the position as "2 of 5" to screen readers and loads the next image ahead of time.

**Mobile menu**

- Opens full screen, moves focus inside, closes on Escape, on a link tap and on the close button, and stops the page behind it from scrolling.

**Contact form**

- Name is required, email must be valid and message needs at least 10 characters. Errors appear under each field.
- A hidden spam field is included. The Send button is disabled while sending.
- On success the form is replaced by a confirmation message. On failure the visitor sees the error and a mailto link as a fallback.

**Links**

- External links and the resume open in a new tab with `rel="noopener noreferrer"`. Internal links never open a new tab.

## Accessibility, performance and SEO rules

The build must meet WCAG 2.2 AA, pass the Core Web Vitals thresholds on a mid-range phone, and be easy for search engines to read.

**Accessibility**

- Text contrast is at least 4.5:1, and 3:1 for text of 24 px and above.
- Everything works with the keyboard alone, in a logical order, with a visible focus ring.
- Each page has one `h1`, headings in order, and the landmarks `header`, `nav`, `main` and `footer`.
- A "Skip to content" link is the first focusable element.
- Buttons are `button` and links are `a`. Icon-only controls have an `aria-label`.
- Every form field has a visible `label`.
- Motion respects `prefers-reduced-motion`.

**Performance targets (mobile, 4G)**

| Metric                           | Target                  |
| -------------------------------- | ----------------------- |
| Largest Contentful Paint         | Under 2.5 s             |
| Cumulative Layout Shift          | Under 0.1               |
| Interaction to Next Paint        | Under 200 ms            |
| First-load JavaScript            | Under 150 KB compressed |
| Lighthouse (all four categories) | 90 or higher            |

- Use `next/image` with set width and height for every image, and mark only the first visible image as priority.
- Load video and below-the-fold images lazily. Load no third-party scripts at launch.

**SEO and sharing**

- Each page has its own title and description. The title format is "Page | Pranav, Web Developer".
- Add a 1200 by 630 px share image, `sitemap.xml`, `robots.txt` and canonical URLs.
- Add `Person` structured data on Home.
- Project pages use their slug and project title in the title and description.

**Privacy and security**

- No tracking cookies. Form keys live in environment variables, never in the code or the repository.

## Code and workflow rules

The code follows a small set of naming and quality rules, and the pages are built in a fixed order so something usable exists early.

**Code rules**

- TypeScript strict mode is on, and `any` is not used.
- Components are `PascalCase.tsx`. Content and image files are lowercase with hyphens. Route folders are lowercase.
- Styling uses Tailwind classes and the tokens from the config. No hard-coded colors or pixel values outside the token scale.
- Page files only arrange components. Text and links come from `/content`.
- ESLint and Prettier run before every commit. The build must pass with no warnings.
- `.env.local` is git-ignored, and no key or password is ever committed.

**Git rules**

- `main` always deploys, so it always works.
- Each piece of work gets a short branch such as `feat/home-hero` or `fix/menu-focus`.
- Commit messages are short and in the imperative, starting with `feat:`, `fix:`, `docs:` or `chore:`.

**Build order**

1. Project setup, tokens, fonts, layout, nav, mobile menu and footer.
2. Shared components: button, chip, card, timeline, carousel, form.
3. Home, then Projects and Single project, then About, then Contact.
4. Real content, images and video, then the quality pass.
5. Domain, deploy and the launch checklist.

**Definition of done for a page**

- It matches the wireframe at 390, 768 and 1280 px.
- It can be used with the keyboard alone and passes an automated accessibility check.
- Lighthouse is 90 or higher on mobile, with no console errors.
- No placeholder text in square brackets remains, and every link has been clicked.

## Launch checklist and open decisions

Eight decisions are still open, and the site is ready to launch once the checklist below is ticked.

**Open decisions**

| Decision             | Options                                       | Needed before       |
| -------------------- | --------------------------------------------- | ------------------- |
| Framework            | Next.js with Tailwind as proposed, or another | Project setup       |
| Accent color         | One color taken from an artwork               | Tokens              |
| Circled G on Contact | Gmail or GitHub                               | Contact page        |
| Twitter link         | Keep if active, drop if not                   | Contact page        |
| Role line            | Which roles the Home text cycles through      | Home page           |
| "No. of pages"       | Pages of the app, or something else           | Single project page |
| Contact form service | Formspree, Resend, or a plain mailto link     | Contact page        |
| Domain name          | For example yourname.dev                      | Deploy              |

**Content to collect**

- [ ] Profile photo
- [ ] Intro video under 20 seconds, plus a poster image
- [ ] Screenshots or a demo clip for each project
- [ ] Live and GitHub links for each project, and one true result per project
- [ ] Resume as a PDF
- [ ] About me text, 120 words at most
- [ ] School names and years for Class XII and Class X
- [ ] LinkedIn, email and Twitter links

**Launch checklist**

- [ ] Every page meets the definition of done
- [ ] All links, the resume download and the contact form tested on a real phone
- [ ] Lighthouse 90 or higher on every page
- [ ] Titles, descriptions, share image, sitemap and robots file in place
- [ ] Custom domain connected, HTTPS on
- [ ] 404 page works
- [ ] Link added to the resume, LinkedIn and GitHub profile
