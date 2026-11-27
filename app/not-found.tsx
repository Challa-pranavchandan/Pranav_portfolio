import { Button } from "@/components/Button";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-[1100px] px-5 py-16 md:px-12">
      <h1 className="text-[34px] leading-[1.1] font-bold md:text-[48px]">
        Page not found
      </h1>
      <p className="mt-4 max-w-[65ch] text-base text-muted">
        The page you are looking for does not exist or has been moved.
      </p>
      <div className="mt-8 flex flex-wrap items-center gap-4">
        <Button href="/" variant="filled">
          Home
        </Button>
        <Button href="/projects" variant="outlined">
          Projects
        </Button>
      </div>
    </div>
  );
}
