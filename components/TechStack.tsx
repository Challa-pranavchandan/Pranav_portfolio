import { TechStackFilter } from "@/components/TechStackFilter";
import { getSkillAbbr } from "@/lib/skillAbbr";

type SkillEntry = string | { name: string; abbr?: string };

type SkillGroup = {
  group: string;
  items: SkillEntry[];
};

type TechStackProps = {
  skills?: SkillGroup[];
  featuredStack?: string[];
};

const FALLBACK_GROUPS: { group: string; match: string[] }[] = [
  { group: "Frontend", match: ["React", "Next.js"] },
  { group: "Backend", match: ["Node.js", "FastAPI", "Express", "Express.js"] },
  { group: "Databases", match: ["PostgreSQL", "MongoDB", "Supabase"] },
  { group: "DevOps", match: ["Docker"] },
  { group: "Languages", match: ["Python"] },
];

export function TechStack({ skills, featuredStack = [] }: TechStackProps) {
  let resolvedGroups: SkillGroup[] = [];

  if (skills && skills.length > 0) {
    resolvedGroups = skills.filter((group) => group.items.length > 0);
  } else if (featuredStack.length > 0) {
    // TODO: populate grouped `skills` in content/profile.ts
    resolvedGroups = FALLBACK_GROUPS.map((rule) => ({
      group: rule.group,
      items: featuredStack.filter((item) => rule.match.includes(item)),
    })).filter((group) => group.items.length > 0);
  }

  const flattened = resolvedGroups.flatMap((group) =>
    group.items.map((item) => {
      const name = typeof item === "string" ? item : item.name;
      const override = typeof item === "string" ? undefined : item.abbr;
      return {
        group: group.group,
        name,
        abbr: getSkillAbbr(name, override),
      };
    }),
  );

  if (flattened.length === 0) {
    return null;
  }

  const categories = resolvedGroups.map((group) => group.group);
  const categoryCounts: Record<string, number> = {};
  for (const group of resolvedGroups) {
    categoryCounts[group.group] = group.items.length;
  }

  return (
    <section
      id="stack"
      aria-labelledby="tech-stack-heading"
      className="scroll-mt-[calc(var(--header-h)+16px)] bg-paper py-20 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="section-reveal">
          <div className="flex items-center gap-3">
            <span className="inline-flex h-6 w-6 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-medium text-paper">
              03
            </span>
            <span className="font-[family-name:var(--font-hero)] text-[13px] font-medium tracking-[0.2em] text-label-muted uppercase">
              TECH STACK
            </span>
          </div>

          <h2
            id="tech-stack-heading"
            className="mt-3 font-[family-name:var(--font-hero)] text-[clamp(2rem,4vw,3rem)] leading-[1.1] font-light text-hero-ink"
          >
            Tools I <em className="italic text-emphasis">work with.</em>
          </h2>
        </div>

        <TechStackFilter
          categories={categories}
          categoryCounts={categoryCounts}
          totalCount={flattened.length}
        >
          <ul role="list" className="mt-8 flex flex-wrap gap-3">
            {flattened.map((skill) => (
              <li
                key={`${skill.group}-${skill.name}`}
                data-category={skill.group}
                className="tech-chip tech-chip-hover inline-flex items-center gap-3 rounded-xl border border-card-line bg-paper px-3 py-2 font-[family-name:var(--font-hero)] text-[14px] font-normal text-hero-ink shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:text-[15px]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-hero-ink font-mono text-[11px] font-semibold text-paper sm:h-7 sm:w-7 sm:text-[12px]"
                >
                  {skill.abbr}
                </span>
                <span>{skill.name}</span>
              </li>
            ))}
          </ul>
        </TechStackFilter>
      </div>
    </section>
  );
}
