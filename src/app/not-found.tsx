import type { Metadata } from "next";
import { ButtonLink } from "@/components/button";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function NotFoundPage() {
  return (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-semibold text-azul">Página não encontrada</h1>
      <p className="my-6 text-lg">O endereço não existe ou a página ainda está em construção.</p>
      <ButtonLink href="/">Voltar ao início</ButtonLink>
    </div>
  );
}
