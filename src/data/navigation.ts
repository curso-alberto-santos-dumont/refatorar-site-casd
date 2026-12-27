export type MenuItem =
  | { label: string; href: string }
  | { label: string; items: { label: string; href: string }[] };

export const donationUrl = "https://casd.colabore.org/apoieaeducacao";

export const menu: MenuItem[] = [
  { label: "Início", href: "/" },
  { label: "Nossa história", href: "/nossa-historia/" },
  {
    label: "Quem Somos",
    items: [
      { label: "Nosso time", href: "/nosso-time/" },
      { label: "Nossos parceiros", href: "/nossos-parceiros/" },
      { label: "Missão, visão e valores", href: "/mvv/" },
      { label: "Transparência", href: "/transparencia/" },
    ],
  },
  { label: "CASDvest", href: "/casdvest/" },
  { label: "CASDinho", href: "/casdinho/" },
  { label: "Seja Aluno", href: "/seja-aluno/" },
  {
    label: "Quero Ajudar",
    items: [
      { label: "Seja voluntário CASDinho", href: "/seja-voluntario/" },
      { label: "Seja voluntário CASDvest", href: "/seja-voluntario-casdvest/" },
      { label: "Jogo dos Amigos", href: "/jogodosamigos/" },
    ],
  },
  { label: "Contato", href: "/fale-conosco/" },
  { label: "Turma EPCAR", href: "/turma-epcar/" },
];

/**
 * Routes from the old site that do not exist here yet. Links already use the
 * final URL, but without prefetch. Remove the route when its page is created.
 */
export const pendingRoutes = new Set([
  "/nosso-time/",
  "/nossos-parceiros/",
  "/mvv/",
  "/transparencia/",
  "/casdvest/",
  "/casdinho/",
  "/seja-aluno/",
  "/seja-doador/",
  "/seja-parceiro/",
  "/seja-voluntario/",
  "/seja-voluntario-casdvest/",
  "/jogodosamigos/",
  "/turma-epcar/",
  "/ps-professores-2026-v1/",
  "/vestibulinho-casdinho/",
  "/vestibulinho-casdvest/",
  "/vestibulinho-epcar/",
]);
