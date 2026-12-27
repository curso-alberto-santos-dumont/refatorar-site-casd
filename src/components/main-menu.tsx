"use client";

import { usePathname } from "next/navigation";
import { type FocusEvent, type KeyboardEvent, useState } from "react";
import { menu } from "@/data/navigation";
import { CloseIcon, MenuIcon, ChevronIcon } from "./icons";
import { SiteLink } from "./site-link";

const itemStyles = "block py-3 transition-colors hover:text-brand-yellow aria-[current=page]:text-brand-yellow";

function stripTrailingSlash(pathname: string) {
  return pathname.length > 1 && pathname.endsWith("/") ? pathname.slice(0, -1) : pathname;
}

export function MainMenu() {
  const pathname = stripTrailingSlash(usePathname());
  const [menuOpen, setMenuOpen] = useState(false);
  const [submenu, setSubmenu] = useState<string | null>(null);

  function closeAll() {
    setMenuOpen(false);
    setSubmenu(null);
  }

  function handleKeyDown(event: KeyboardEvent) {
    if (event.key === "Escape") closeAll();
  }

  function handleBlur(event: FocusEvent<HTMLElement>) {
    if (!event.currentTarget.contains(event.relatedTarget)) setSubmenu(null);
  }

  function renderLink(item: { label: string; href: string }, className: string) {
    return (
      <SiteLink
        href={item.href}
        onClick={closeAll}
        aria-current={stripTrailingSlash(item.href) === pathname ? "page" : undefined}
        className={className}
      >
        {item.label}
      </SiteLink>
    );
  }

  return (
    <nav
      aria-label="Principal"
      onKeyDown={handleKeyDown}
      onBlur={handleBlur}
      className="contents text-brand-blue xl:block xl:flex-1"
    >
      <button
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-menu"
        aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
        onClick={() => setMenuOpen((isOpen) => !isOpen)}
        className="p-2 text-3xl text-brand-blue xl:hidden"
      >
        {menuOpen ? <CloseIcon /> : <MenuIcon />}
      </button>
      <ul
        id="main-menu"
        className={`${menuOpen ? "block" : "hidden"} w-full divide-y divide-brand-blue/15 pt-4 text-base font-medium text-brand-blue xl:flex xl:items-center xl:justify-between xl:divide-y-0 xl:pt-0 xl:text-sm`}
      >
        {menu.map((item) => {
          if ("href" in item) {
            return <li key={item.label}>{renderLink(item, itemStyles)}</li>;
          }

          const isOpen = submenu === item.label;
          const id = `submenu-${item.label.toLowerCase().replaceAll(" ", "-")}`;

          return (
            <li key={item.label} className="group relative">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={id}
                onClick={() => setSubmenu((current) => (current === item.label ? null : item.label))}
                className={`${itemStyles} flex w-full items-center justify-between gap-2`}
              >
                {item.label}
                <ChevronIcon className={`text-xs transition-transform ${isOpen ? "-rotate-90" : "rotate-90"}`} />
              </button>
              <ul
                id={id}
                className={`${isOpen ? "block" : "hidden"} pb-2 pl-4 xl:absolute xl:top-full xl:left-0 xl:w-64 xl:bg-white xl:p-2 xl:shadow-lg xl:group-hover:block`}
              >
                {item.items.map((child) => (
                  <li key={child.href}>{renderLink(child, `${itemStyles} xl:px-3 xl:py-2`)}</li>
                ))}
              </ul>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
