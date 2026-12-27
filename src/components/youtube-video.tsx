"use client";

import { type ReactNode, useState } from "react";
import { PlayIcon } from "./icons";

type YoutubeVideoProps = { id: string; title: string; cover: ReactNode };

/** Shows only the cover; the YouTube player loads after the click. */
export function YoutubeVideo({ id, title, cover }: YoutubeVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-2 border-brand-cyan bg-brand-blue-dark">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir: ${title}`}
          className="group absolute inset-0 grid size-full place-items-center"
        >
          {cover}
          <span className="relative rounded-full bg-brand-yellow p-5 text-3xl text-white transition-transform group-hover:scale-110">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}
