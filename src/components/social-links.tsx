import { FacebookIcon, InstagramIcon, LinkedinIcon, YoutubeIcon } from "./icons";

const networks = [
  { name: "Facebook", href: "https://www.facebook.com/casdvest", Icon: FacebookIcon },
  { name: "Instagram", href: "https://www.instagram.com/casdsjc/", Icon: InstagramIcon },
  { name: "YouTube", href: "https://www.youtube.com/@casd1997", Icon: YoutubeIcon },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/casd-vestibulares", Icon: LinkedinIcon },
];

export function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <ul className={`flex gap-4 text-white ${className}`}>
      {networks.map(({ name, href, Icon }) => (
        <li key={name}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={name}
            className="block p-2 transition-colors hover:text-brand-yellow"
          >
            <Icon />
          </a>
        </li>
      ))}
    </ul>
  );
}

/** Blue band shown above the footer on inner pages. */
export function SocialLinksBanner() {
  return (
    <section className="flex flex-col items-center gap-3 bg-brand-blue px-6 pt-12 pb-6 text-white">
      <h2 className="font-medium">Acesse nossas Redes Sociais:</h2>
      <SocialLinks className="text-2xl" />
    </section>
  );
}
