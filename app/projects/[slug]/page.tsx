import { Suspense } from "react";

async function ProjectSlugContent({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return (
    <h1 className="text-[32px] leading-[1.1] font-bold md:text-[40px]">
      {slug}
    </h1>
  );
}

export default function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-12 md:px-12 md:py-16">
      <Suspense fallback={<div className="h-10" />}>
        <ProjectSlugContent params={params} />
      </Suspense>
    </div>
  );
}
