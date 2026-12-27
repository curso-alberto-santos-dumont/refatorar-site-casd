"use client";

import { Children, type ReactNode, useEffect, useState } from "react";
import { PauseIcon, PlayIcon, ChevronIcon } from "./icons";

const INTERVAL_MS = 7000;

const arrowStyles = "absolute top-1/2 z-10 hidden -translate-y-1/2 p-3 text-3xl text-brand-yellow md:block";

/** Receives slides already rendered on the server; only the interaction lives here. */
export function Carousel({ label, children }: { label: string; children: ReactNode }) {
  const slides = Children.toArray(children);
  const total = slides.length;
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const [held, setHeld] = useState(false);
  const stopped = paused || held;

  // Depending on `current` also restarts the timer after manual navigation.
  useEffect(() => {
    if (stopped || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setCurrent((i) => (i + 1) % total), INTERVAL_MS);
    return () => clearTimeout(id);
  }, [current, stopped, total]);

  return (
    <section
      aria-roledescription="carrossel"
      aria-label={label}
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
      className="relative grid min-h-[600px] overflow-hidden bg-brand-blue"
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
        className={`${arrowStyles} left-3`}
      >
        <ChevronIcon className="rotate-180" />
      </button>
      <button
        type="button"
        aria-label="Próximo slide"
        onClick={() => setCurrent((i) => (i + 1) % total)}
        className={`${arrowStyles} right-3`}
      >
        <ChevronIcon />
      </button>

      <div className="absolute inset-x-0 bottom-3 z-10 flex items-center justify-center text-brand-yellow">
        {slides.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Ir para o slide ${i + 1}`}
            aria-current={i === current ? "true" : undefined}
            onClick={() => setCurrent(i)}
            className="p-1.5 opacity-60 aria-[current=true]:opacity-100"
          >
            <span className="block size-3 rounded-full bg-brand-yellow" />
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
