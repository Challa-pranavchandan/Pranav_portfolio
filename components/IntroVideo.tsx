"use client";

import { useEffect, useRef, useState } from "react";
import { PlayIcon, ReplayIcon } from "@/components/icons";
import { Placeholder } from "@/components/Placeholder";

type IntroVideoProps = {
  video?: {
    src: string;
    poster: string;
  };
};

export function IntroVideo({ video }: IntroVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasEnded, setHasEnded] = useState(false);

  useEffect(() => {
    if (!video || !videoRef.current) {
      return;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) {
      return;
    }

    const el = videoRef.current;
    el.muted = true;
    el.play()
      .then(() => {
        setIsPlaying(true);
        setHasEnded(false);
      })
      .catch(() => {
        // Autoplay may be blocked by browser policy; user can press Play.
      });
  }, [video]);

  if (!video) {
    return (
      <Placeholder
        label="Intro video"
        className="h-[220px] w-full border-x-0 border-t-0 md:h-[380px]"
      />
    );
  }

  const handleTogglePlay = () => {
    const el = videoRef.current;
    if (!el) return;

    if (el.paused || el.ended) {
      if (el.ended) {
        el.currentTime = 0;
      }
      el.play()
        .then(() => {
          setIsPlaying(true);
          setHasEnded(false);
        })
        .catch(() => {});
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <div className="relative h-[220px] w-full border-b-2 border-ink bg-surface md:h-[380px]">
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        muted
        playsInline
        preload="none"
        onPlay={() => {
          setIsPlaying(true);
          setHasEnded(false);
        }}
        onPause={() => setIsPlaying(false)}
        onEnded={() => {
          setIsPlaying(false);
          setHasEnded(true);
        }}
        className="h-full w-full object-cover"
      />

      <button
        type="button"
        onClick={handleTogglePlay}
        aria-label={
          hasEnded
            ? "Replay intro video"
            : isPlaying
              ? "Pause intro video"
              : "Play intro video"
        }
        className="absolute right-4 bottom-4 inline-flex h-11 items-center gap-2 rounded-[var(--radius-button)] border-2 border-ink bg-paper px-4 text-sm font-semibold text-ink hover:border-accent hover:text-accent"
      >
        {hasEnded ? <ReplayIcon /> : <PlayIcon />}
        <span>{hasEnded ? "Replay" : isPlaying ? "Pause" : "Play"}</span>
      </button>
    </div>
  );
}
