import Image, { type StaticImageData } from "next/image";
import Link from "next/link";

type CabecalhoPaginaProps = {
  titulo: string;
  /** Rótulo da página na trilha de navegação. */
  trilha: string;
  imagem: StaticImageData;
};

/** Faixa com foto, filtro azul e título das páginas internas. */
export function CabecalhoPagina({ titulo, trilha, imagem }: CabecalhoPaginaProps) {
  return (
    <div className="relative isolate flex min-h-64 flex-col items-center justify-center gap-2 px-6 py-12 text-center text-white">
      <Image src={imagem} alt="" fill preload sizes="100vw" className="-z-20 object-cover" />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-azul/60 to-azul-escuro/85" />
      <nav aria-label="Trilha de navegação">
        <ol className="flex gap-3">
          <li>
            <Link href="/" className="hover:underline">
              Início
            </Link>
          </li>
          <li aria-hidden="true">·</li>
          <li aria-current="page">{trilha}</li>
        </ol>
      </nav>
      <h1 className="text-5xl leading-tight font-semibold md:text-6xl">{titulo}</h1>
    </div>
  );
}
