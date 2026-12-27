"use client";

import { Children, type ReactNode, useEffect, useState } from "react";
import { PauseIcon, PlayIcon, ChevronIcon } from "./icons";

const INTERVALO_MS = 7000;

const estiloSeta = "absolute top-1/2 z-10 hidden -translate-y-1/2 p-3 text-3xl text-amarelo md:block";

/** Recebe os slides já renderizados no servidor; aqui fica só a interação. */
export function Carousel({ rotulo, children }: { rotulo: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const parado = paused || held;

  // Depender de `current` reinicia a contagem também após a navegação manual.
  useEffect(() => {
    if (parado || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setCurrent((i) => (i + 1) % total), INTERVALO_MS);
    return () => clearTimeout(id);
  }, [current, parado, total]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label={rotulo}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="relative grid min-h-[600px] overflow-hidden bg-azul"
    >
      {slides.map((slide, i) => (
        <div
          key={i}
          role="group"
          aria-roledescription="slide"
          aria-label={`${i + 1} de ${total}`}
          inert={i !== current}
          className={`col-start-1 row-start-1 grid transition-opacity duration-700 motion-reduce:transition-none ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          {slide}
        </div>
      ))}

      <button
        type="button"
        aria-label="Slide anterior"
        onClick={() => setCurrent((i) => (i - 1 + total) % total)}
        className={`${estiloSeta} left-3`}
      >
        <ChevronIcon className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Próximo slide"
        onClick={() => setCurrent((i) => (i + 1) % total)}
        className={`${estiloSeta} right-3`}
      >
        <ChevronIcon />
      </button>

      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center text-amarelo">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            onClick={() => setCurrent(i)}
            className="p-1.5 opacity-60 aria-[current=true]:opacity-100"
          >
            <span className="block size-3 rounded-full bg-amarelo" />
          </button>
        ))}
        <button
          type="button"
          aria-label={paused ? "Retomar carrossel" : "Pausar carrossel"}
          onClick={() => setPaused((p) => !p)}
          className="ml-1 p-1.5"
        >
          {paused ? <PlayIcon /> : <PauseIcon />}
        </button>
      </div>
    </section>
  );
}
