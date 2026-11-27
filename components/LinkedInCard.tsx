import Image from "next/image";

type LinkedInCardProps = {
  name: string;
  headline: string;
  photo?: string;
  href: string;
};

export function LinkedInCard({
  name,
  headline,
  photo,
  href,
}: LinkedInCardProps) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="flex h-[200px] w-full flex-col justify-between rounded-[16px] border-2 border-ink bg-surface p-6 text-ink transition-colors hover:border-accent md:h-[340px]"
    >
      <div className="flex items-center gap-4 md:flex-col md:items-start">
        {photo ? (
          <Image
            src={photo}
            alt={name}
            width={72}
            height={72}
            priority
            className="h-[72px] w-[72px] shrink-0 rounded-full border-2 border-ink object-cover"
          />
        ) : (
          <div
            aria-hidden="true"
            className="flex h-[72px] w-[72px] shrink-0 items-center justify-center rounded-full border-2 border-ink bg-paper text-xl font-bold text-ink"
          >
            {name.charAt(0)}
          </div>
        )}

        <div>
          <p className="text-[20px] leading-[1.2] font-semibold md:text-[22px]">
            {name}
          </p>
          <p className="mt-1 text-base text-muted">{headline}</p>
        </div>
      </div>

      <span className="text-sm font-semibold text-ink">LinkedIn ↗</span>
    </a>
  );
}

