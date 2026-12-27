import type { Metadata } from "next";
import Image from "next/image";
import topo from "@/assets/banners/history-header.jpg";
import { PageHeader } from "@/components/page-header";
import { SocialLinksBanner } from "@/components/social-links";
import { Heading } from "@/components/heading";
import { type Milestone, marcos } from "@/data/history";

export const metadata: Metadata = {
  title: "Nossa história",
  description:
    "Da criação por alunos do ITA em 1970 aos prêmios de 2025: conheça a história do Curso Alberto Santos Dumont.",
  alternates: { canonical: "/nossa-historia/" },
};

/** Os marcos se alternam: fundo branco com foto à esquerda, fundo azul com foto à direita. */
function MilestoneSection({ marco, azul }: { marco: Milestone; azul: boolean }) {
  return (
    <section className={azul ? "faixa-v bg-azul py-20 text-white" : "py-10"}>
      <div className="container-site grid items-center gap-8 md:grid-cols-12 md:gap-12">
        <div className={`space-y-6 md:col-span-5 ${azul ? "md:order-last" : ""}`}>
          {marco.fotos.map((foto) => (
            <Image
              key={foto.alt}
              src={foto.src}
              alt={foto.alt}
              placeholder="blur"
              sizes="(min-width: 768px) 384px, 100vw"
              className="mx-auto h-auto max-h-96 w-auto max-w-full rounded-3xl md:max-w-sm"
            />
          ))}
        </div>
        <div className={`md:col-span-7 ${azul ? "md:text-right" : ""}`}>
          <Heading>{marco.titulo}</Heading>
          {marco.paragrafos.map((paragrafo) => (
            <p key={paragrafo} className="mt-4 text-lg leading-relaxed">
              {paragrafo}
            </p>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function HistoryPage() {
  return (
    <>
      <PageHeader titulo="Nossa história" trilha="Nossa história" imagem={topo} />
      <div className="pt-6">
        {marcos.map((marco, i) => (
          <MilestoneSection key={marco.titulo} marco={marco} azul={i % 2 === 1} />
        ))}
      </div>
      {/* Sobe para emendar com a borda em "V" do último marco. */}
      <div className="-mt-11">
        <SocialLinksBanner />
      </div>
    </>
  );
}
