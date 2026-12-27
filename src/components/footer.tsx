import Image from "next/image";
import type { ReactNode } from "react";
import logo from "@/assets/brand/logo-casd-white.png";
import { email, endereco, horarios, telefone } from "@/data/contact";
import { EmailIcon, LocationIcon, ClockIcon, PhoneIcon } from "./icons";
import { SocialLinks } from "./social-links";

function Column({ titulo, children }: { titulo: string; children: ReactNode }) {
  return (
    <div>
      <h2 className="mb-6 text-xl font-semibold text-amarelo">{titulo}</h2>
      {children}
    </div>
  );
}

const estiloLinha = "flex items-center gap-2";

export function Footer() {
  return (
    <footer className="bg-azul p-2 text-white">
      <div className="grid lg:grid-cols-[1fr_36%]">
        <div className="grid gap-10 px-6 py-12 md:grid-cols-[auto_auto_auto] md:justify-between lg:py-20 xl:px-16">
          <Image src={logo} alt="CASD - Curso Alberto Santos Dumont" sizes="128px" className="h-auto w-32" />
          <Column titulo="Fale conosco">
            <ul className="space-y-1">
              <li>
                <a href={telefone.href} className={`${estiloLinha} hover:underline`}>
                  <PhoneIcon className="shrink-0" />
                  {telefone.texto}
                </a>
              </li>
              <li>
                <a href={`mailto:${email}`} className={`${estiloLinha} hover:underline`}>
                  <EmailIcon className="shrink-0" />
                  {email}
                </a>
              </li>
            </ul>
          </Column>
          <Column titulo="Horário de atendimento">
            <ul className="space-y-1">
              {horarios.map(({ dia, hora }) => (
                <li key={dia} className={estiloLinha}>
                  <ClockIcon className="shrink-0" />
                  {dia}: {hora}
                </li>
              ))}
            </ul>
          </Column>
        </div>
        <div className="bg-azul-escuro px-6 py-12 lg:px-12 lg:py-20">
          <Column titulo="Endereço">
            <address className="flex max-w-sm items-center gap-4 not-italic">
              <LocationIcon className="shrink-0 text-4xl" />
              {endereco}
            </address>
          </Column>
        </div>
      </div>
      <div className="mt-4 grid items-center lg:grid-cols-[1fr_36%]">
        <p className="bg-azul-escuro px-6 py-6 text-center text-sm">
          © <strong>Curso Alberto Santos Dumont</strong>
        </p>
        <SocialLinks className="justify-center py-4 text-lg lg:justify-start lg:px-10" />
      </div>
    </footer>
  );
}
