import Image from "next/image";
import { partners } from "@/data/home";

function Logos({ duplicate = false }: { duplicate?: boolean }) {
  return (
    <ul
      aria-hidden={duplicate || undefined}
      className={`flex shrink-0 items-center ${duplicate ? "motion-reduce:hidden" : "motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center"}`}
    >
      {partners.map(({ name, logo }) => (
        <li key={name} className="flex h-32 w-60 items-center justify-center px-8">
          <Image src={logo} alt={duplicate ? "" : name} sizes="180px" className="max-h-28 w-auto object-contain" />
        </li>
      ))}
    </ul>
  );
}

/** CSS-only continuous scroll: the second list is a copy that makes the loop seamless. */
export function PartnersMarquee() {
  return (
    <div className="overflow-hidden">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        <Logos />
        <Logos duplicate />
      </div>
    </div>
  );
}
