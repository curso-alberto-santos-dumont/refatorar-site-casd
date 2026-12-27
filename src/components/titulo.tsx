import type { ReactNode } from "react";

const cores = { amarelo: "text-amarelo", azul: "text-azul", branco: "text-white" };

type TituloProps = {
  children: ReactNode;
  cor?: keyof typeof cores;
  className?: string;
};

/** Título de seção (h2) padrão do site. */
export function Titulo({ children, cor = "amarelo", className = "" }: TituloProps) {
  return (
    <h2 className={`text-3xl leading-tight font-semibold md:text-4xl ${cores[cor]} ${className}`}>
      {children}
    </h2>
  );
}
