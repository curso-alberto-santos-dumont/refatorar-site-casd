"use client";

import { type ReactNode, useState } from "react";
import { PlayIcon } from "./icons";

type YoutubeVideoProps = { id: string; titulo: string; capa: ReactNode };

/** Mostra só a capa; o player do YouTube é carregado apenas após o clique. */
export function YoutubeVideo({ id, titulo, capa }: YoutubeVideoProps) {
  const [playing, setPlaying] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-2 border-ciano bg-azul-escuro">
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&rel=0`}
          title={titulo}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          aria-label={`Assistir: ${titulo}`}
          className="group absolute inset-0 grid size-full place-items-center"
        >
          {capa}
          <span className="relative rounded-full bg-amarelo p-5 text-3xl text-white transition-transform group-hover:scale-110">
            <PlayIcon />
          </span>
        </button>
      )}
    </div>
  );
}
