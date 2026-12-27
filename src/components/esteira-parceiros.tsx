import Image from "next/image";
import { parceiros } from "@/data/inicio";

function Logos({ copia = false }: { copia?: boolean }) {
  return (
    <ul
      aria-hidden={copia || undefined}
      className={`flex shrink-0 items-center ${copia ? "motion-reduce:hidden" : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"}`}
    >
      {parceiros.map(({ nome, logo }) => (
        <li key={nome} className="flex h-32 w-60 items-center justify-center px-8">
          <Image src={logo} alt={copia ? "" : nome} sizes="180px" className="max-h-28 w-auto object-contain" />
        </li>
      ))}
    </ul>
  );
}

/** Rolagem contínua só com CSS: a segunda lista é uma cópia para emendar o laço. */
export function EsteiraParceiros() {
  return (
    <div className="overflow-hidden">
      <div className="flex w-max animate-esteira hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        <Logos />
        <Logos copia />
      </div>
    </div>
  );
}
