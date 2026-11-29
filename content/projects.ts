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
    slug: "ekyc",
    title: "eKYC Automation System",
    summary: "Full-stack eKYC automation",
    // TODO: add 3:2 cover image in public/images/
    cover: undefined,
    // TODO: add screenshots or demo clips
    media: [],
    // TODO: set actual page count
    pages: 0,
    // TODO: add real live and GitHub URLs
    links: { live: "#", github: "#" },
    // TODO: add tech stack items
    stack: [],
    // TODO: add problem, role, and verified outcome
    problem: undefined,
    role: undefined,
    outcome: undefined,
  },
  {
    order: 2,
    slug: "contextiq",
    title: "ContextIQ",
    summary: "RAG-powered document Q&A engine",
    // TODO: add 3:2 cover image in public/images/
    cover: undefined,
    // TODO: add screenshots or demo clips
    media: [],
    // TODO: set actual page count
    pages: 0,
    // TODO: add real live and GitHub URLs
    links: { live: "#", github: "#" },
    // TODO: add tech stack items
    stack: [],
    // TODO: add problem, role, and verified outcome
    problem: undefined,
    role: undefined,
    outcome: undefined,
  },
  {
    order: 3,
    slug: "claimlens",
    title: "ClaimLens",
    summary: "Insurance claim simulation engine",
    // TODO: add 3:2 cover image in public/images/
    cover: undefined,
    // TODO: add screenshots or demo clips
    media: [],
    // TODO: set actual page count
    pages: 0,
    // TODO: add real live and GitHub URLs
    links: { live: "#", github: "#" },
    // TODO: add tech stack items
    stack: [],
    // TODO: add problem, role, and verified outcome
    problem: undefined,
    role: undefined,
    outcome: undefined,
  },
  {
    order: 4,
    slug: "project-4",
    title: "[TODO: Project name]",
    summary: "[TODO: one-line description]",
    // TODO: add 3:2 cover image in public/images/
    cover: undefined,
    // TODO: add screenshots or demo clips
    media: [],
    // TODO: set actual page count
    pages: 0,
    // TODO: add real live and GitHub URLs
    links: { live: "#", github: "#" },
    // TODO: add tech stack items
    stack: [],
    // TODO: add problem, role, and verified outcome
    problem: undefined,
    role: undefined,
    outcome: undefined,
  },
];

export const projects: Project[] = [...rawProjects].sort(
  (a, b) => a.order - b.order,
);

export function getProject(slug: string): Project | undefined {
  return projects.find((project) => project.slug === slug);
}
