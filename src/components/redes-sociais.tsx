import { IconeFacebook, IconeInstagram, IconeLinkedin, IconeYoutube } from "./icones";

const redes = [
  { nome: "Facebook", href: "https://www.facebook.com/casdvest", Icone: IconeFacebook },
  { nome: "Instagram", href: "https://www.instagram.com/casdsjc/", Icone: IconeInstagram },
  { nome: "YouTube", href: "https://www.youtube.com/@casd1997", Icone: IconeYoutube },
  { nome: "LinkedIn", href: "https://www.linkedin.com/company/casd-vestibulares", Icone: IconeLinkedin },
];

export function RedesSociais({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-4 text-white ${className}`}>
      {redes.map(({ nome, href, Icone }) => (
        <li key={nome}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={nome}
            className="block p-2 transition-colors hover:text-amarelo"
          >
            <Icone />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Faixa azul exibida acima do rodapé nas páginas internas. */
export function FaixaRedesSociais() {
  return (
    <section className="flex flex-col items-center gap-3 bg-azul px-6 pt-12 pb-6 text-white">
      <h2 className="font-medium">Acesse nossas Redes Sociais:</h2>
      <RedesSociais className="text-2xl" />
    </section>
  );
}
