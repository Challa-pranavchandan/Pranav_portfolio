import type { Metadata } from "next";
import { Chip } from "@/components/Chip";
import { IntroVideo } from "@/components/IntroVideo";
import { Timeline } from "@/components/Timeline";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name}, education, experience, and technical skills.`,
};

export default function AboutPage() {
  return (
    <div>
      <IntroVideo video={profile.introVideo} />

      <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
        <section aria-labelledby="about-me-heading">
          <h1
            id="about-me-heading"
            className="text-[34px] leading-[1.1] font-bold md:text-[48px]"
          >
            About me
          </h1>

          <div className="mt-6 rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6 md:p-8">
            <p className="max-w-[65ch] text-base text-ink">{profile.about}</p>
          </div>
        </section>

        <section aria-labelledby="education-heading" className="mt-16">
          <h2
            id="education-heading"
            className="text-[28px] leading-[1.1] font-bold md:text-[32px]"
          >
            Education
          </h2>

          <div className="mt-8">
            <Timeline entries={profile.education} />
          </div>
        </section>

        <section
          aria-label="Experience and skills"
          className="mt-16 grid grid-cols-1 gap-6 md:grid-cols-2"
        >
          <div className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6">
            <h2 className="text-[20px] leading-[1.2] font-semibold md:text-[22px]">
              Experience
            </h2>
            <ul className="mt-4 flex flex-col gap-4">
              {profile.experience.map((item) => (
                <li key={`${item.title}-${item.place}`}>
                  <h3 className="text-base font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-sm text-muted">{item.place}</p>
                  <p className="mt-2 max-w-[65ch] text-base text-ink">
                    {item.note}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-[var(--radius-card)] border-2 border-ink bg-paper p-6">
            <h2 className="text-[20px] leading-[1.2] font-semibold md:text-[22px]">
              Skills
            </h2>
            <dl className="mt-4 flex flex-col gap-4">
              {profile.skills.map((group) => (
                <div key={group.group}>
                  <dt className="text-base font-semibold text-ink">
                    {group.group}
                  </dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <Chip key={skill}>{skill}</Chip>
                    ))}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
