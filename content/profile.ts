export type Profile = {
  name: string;
  roles: string[]; // rotating line on Home
  intro: string; // Home hero, 2 to 3 short lines
  about: string; // About box, 120 words at most
  aboutHeadline?: string;
  aboutHeadlineEmphasis?: string;
  backgroundHeadline?: string;
  backgroundHeadlineEmphasis?: string;
  backgroundSummary?: string;
  contactHeadline?: string;
  contactHeadlineEmphasis?: string;
  contactBlurb?: string;
  introVideo?: { src: string; poster: string };
  education: EducationEntry[];
  experience: ExperienceEntry[];
  skills: { group: string; items: string[] }[];
  featuredStack: string[];
  openForHeadline?: string;
  openForIntro?: string;
  openFor?: OpenForService[];
  location?: string;
  availability?: string;
  availableForWork?: boolean;
  links: {
    email: string;
    linkedin: string;
    github?: string;
    whatsapp?: string;
    leetcode?: string | { url: string; handle?: string };
  };
  linkedinCard: { headline: string; photo?: string };
};

export type EducationEntry = {
  level?: string;
  title: string;
  institution?: string;
  place: string;
  year: string;
  location?: string;
  start?: string;
  end?: string;
  score?: number;
  scoreMax?: number;
  scoreUnit?: string;
  icon?: string;
};

export type ExperienceEntry = {
  title: string;
  place: string;
  note: string;
  role?: string;
  company?: string;
  start?: string;
  end?: string;
  current?: boolean;
  location?: string;
  logo?: string;
  icon?: string;
  bullets?: string[];
  aboutHeadline?: string;
  aboutHeadlineEmphasis?: string;
  aboutSummary?: string;
  hideInAbout?: boolean;
};

export type OpenForService = {
  title: string;
  description: string;
  tags: string[];
  icon?: string;
  image?: string;
};

export const profile: Profile = {
  name: "Pranav",
  availability: "Open to technical and business roles",
  // TODO: confirm the roles for the rotating line
  roles: ["Web developer", "Full-stack developer"],
  // TODO: write real intro
  intro:
    "Final-year B.Tech Information Technology student building full-stack web applications and AI-powered tools.",
  about:
    "Full-stack developer who builds products end to end, from schema and APIs to UI and deployment. IT Graduate, open to SDE-1 and full-stack roles.",
  aboutHeadline: "Building products that work, and get used",
  aboutHeadlineEmphasis: "get used",
  backgroundHeadline: "Full-stack, AI and data",
  backgroundHeadlineEmphasis: "AI and data",
  backgroundSummary:
    "My work spans backend engineering (Node.js, Express, FastAPI), frontend (React), databases (PostgreSQL, MongoDB, Supabase), AI integration (RAG-based document Q&A), and containerized deployments with Docker. I like owning a product end to end, from schema design to deployment.",
  // TODO: add intro video and poster in public/videos/ and public/images/
  introVideo: undefined,
  education: [
    {
      level: "School",
      title: "Schooling",
      institution: "Ravindra Bharati School, KTV",
      place: "Ravindra Bharati School, KTV",
      year: "2018 – 2019",
      start: "2018",
      end: "2019",
      score: 9.5,
      scoreMax: 10,
      scoreUnit: "GPA",
      icon: "school",
    },
    {
      level: "Pre-University",
      title: "Pre-University",
      institution: "Ushodaya Junior College",
      place: "Ushodaya Junior College",
      year: "2019 – 2021",
      start: "2019",
      end: "2021",
      score: 971,
      scoreMax: 1000,
      scoreUnit: "",
      icon: "book",
    },
    {
      level: "Undergraduate",
      title: "B.Tech, Information Technology (IT)",
      institution:
        "Guru Ghasidas Vishwavidyalaya (A Central University), Bilaspur, Chhattisgarh",
      place:
        "Guru Ghasidas Vishwavidyalaya (A Central University), Bilaspur, Chhattisgarh",
      year: "2022 – 2026",
      start: "2022",
      end: "2026",
      score: 7.2,
      scoreMax: 10,
      scoreUnit: "CGPA",
      icon: "graduation-cap",
    },
  ],
  experience: [
    {
      title: "Developer Intern",
      place: "Microgrid Technologies Pvt Ltd, Visakhapatnam",
      note: "Built FastAPI endpoints and React features. Reduced Supabase egress costs by 90%.",
      role: "Developer Intern",
      company: "Microgrid Technologies Pvt Ltd",
      location: "Visakhapatnam",
      icon: "code",
      logo: "/images/logos/microgrid.png",
      start: "Jan 2026",
      end: "Apr 2026",
      aboutHeadline: "Treating cost as an engineering problem",
      aboutHeadlineEmphasis: "engineering problem",
      aboutSummary:
        "At Microgrid Technologies, I worked as a developer intern building across the stack. I built FastAPI endpoints and React features for the product, and I cut Supabase cached egress by 90%, treating cost as an engineering problem and not only a feature problem.",
      bullets: [
        "Engineered end-to-end user authentication using Supabase, implementing secure session management and role-based access control for the platform.",
        "Developed 13+ REST API endpoints using FastAPI (Python) for FlexPrice functionality, enabling dynamic pricing logic consumed by the React frontend.",
        "Shipped 3 key frontend features in ReactJS, collaborating closely with the product team to deliver responsive, production-ready UI components.",
        "Optimized Supabase egress by implementing cache strategies, reducing egress costs and data transfer overhead by 90%.",
      ],
    },
    {
      title: "Subject Matter Expert",
      place: "Chegg",
      note: "Solved computer science and programming problems across 1000+ solutions.",
      role: "Subject Matter Expert",
      company: "Chegg",
      icon: "book",
      logo: "/images/logos/chegg.png",
      start: "2023",
      end: "2024",
      hideInAbout: true,
      bullets: [
        "I solved computer science and programming problems for students worldwide, with step-by-step technical explanations.",
        "I kept high accuracy and quality ratings across 1000+ solutions.",
      ],
    },
  ],
  skills: [
    {
      group: "Frontend",
      items: [
        "React",
        "Next.js",
        "TypeScript",
        "JavaScript",
        "Tailwind CSS",
        "Vite",
        "HTML",
        "CSS",
      ],
    },
    {
      group: "Backend",
      items: ["Node.js", "Express.js", "FastAPI", "Python", "Medusa v2", "JWT"],
    },
    {
      group: "Database",
      items: ["PostgreSQL", "MongoDB", "Supabase", "Redis"],
    },
    {
      group: "Deployment",
      items: [
        "Docker",
        "Vercel",
        "GitHub Actions",
        "Turborepo",
        "Cloudflare R2",
      ],
    },
    {
      group: "AI",
      items: ["RAG", "Tesseract.js", "LLM Integrations"],
    },
  ],
  featuredStack: [
    "React",
    "Node.js",
    "FastAPI",
    "PostgreSQL",
    "Docker",
    "Supabase",
  ],
  openFor: [
    {
      title: "Custom Software Tools",
      description:
        "Internal tools, admin dashboards, and business utilities built around your workflows.",
      tags: ["Internal tools", "Admin dashboards", "Business utilities"],
      icon: "wrench",
      image:
        "https://i.pinimg.com/1200x/90/29/ae/9029aef7b95283f6a12ca55528ef8dea.jpg",
    },
    {
      title: "Employee Management Systems (EMS)",
      description:
        "HR, attendance, payroll-ready, and workforce management platforms with role-based access.",
      tags: ["HR", "Attendance", "Payroll-ready", "Role-based access"],
      icon: "users",
      image:
        "https://i.pinimg.com/736x/35/47/48/354748471cbad482eccf036d1db1a86c.jpg",
    },
    {
      title: "Backend Systems & APIs",
      description:
        "Secure, scalable REST APIs with Django, FastAPI, or Flask, including auth, database design, and deployment.",
      tags: ["Django", "FastAPI", "Flask", "Auth", "Deployment"],
      icon: "server",
      image:
        "https://i.pinimg.com/736x/8c/03/b3/8c03b367c138f5e504198fdf464671ba.jpg",
    },
    {
      title: "Automation",
      description:
        "Workflow automation, operations automation, data pipelines, scheduled jobs, and AI-powered automation.",
      tags: [
        "Workflows",
        "Operations",
        "Data pipelines",
        "Scheduled jobs",
        "AI automation",
      ],
      icon: "workflow",
      image:
        "https://i.pinimg.com/1200x/73/07/9c/73079cb83aedc740eb8daffe2665abcc.jpg",
    },
    {
      title: "Websites & Web Apps",
      description:
        "Fast, SEO-optimized websites and full-stack apps, built to rank and convert.",
      tags: ["SEO-optimized", "Full-stack", "Built to convert"],
      icon: "globe",
      image:
        "https://i.pinimg.com/1200x/7f/fa/70/7ffa706f44b09ba67a96c63cc2c2ad4b.jpg",
    },
    {
      title: "AI/LLM Integrations",
      description:
        "RAG pipelines, chatbots, and LLM-powered features on top of your own data.",
      tags: ["RAG", "Chatbots", "LLM features"],
      icon: "bot",
      image:
        "https://i.pinimg.com/736x/1f/05/58/1f0558b5e9044faef7c4d5de63621c00.jpg",
    },
  ],
  links: {
    email: "challapranavchandan@gmail.com",
    linkedin: "https://www.linkedin.com/in/challa007",
    github: "https://github.com/Challa-pranavchandan",
    whatsapp: "https://wa.me/919346261687",
    leetcode: { url: "https://leetcode.com/u/drqv0yN12z/", handle: "" },
  },
  linkedinCard: {
    headline: "Web developer",
    photo: "/images/profile-badge.jpg",
  },
};
