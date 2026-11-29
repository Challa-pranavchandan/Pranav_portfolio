import type { Metadata } from "next";
import { AboutSection } from "@/components/AboutSection";
import { IntroVideo } from "@/components/IntroVideo";
import { profile } from "@/content/profile";

export const metadata: Metadata = {
  title: "About",
  description: `Learn more about ${profile.name}, education, experience, and technical skills.`,
};

export default function AboutPage() {
  return (
    <div className="bg-paper">
      <h1 className="sr-only">About</h1>

      <AboutSection profile={profile} />

      <div className="mx-auto max-w-[1200px] px-6 pb-20 lg:px-8 lg:pb-28">
        <IntroVideo video={profile.introVideo} />
      </div>
    </div>
  );
}
