import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/marca/logo-casd-branco.png";
import { email, endereco, horarios, telefone } from "@/data/contato";
import { IconeEmail, IconeLocal, IconeRelogio, IconeTelefone } from "./icones";
import { RedesSociais } from "./redes-sociais";

function Coluna({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold text-amarelo">{titulo}</h2>
      {children}
    </div>
  );
}

const estiloLinha = "flex items-center gap-2";

export function Rodape() {
  return (
    <footer className="bg-azul p-2 text-white">
      <div className="grid lg:grid-cols-[1fr_36%]">
        <div className="grid gap-10 px-6 py-12 md:grid-cols-[auto_auto_auto] md:justify-between lg:py-20 xl:px-16">
          <Image src={logo} alt="CASD - Curso Alberto Santos Dumont" sizes="128px" className="h-auto w-32" />
          <Coluna titulo="Fale conosco">
            <ul className="space-y-1">
              <li>
                <a href={telefone.href} className={`${estiloLinha} hover:underline`}>
                  <IconeTelefone className="shrink-0" />
                  {telefone.texto}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className={`${estiloLinha} hover:underline`}>
                  <IconeEmail className="shrink-0" />
                  {email}
                </a>
              </li>
            </ul>
          </Coluna>
          <Coluna titulo="Horário de atendimento">
            <ul className="space-y-1">
              {horarios.map(({ dia, hora }) => (
                <li key={dia} className={estiloLinha}>
                  <IconeRelogio className="shrink-0" />
                  {dia}: {hora}
                </li>
              ))}
            </ul>
          </Coluna>
        </div>
        <div className="bg-azul-escuro px-6 py-12 lg:px-12 lg:py-20">
          <Coluna titulo="Endereço">
            <address className="flex max-w-sm items-center gap-4 not-italic">
              <IconeLocal className="shrink-0 text-4xl" />
              {endereco}
            </address>
          </Coluna>
        </div>
      </div>
      <div className="mt-4 grid items-center lg:grid-cols-[1fr_36%]">
        <p className="bg-azul-escuro px-6 py-6 text-center text-sm">
          © <strong>Curso Alberto Santos Dumont</strong>
        </p>
        <RedesSociais className="justify-center py-4 text-lg lg:justify-start lg:px-10" />
      </div>
    </footer>
  );
}
