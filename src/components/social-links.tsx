import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";

const redes = [
  { nome: "Facebook", href: "https://www.facebook.com/casdvest", Icon: FacebookIcon },
  { nome: "Instagram", href: "https://www.instagram.com/casdsjc/", Icon: InstagramIcon },
  { nome: "YouTube", href: "https://www.youtube.com/@casd1997", Icon: YoutubeIcon },
  { nome: "LinkedIn", href: "https://www.linkedin.com/company/casd-vestibulares", Icon: LinkedinIcon },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-4 text-white ${className}`}>
      {redes.map(({ nome, href, Icon }) => (
        <li key={nome}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={nome}
            className="block p-2 transition-colors hover:text-amarelo"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Faixa azul exibida acima do rodapé nas páginas internas. */
export function SocialLinksBanner() {
  return (
    <section className="flex flex-col items-center gap-3 bg-azul px-6 pt-12 pb-6 text-white">
      <h2 className="font-medium">Acesse nossas Redes Sociais:</h2>
      <SocialLinks className="text-2xl" />
    </section>
  );
}
