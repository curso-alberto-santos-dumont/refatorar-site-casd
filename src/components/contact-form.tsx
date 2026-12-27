"use client";

import type { FormEvent } from "react";
import { email } from "@/data/contact";
import { Button } from "./button";

const fieldStyles =
  "mt-1 block w-full rounded-sm border border-brand-gray/40 px-4 py-3 text-brand-gray focus:border-brand-blue";

/**
 * By project decision this does not submit through the site: it opens the
 * visitor's email client with the message ready to send.
 */
export function ContactForm() {
  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = `Contato pelo site - ${data.get("name")}`;
    const body = `${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`;
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 text-brand-gray md:grid-cols-2">
      <label>
        Nome
        <input name="name" required maxLength={100} autoComplete="name" className={fieldStyles} />
      </label>
      <label>
        E-mail
        <input name="email" type="email" required maxLength={150} autoComplete="email" className={fieldStyles} />
      </label>
      <label className="md:col-span-2">
        Mensagem
        <textarea name="message" required rows={6} maxLength={1500} className={fieldStyles} />
      </label>
      <div className="md:col-span-2">
        <Button type="submit">Escrever e-mail</Button>
        <p className="mt-3 text-sm">
          Seu programa de e-mail será aberto com a mensagem pronta para enviar a {email}.
        </p>
      </div>
    </form>
  );
}
