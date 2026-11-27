import { profile } from "@/content/profile";

export default function HomePage() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <h1 className="text-[44px] leading-[1.1] font-bold md:text-[64px]">
        {profile.name}
      </h1>
    </div>
  );
}
