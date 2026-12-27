export type ItemMenu =
  | { rotulo: string; href: string }
  | { rotulo: string; itens: { rotulo: string; href: string }[] };

export const urlDoacao = "https://casd.colabore.org/apoieaeducacao";

export const menu: ItemMenu[] = [
  { rotulo: "Início", href: "/" },
  { rotulo: "Nossa história", href: "/nossa-historia/" },
  {
    rotulo: "Quem Somos",
    itens: [
      { rotulo: "Nosso time", href: "/nosso-time/" },
      { rotulo: "Nossos parceiros", href: "/nossos-parceiros/" },
      { rotulo: "Missão, visão e valores", href: "/mvv/" },
      { rotulo: "Transparência", href: "/transparencia/" },
    ],
  },
  { rotulo: "CASDvest", href: "/casdvest/" },
  { rotulo: "CASDinho", href: "/casdinho/" },
  { rotulo: "Seja Aluno", href: "/seja-aluno/" },
  {
    rotulo: "Quero Ajudar",
    itens: [
      { rotulo: "Seja voluntário CASDinho", href: "/seja-voluntario/" },
      { rotulo: "Seja voluntário CASDvest", href: "/seja-voluntario-casdvest/" },
      { rotulo: "Jogo dos Amigos", href: "/jogodosamigos/" },
    ],
  },
  { rotulo: "Contato", href: "/fale-conosco/" },
  { rotulo: "Turma EPCAR", href: "/turma-epcar/" },
];

/**
 * Rotas do site antigo que ainda não existem aqui. Os links já usam o endereço
 * definitivo, mas sem prefetch. Remova a rota da lista ao criar a página.
 */
export const rotasPendentes = new Set([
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
