"use client";

import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, useState } from "react";
import { menu } from "@/data/navigation";
import { CloseIcon, MenuIcon, ChevronIcon } from "./icons";
import { SiteLink } from "./site-link";

const estiloItem = "block py-3 transition-colors hover:text-amarelo aria-[current=page]:text-amarelo";

function stripTrailingSlash(caminho: string) {
  return caminho.length > 1 && caminho.endsWith("/") ? caminho.slice(0, -1) : caminho;
}

export function MainMenu() {
  const caminho = stripTrailingSlash(usePathname());
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);

  function closeAll() {
    setMenuOpen(false);
    setSubmenu(null);
  }

  function handleKeyDown(evento: KeyboardEvent) {
    if (evento.key === "Escape") closeAll();
  }

  function handleBlur(evento: FocusEvent<HTMLElement>) {
    if (!evento.currentTarget.contains(evento.relatedTarget)) setSubmenu(null);
  }

  function renderLink(item: { rotulo: string; href: string }, className: string) {
    return (
      <SiteLink
        href={item.href}
        onClick={closeAll}
        aria-current={stripTrailingSlash(item.href) === caminho ? "page" : undefined}
        className={className}
      >
        {item.rotulo}
      </SiteLink>
    );
  }

  return (
    <nav
      aria-label="Principal"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="contents text-azul xl:block xl:flex-1"
    >
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="menu-principal"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuOpen((aberto) => !aberto)}
        className="p-2 text-3xl text-azul xl:hidden"
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      <ul
        id="menu-principal"
        className={`${menuOpen ? "block" : "hidden"} w-full divide-y divide-azul/15 pt-4 text-base font-medium text-azul xl:flex xl:items-center xl:justify-between xl:divide-y-0 xl:pt-0 xl:text-sm`}
      >
        {menu.map((item) => {
          if ("href" in item) {
            return <li key={item.rotulo}>{renderLink(item, estiloItem)}</li>;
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
                <ChevronIcon className={`text-xs transition-transform ${aberto ? "-rotate-90" : "rotate-90"}`} />
              </button>
              <ul
                id={id}
                className={`${aberto ? "block" : "hidden"} pb-2 pl-4 xl:absolute xl:top-full xl:left-0 xl:w-64 xl:bg-white xl:p-2 xl:shadow-lg xl:group-hover:block`}
              >
                {item.itens.map((filho) => (
                  <li key={filho.href}>{renderLink(filho, `${estiloItem} xl:px-3 xl:py-2`)}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
