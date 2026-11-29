export type Profile = {
  name: string;
  roles: string[]; // rotating line on Home
  intro: string; // Home hero, 2 to 3 short lines
  about: string; // About box, 120 words at most
  aboutHeadline?: string;
  aboutHeadlineEmphasis?: string;
  contactHeadline?: string;
  contactHeadlineEmphasis?: string;
  contactBlurb?: string;
  introVideo?: { src: string; poster: string };
  education: { title: string; place: string; year: string }[];
  experience: { title: string; place: string; note: string }[];
  skills: { group: string; items: string[] }[];
  featuredStack: string[];
  openFor?: { label: string; note?: string }[];
  links: { email: string; linkedin: string; twitter?: string; github?: string };
  linkedinCard: { headline: string; photo?: string };
};

export const profile: Profile = {
  name: "Pranav",
  // TODO: confirm the roles for the rotating line
  roles: ["Web developer", "Full-stack developer"],
  // TODO: write real intro
  intro:
    "Final-year B.Tech Information Technology student building full-stack web applications and AI-powered tools.",
  // TODO: write About me, 120 words at most
  about:
    "TODO: Write a short About me summary (120 words at most) covering background, what I build, and the roles I am looking for.",
  // TODO: add intro video and poster in public/videos/ and public/images/
  introVideo: undefined,
  education: [
    {
      title: "B.Tech, Information Technology",
      place: "Guru Ghasidas Central University",
      year: "Graduating 2026",
    },
    {
      title: "Class XII",
      place: "[TODO: school or college name]",
      year: "[TODO: year]",
    },
    {
      title: "Class X",
      place: "[TODO: school name]",
      year: "[TODO: year]",
    },
  ],
  experience: [
    {
      title: "Developer intern",
      place: "Microgrid Technologies Pvt Ltd, Visakhapatnam",
      note: "Built FastAPI endpoints and React features. Reduced Supabase egress costs by 90%.",
    },
  ],
  skills: [
    { group: "Frontend", items: ["React"] },
    { group: "Backend", items: ["Node.js", "Express.js", "FastAPI"] },
    { group: "Data", items: ["PostgreSQL", "MongoDB", "Supabase"] },
    { group: "Tools", items: ["Docker", "Python"] },
  ],
  featuredStack: [
    "React",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "Supabase",
  ],
  // TODO: add openFor array (each item: { label, note? }) in content/profile.ts
  openFor: undefined,
  links: {
    // TODO: real URLs and email
    email: "#",
    linkedin: "#",
    twitter: "#",
    github: "#",
  },
  linkedinCard: {
    headline: "Web developer",
    // TODO: add profile photo in public/images/
    photo: undefined,
  },
};
