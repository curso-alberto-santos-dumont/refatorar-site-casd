import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import Image from "next/image";
import videoCover from "@/assets/history/today.jpg";
import numbersBackground from "@/assets/brand/numbers-background.png";
import logoCasdinho from "@/assets/brand/logo-casdinho.png";
import logoCasdvest from "@/assets/brand/logo-casdvest.png";
import headquarters from "@/assets/brand/headquarters-drawing.png";
import { ButtonLink } from "@/components/button";
import { Carousel } from "@/components/carousel";
import { Counter } from "@/components/counter";
import { PartnersMarquee } from "@/components/partners-marquee";
import { Heading } from "@/components/heading";
import { YoutubeVideo } from "@/components/youtube-video";
import { type Banner, banners, numbers, newsletterUrl } from "@/data/home";

// Only used in the banners: declared here so other pages do not preload it.
const montserrat = Montserrat({ subsets: ["latin"] });

export const metadata: Metadata = { alternates: { canonical: "/" } };

function BannerSlide({ banner, isFirst }: { banner: Banner; isFirst: boolean }) {
  return (
    <div className={`${montserrat.className} relative isolate flex flex-col items-center justify-center gap-5 px-6 py-16 text-center md:px-20`}>
      <Image
        src={banner.image}
        alt=""
        fill
        sizes="100vw"
        preload={isFirst}
        className="-z-20 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-brand-blue/55 to-brand-blue-dark/70" />
      <h2 className="text-4xl font-semibold text-brand-yellow [text-shadow:2px_2px_2px_rgb(0_0_0/0.75)] md:text-6xl">
        {banner.title}
      </h2>
      <p className="text-lg font-medium text-white [text-shadow:1px_1px_3px_rgb(0_0_0/0.6)] md:text-2xl">
        {banner.text}
      </p>
      <ul className="flex max-w-2xl flex-wrap justify-center gap-4">
        {banner.links.map((link) => (
          <li key={link.href}>
            <ButtonLink href={link.href} variant="banner">
              {link.label}
            </ButtonLink>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function HomePage() {
  return (
    <>
      <Carousel label="Destaques">
        {banners.map((banner, i) => (
          <BannerSlide key={banner.title} banner={banner} isFirst={i === 0} />
        ))}
      </Carousel>

      <h1 className="site-container max-w-3xl py-16 text-center text-3xl leading-tight font-semibold text-brand-blue md:py-20 md:text-5xl">
        Seja bem-vindo ao maior cursinho popular do Brasil.
      </h1>

      <section className="site-container grid items-center gap-10 md:grid-cols-2">
        <div>
          <Heading>Curso Alberto Santos Dumont</Heading>
          <p className="my-6 text-lg leading-relaxed">
            Nossa ONG trabalha há 27 anos com o objetivo de dar oportunidades para jovens e crianças em
            situação de vulnerabilidade socioeconômica fornecendo educação de qualidade de forma gratuita.
          </p>
          <ButtonLink href="/nossa-historia/">Mais informações</ButtonLink>
        </div>
        <Image src={headquarters} alt="Desenho da sede do CASD" sizes="(min-width: 768px) 550px, 100vw" />
      </section>

      <section className="site-container grid items-center gap-10 py-16 md:grid-cols-2">
        <YoutubeVideo
          id="TB9sWTVUqJk"
          title="Vídeo institucional do CASD"
          cover={
            <Image
              src={videoCover}
              alt=""
              fill
              sizes="(min-width: 768px) 550px, 100vw"
              className="object-cover opacity-80"
            />
          }
        />
        <div className="space-y-8 text-center text-brand-gray">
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

      <section className="relative isolate mx-2 bg-brand-blue-dark px-6 py-16 text-center text-white">
        <Image src={numbersBackground} alt="" fill sizes="100vw" className="-z-10 object-cover" />
        <Heading color="white">Nossos números</Heading>
        <ul className="mx-auto mt-8 flex max-w-5xl flex-wrap justify-center gap-y-10">
          {numbers.map(({ value, label }) => (
            <li key={label} className="w-full md:w-1/2">
              <p className="text-6xl leading-tight font-semibold text-brand-yellow tabular-nums">
                +<Counter value={value} />
              </p>
              <p className="text-lg font-semibold">{label}</p>
            </li>
          ))}
        </ul>
      </section>

      <div className="px-6 pt-6 text-center">
        <ButtonLink href={newsletterUrl} variant="cyan" className="uppercase">
          Inscreva-se na nossa newsletter aqui!
        </ButtonLink>
      </div>

      <section className="py-14">
        <Heading className="mb-8 text-center">Nossos Parceiros</Heading>
        <PartnersMarquee />
      </section>
    </>
  );
}
