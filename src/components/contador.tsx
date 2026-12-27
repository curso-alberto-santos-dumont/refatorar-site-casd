"use client";

import { useEffect, useRef } from "react";

const DURACAO_MS = 2000;

/**
 * Anima de 0 até `valor` quando entra na tela. O servidor já entrega o valor
 * final e os quadros são escritos direto no DOM, sem re-renderizar.
 */
export function Contador({ valor }: { valor: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const no = ref.current;
    if (!no || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let quadro = 0;
    const observador = new IntersectionObserver(([entrada]) => {
      if (!entrada.isIntersecting) return;
      observador.disconnect();
      const inicio = performance.now();

      const animar = (agora: number) => {
        const progresso = Math.min(Math.max((agora - inicio) / DURACAO_MS, 0), 1);
        no.textContent = String(Math.round(valor * progresso));
        if (progresso < 1) quadro = requestAnimationFrame(animar);
      };
      quadro = requestAnimationFrame(animar);
    });
    observador.observe(no);

    return () => {
      observador.disconnect();
      cancelAnimationFrame(quadro);
      no.textContent = String(valor);
    };
  }, [valor]);

  return <span ref={ref}>{valor}</span>;
}
