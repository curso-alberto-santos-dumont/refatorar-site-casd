"use client";

import type { FormEvent } from "react";
import { email } from "@/data/contato";
import { Botao } from "./botao";

const estiloCampo =
  "mt-1 block w-full rounded-sm border border-grafite/40 px-4 py-3 text-grafite focus:border-azul";

/**
 * Ainda não há serviço de envio: o formulário abre o programa de e-mail da
 * pessoa com a mensagem pronta. Para enviar pelo site, troque `aoEnviar` por
 * uma Server Action.
 */
export function FormularioContato() {
  function aoEnviar(evento: FormEvent<HTMLFormElement>) {
    evento.preventDefault();
    const dados = new FormData(evento.currentTarget);
    const assunto = `Contato pelo site - ${dados.get("nome")}`;
    const corpo = `${dados.get("mensagem")}\n\n${dados.get("nome")}\n${dados.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(assunto)}&body=${encodeURIComponent(corpo)}`;
  }

  return (
    <form onSubmit={aoEnviar} className="grid gap-6 text-grafite md:grid-cols-2">
      <label>
        Nome
        <input name="nome" required maxLength={100} autoComplete="name" className={estiloCampo} />
      </label>
      <label>
        E-mail
        <input name="email" type="email" required maxLength={150} autoComplete="email" className={estiloCampo} />
      </label>
      <label className="md:col-span-2">
        Mensagem
        <textarea name="mensagem" required rows={6} maxLength={1500} className={estiloCampo} />
      </label>
      <div className="md:col-span-2">
        <Botao type="submit">Escrever e-mail</Botao>
        <p className="mt-3 text-sm">
          Seu programa de e-mail será aberto com a mensagem pronta para enviar a {email}.
        </p>
      </div>
    </form>
  );
}
