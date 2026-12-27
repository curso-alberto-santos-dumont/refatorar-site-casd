import type { Metadata } from "next";
import { BotaoLink } from "@/components/botao";

export const metadata: Metadata = { title: "Página não encontrada" };

export default function PaginaNaoEncontrada() {
  return (
    <div className="container-site py-24 text-center">
      <h1 className="text-4xl font-semibold text-azul">Página não encontrada</h1>
      <p className="my-6 text-lg">O endereço não existe ou a página ainda está em construção.</p>
      <BotaoLink href="/">Voltar ao início</BotaoLink>
    </div>
  );
}
