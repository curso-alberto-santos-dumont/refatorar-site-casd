"use client";

import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, useState } from "react";
import { menu } from "@/data/navegacao";
import { IconeFechar, IconeMenu, IconeSeta } from "./icones";
import { LinkSite } from "./link-site";

const estiloItem = "block py-3 transition-colors hover:text-amarelo aria-[current=page]:text-amarelo";

function semBarraFinal(caminho: string) {
  return caminho.length > 1 && caminho.endsWith("/") ? caminho.slice(0, -1) : caminho;
}

export function MenuPrincipal() {
  const caminho = semBarraFinal(usePathname());
  const [menuAberto, setMenuAberto] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);

  function fecharTudo() {
    setMenuAberto(false);
    setSubmenu(null);
  }

  function aoTeclar(evento: KeyboardEvent) {
    if (evento.key === "Escape") fecharTudo();
  }

  function aoSairDoFoco(evento: FocusEvent<HTMLElement>) {
    if (!evento.currentTarget.contains(evento.relatedTarget)) setSubmenu(null);
  }

  function link(item: { rotulo: string; href: string }, className: string) {
    return (
      <LinkSite
        href={item.href}
        onClick={fecharTudo}
        aria-current={semBarraFinal(item.href) === caminho ? "page" : undefined}
        className={className}
      >
        {item.rotulo}
      </LinkSite>
    );
  }

  return (
    <nav
      aria-label="Principal"
      onKeyDown={aoTeclar}
      onBlur={aoSairDoFoco}
      className="contents text-azul xl:block xl:flex-1"
    >
      <button
        type="button"
        aria-expanded={menuAberto}
        aria-controls="menu-principal"
        aria-label={menuAberto ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuAberto((aberto) => !aberto)}
        className="p-2 text-3xl text-azul xl:hidden"
      >
        {menuAberto ? <IconeFechar /> : <IconeMenu />}
      </button>
      <ul
        id="menu-principal"
        className={`${menuAberto ? "block" : "hidden"} w-full divide-y divide-azul/15 pt-4 text-base font-medium text-azul xl:flex xl:items-center xl:justify-between xl:divide-y-0 xl:pt-0 xl:text-sm`}
      >
        {menu.map((item) => {
          if ("href" in item) {
            return <li key={item.rotulo}>{link(item, estiloItem)}</li>;
          }

          const aberto = submenu === item.rotulo;
          const id = `submenu-${item.rotulo.toLowerCase().replaceAll(" ", "-")}`;

          return (
            <li key={item.rotulo} className="group relative">
              <button
                type="button"
                aria-expanded={aberto}
                aria-controls={id}
                onClick={() => setSubmenu((atual) => (atual === item.rotulo ? null : item.rotulo))}
                className={`${estiloItem} flex w-full items-center justify-between gap-2`}
              >
                {item.rotulo}
                <IconeSeta className={`text-xs transition-transform ${aberto ? "-rotate-90" : "rotate-90"}`} />
              </button>
              <ul
                id={id}
                className={`${aberto ? "block" : "hidden"} pb-2 pl-4 xl:absolute xl:top-full xl:left-0 xl:w-64 xl:bg-white xl:p-2 xl:shadow-lg xl:group-hover:block`}
              >
                {item.itens.map((filho) => (
                  <li key={filho.href}>{link(filho, `${estiloItem} xl:px-3 xl:py-2`)}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
