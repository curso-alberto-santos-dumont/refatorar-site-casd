"use client";

import { Children, type ReactNode, useEffect, useState } from "react";
import { IconePausa, IconePlay, IconeSeta } from "./icones";

const INTERVALO_MS = 7000;

const estiloSeta = "absolute top-1/2 z-10 hidden -translate-y-1/2 p-3 text-3xl text-amarelo md:block";

/** Recebe os slides já renderizados no servidor; aqui fica só a interação. */
export function Carrossel({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const [emFoco, setEmFoco] = useState(false);
  const parado = pausado || emFoco;

  // Depender de `atual` reinicia a contagem também após a navegação manual.
  useEffect(() => {
    if (parado || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setAtual((i) => (i + 1) % total), INTERVALO_MS);
    return () => clearTimeout(id);
  }, [atual, parado, total]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label={rotulo}
      onMouseEnter={() => setEmFoco(true)}
      onMouseLeave={() => setEmFoco(false)}
      onFocus={() => setEmFoco(true)}
      onBlur={() => setEmFoco(false)}
      className="relative grid min-h-[600px] overflow-hidden bg-azul"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} de ${total}`}
          inert={i !== atual}
          className={`col-start-1 row-start-1 grid transition-opacity duration-700 motion-reduce:transition-none ${i === atual ? "opacity-100" : "opacity-0"}`}
        >
          {slide}
        </div>
      ))}

      <button
        type="button"
        aria-label="Slide anterior"
        onClick={() => setAtual((i) => (i - 1 + total) % total)}
        className={`${estiloSeta} left-3`}
      >
        <IconeSeta className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Próximo slide"
        onClick={() => setAtual((i) => (i + 1) % total)}
        className={`${estiloSeta} right-3`}
      >
        <IconeSeta />
      </button>

      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center text-amarelo">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === atual ? "true" : undefined}
            onClick={() => setAtual(i)}
            className="p-1.5 opacity-60 aria-[current=true]:opacity-100"
          >
            <span className="block size-3 rounded-full bg-amarelo" />
          </button>
        ))}
        <button
          type="button"
          aria-label={pausado ? "Retomar carrossel" : "Pausar carrossel"}
          onClick={() => setPausado((p) => !p)}
          className="ml-1 p-1.5"
        >
          {pausado ? <IconePlay /> : <IconePausa />}
        </button>
      </div>
    </section>
  );
}
