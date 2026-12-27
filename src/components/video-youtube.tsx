"use client";

import { type ReactNode, useState } from "react";
import { IconePlay } from "./icones";

type VideoYoutubeProps = { id: string; titulo: string; capa: ReactNode };

/** Mostra só a capa; o player do YouTube é carregado apenas após o clique. */
export function VideoYoutube({ id, titulo, capa }: VideoYoutubeProps) {
  const [tocando, setTocando] = useState(false);

  return (
    <div className="relative aspect-video overflow-hidden border-2 border-ciano bg-azul-escuro">
      {tocando ? (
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
          onClick={() => setTocando(true)}
          aria-label={`Assistir: ${titulo}`}
          className="group absolute inset-0 grid size-full place-items-center"
        >
          {capa}
          <span className="relative rounded-full bg-amarelo p-5 text-3xl text-white transition-transform group-hover:scale-110">
            <IconePlay />
          </span>
        </button>
      )}
    </div>
  );
}
