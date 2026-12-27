import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Image from "next/image";
import capaVideo from "@/assets/historia/atual.jpg";
import fundoNumeros from "@/assets/marca/fundo-numeros.png";
import logoCasdinho from "@/assets/marca/logo-casdinho.png";
import logoCasdvest from "@/assets/marca/logo-casdvest.png";
import sede from "@/assets/marca/sede-desenho.png";
import { BotaoLink } from "@/components/botao";
import { Carrossel } from "@/components/carrossel";
import { Contador } from "@/components/contador";
import { EsteiraParceiros } from "@/components/esteira-parceiros";
import { Titulo } from "@/components/titulo";
import { VideoYoutube } from "@/components/video-youtube";
import { type Banner, banners, numeros, urlNewsletter } from "@/data/inicio";

// Usada só nos banners: declarada aqui para não ser pré-carregada nas demais páginas.
const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = { alternates: { canonical: "/" } };

function SlideBanner({ banner, primeiro }: { banner: Banner; primeiro: boolean }) {
  return (
    <div className={`${montserrat.className} relative isolate flex flex-col items-center justify-center gap-5 px-6 py-16 text-center md:px-20`}>
      <Image
        src={banner.imagem}
        alt=""
        fill
        sizes="100vw"
        preload={primeiro}
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-azul/55 to-azul-escuro/70" />
      <h2 className="text-4xl font-semibold text-amarelo [text-shadow:2px_2px_2px_rgb(0_0_0/0.75)] md:text-6xl">
        {banner.titulo}
      </h2>
      <p className="text-lg font-medium text-white [text-shadow:1px_1px_3px_rgb(0_0_0/0.6)] md:text-2xl">
        {banner.texto}
      </p>
      <ul className="flex max-w-2xl flex-wrap justify-center gap-4">
        {banner.links.map((link) => (
          <li key={link.href}>
            <BotaoLink href={link.href} variante="banner">
              {link.rotulo}
            </BotaoLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function PaginaInicio() {
  return (
    <>
      <Carrossel rotulo="Destaques">
        {banners.map((banner, i) => (
          <SlideBanner key={banner.titulo} banner={banner} primeiro={i === 0} />
        ))}
      </Carrossel>

      <h1 className="container-site max-w-3xl py-16 text-center text-3xl leading-tight font-semibold text-azul md:py-20 md:text-5xl">
        Seja bem-vindo ao maior cursinho popular do Brasil.
      </h1>

      <section className="container-site grid items-center gap-10 md:grid-cols-2">
        <div>
          <Titulo>Curso Alberto Santos Dumont</Titulo>
          <p className="my-6 text-lg leading-relaxed">
            Nossa ONG trabalha há 27 anos com o objetivo de dar oportunidades para jovens e crianças em
            situação de vulnerabilidade socioeconômica fornecendo educação de qualidade de forma gratuita.
          </p>
          <BotaoLink href="/nossa-historia/">Mais informações</BotaoLink>
        </div>
        <Image src={sede} alt="Desenho da sede do CASD" sizes="(min-width: 768px) 550px, 100vw" />
      </section>

      <section className="container-site grid items-center gap-10 py-16 md:grid-cols-2">
        <VideoYoutube
          id="TB9sWTVUqJk"
          titulo="Vídeo institucional do CASD"
          capa={
            <Image
              src={capaVideo}
              alt=""
              fill
              sizes="(min-width: 768px) 550px, 100vw"
              className="object-cover opacity-80"
            />
          }
        />
        <div className="space-y-8 text-center text-grafite">
          <div>
            <Image src={logoCasdinho} alt="CASDinho" sizes="300px" className="mx-auto mb-4 w-75" />
            <p>
              Curso preparatório de <strong>vestibulinhos</strong> que impacta <strong>300 alunos</strong>{" "}
              todos os anos.
            </p>
          </div>
          <div>
            <Image src={logoCasdvest} alt="CASDvest" sizes="300px" className="mx-auto mb-4 w-75" />
            <p>
              Curso preparatório de <strong>vestibulares</strong> que impacta <strong>650 alunos</strong>{" "}
              todos os anos.
            </p>
          </div>
        </div>
      </section>

      <section className="relative isolate mx-2 bg-azul-escuro px-6 py-16 text-center text-white">
        <Image src={fundoNumeros} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <Titulo cor="branco">Nossos números</Titulo>
        <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-y-10">
          {numeros.map(({ valor, rotulo }) => (
            <li key={rotulo} className="w-full md:w-1/2">
              <p className="text-6xl leading-tight font-semibold text-amarelo tabular-nums">
                +<Contador valor={valor} />
              </p>
              <p className="text-lg font-semibold">{rotulo}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="px-6 pt-6 text-center">
        <BotaoLink href={urlNewsletter} variante="ciano" className="uppercase">
          Inscreva-se na nossa newsletter aqui!
        </BotaoLink>
      </div>

      <section className="py-14">
        <Titulo className="mb-8 text-center">Nossos Parceiros</Titulo>
        <EsteiraParceiros />
      </section>
    </>
  );
}
