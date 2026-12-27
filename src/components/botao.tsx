import type { ComponentProps } from "react";
import { LinkSite } from "./link-site";

const base =
  "inline-flex items-center justify-center rounded-sm px-6 py-3 text-center font-medium text-white transition-colors";

const variantes = {
  azul: "bg-azul hover:bg-azul-escuro",
  ciano: "bg-ciano hover:bg-azul",
  amarelo: "bg-amarelo hover:bg-amarelo/85",
  banner: "border-2 border-white bg-amarelo hover:bg-azul",
};

type Variante = { variante?: keyof typeof variantes };

function classes(variante: keyof typeof variantes, className = "") {
  return `${base} ${variantes[variante]} ${className}`;
}

export function BotaoLink({
  variante = "azul",
  className,
  ...props
}: ComponentProps<typeof LinkSite> & Variante) {
  return <LinkSite className={classes(variante, className)} {...props} />;
}

export function Botao({ variante = "azul", className, ...props }: ComponentProps<"button"> & Variante) {
  return <button className={classes(variante, className)} {...props} />;
}
