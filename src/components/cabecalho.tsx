import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/marca/logo-casd.png";
import { urlDoacao } from "@/data/navegacao";
import { BotaoLink } from "./botao";
import { MenuPrincipal } from "./menu-principal";

export function Cabecalho() {
  return (
    <header className="relative z-20 bg-white">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-x-6 px-6 py-5 xl:flex-nowrap xl:gap-x-10 xl:py-8">
        <Link href="/" className="shrink-0">
          <Image src={logo} alt="CASD - página inicial" sizes="112px" loading="eager" className="h-auto w-28" />
        </Link>
        <BotaoLink
          href={urlDoacao}
          variante="amarelo"
          className="ml-auto text-lg tracking-wider uppercase xl:ml-0"
        >
          Doar
        </BotaoLink>
        <MenuPrincipal />
      </div>
      <div className="grid grid-cols-3 gap-4 px-4 md:gap-12" aria-hidden="true">
        <span className="h-2 bg-amarelo" />
        <span className="h-2 bg-azul" />
        <span className="h-2 bg-grafite" />
      </div>
    </header>
  );
}
