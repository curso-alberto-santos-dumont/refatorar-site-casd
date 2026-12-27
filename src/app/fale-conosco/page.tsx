import type { Metadata } from "next";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";
import topo from "@/assets/banners/topo-contato.jpg";
import iconeContatos from "@/assets/contato/contatos.png";
import iconeEndereco from "@/assets/contato/endereco.png";
import iconeHorarios from "@/assets/contato/horarios.png";
import { CabecalhoPagina } from "@/components/cabecalho-pagina";
import { FormularioContato } from "@/components/formulario-contato";
import { FaixaRedesSociais } from "@/components/redes-sociais";
import { Titulo } from "@/components/titulo";
import { email, endereco, horarios, telefone } from "@/data/contato";

export const metadata: Metadata = {
  title: "Contato",
  description: "Horários de atendimento, endereço, telefone e e-mail do Curso Alberto Santos Dumont.",
  alternates: { canonical: "/fale-conosco/" },
};

const urlMapa = `https://maps.google.com/maps?q=${encodeURIComponent(endereco)}&t=m&z=15&output=embed&iwloc=near`;

function Cartao({ titulo, icone, children }: { titulo: string; icone: StaticImageData; children: ReactNode }) {
  return (
    <div className="border border-grafite px-6 py-10 text-center text-grafite">
      <Image src={icone} alt="" className="mx-auto h-28 w-auto" />
      <h2 className="mt-4 mb-6 text-2xl font-semibold">{titulo}</h2>
      {children}
    </div>
  );
}

export default function PaginaContato() {
  return (
    <>
      <CabecalhoPagina titulo="Fale conosco" trilha="Contato" imagem={topo} />

      <div className="container-site grid gap-8 py-16 md:py-24 lg:grid-cols-3">
        <Cartao titulo="Horários" icone={iconeHorarios}>
          <ul>
            {horarios.map(({ dia, hora }) => (
              <li key={dia}>
                <strong>{dia}:</strong> {hora}
              </li>
            ))}
          </ul>
        </Cartao>
        <Cartao titulo="Endereço" icone={iconeEndereco}>
          <address className="not-italic">{endereco}</address>
        </Cartao>
        <Cartao titulo="Contatos" icone={iconeContatos}>
          <p>
            <a href={telefone.href} className="hover:text-azul">
              {telefone.texto}
            </a>
          </p>
          <p>
            <a href={`mailto:${email}`} className="break-words hover:text-azul">
              {email}
            </a>
          </p>
        </Cartao>
      </div>

      <div className="container-site">
        <iframe
          src={urlMapa}
          title={`Mapa: ${endereco}`}
          loading="lazy"
          className="h-96 w-full border-0 bg-neutral-100"
        />
      </div>

      <section className="container-site max-w-4xl py-16 md:py-24">
        <Titulo className="mb-8 text-center">Formulário de contato</Titulo>
        <FormularioContato />
      </section>

      <FaixaRedesSociais />
    </>
  );
}
