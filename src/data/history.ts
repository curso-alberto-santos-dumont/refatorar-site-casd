import type { StaticImageData } from "next/image";
import photo1970 from "@/assets/history/1970.jpg";
import photo1993 from "@/assets/history/1993.jpg";
import photo1997 from "@/assets/history/1997.jpg";
import photo2006 from "@/assets/history/2006.jpg";
import photo2010 from "@/assets/history/2010.jpg";
import photo2017 from "@/assets/history/2017.jpg";
import photo2025Ongs from "@/assets/history/2025-ongs.jpg";
import photo2025Vanguarda from "@/assets/history/2025-vanguarda.jpg";
import photoToday from "@/assets/history/today.jpg";

export type Milestone = {
  title: string;
  paragraphs: string[];
  photos: { src: StaticImageData; alt: string }[];
};

export const milestones: Milestone[] = [
  {
    title: "1970 - Criação do curso",
    paragraphs: [
      "O curso foi criado por alunos do ITA em 1970 com o nome “curso CASD” e o objetivo de aprovar alunos no vestibular do instituto, logrando êxito com a aprovação de personagens como Emanuel Fernandes, ex-prefeito de São José dos Campos. Devido a problemas internos o curso foi fechado na própria década de 70.",
    ],
    photos: [{ src: photo1970, alt: "Alunos diante de um mural com o logo do CASD" }],
  },
  {
    title: "1993 - Reabertura do CASD Vestibulares",
    paragraphs: [
      "Décadas depois, em 1993, ressurgiu, com o nome CASD Vestibulares. Nesse novo período, o foco do cursinho já se aproximou mais do que temos hoje, ao contemplar outros vestibulares além do ITA para um público em vulnerabilidade socioeconômica.",
      "Já nos primeiros anos, o CASD Vestibulares obteve uma expressiva taxa de aprovação, transformando vidas. Por ocasiões externas, as atividades foram cessadas novamente, mas esse legado continua.",
    ],
    photos: [{ src: photo1993, alt: "Panfletos de divulgação do CASD Vestibulares da época" }],
  },
  {
    title: "1997 - Oficialização e Regulamentação",
    paragraphs: [
      "A reabertura foi oficializada e regulamentada em 1997 já com o formato atual no qual trabalhamos. No ano seguinte o CASD teve o CNPJ registrado.",
    ],
    photos: [{ src: photo1997, alt: "Arte vencedora do CASDvest: pessoa de chapéu lendo um livro" }],
  },
  {
    title: "2006 - Inauguração da nossa sede educacional",
    paragraphs: [
      "Em 2006 conseguimos adquirir uma sede própria o que possibilitou aumentar o alcance do nosso impacto sobre a realidade da educação brasileira.",
    ],
    photos: [{ src: photo2006, alt: "Fachada da sede do CASD na inauguração" }],
  },
  {
    title: "2010 - Fundação do CASDinho",
    paragraphs: [
      "Em 2010 abrimos o CASDinho, que é um curso voltado para jovens do ensino fundamental que pretendem entrar em grandes cursos pré-vestibulares através das provas de bolsa.",
    ],
    photos: [{ src: photo2010, alt: "Arte vencedora do CASDinho: desenho colorido com o planeta Terra" }],
  },
  {
    title: "2017 - Reforma da sede educacional",
    paragraphs: [
      "Em 2017 conseguimos fazer uma grande reforma na nossa sede, quando, numa ação na qual os membros pediam doações nos semáforos, um membro da Tarkett, ao se interessar pelo nosso propósito, nos entregou um cartão para contato. Esse contato se tornou uma grande parceria que auxiliou a expansão do nosso curso através da reforma da sede.",
    ],
    photos: [{ src: photo2017, alt: "Voluntário com carrinho de mão e betoneira durante a reforma" }],
  },
  {
    title: "2025 - Reconhecimento",
    paragraphs: [
      "Em 2025 o Curso Alberto Santos Dumont (CASD) recebeu o selo de reconhecimento do Prêmio Melhores ONGs, criado para fortalecer o Terceiro Setor no país. O Prêmio Melhores ONGs destaca, a cada ano, organizações com excelência em gestão e impacto social. Este marco não é apenas um título, é a reafirmação do nosso propósito inabalável de democratizar a educação de qualidade para todos os perfis socioeconômicos do país.",
      "Além disso, também recebemos o prêmio Gente de Vanguarda, da rede de televisão Vanguarda, do Vale do Paraíba. O Prêmio Gente de Vanguarda é uma iniciativa da Rede Vanguarda para reconhecer pessoas, projetos e instituições que promovem desenvolvimento, inovação, cultura e bem-estar na região do Vale do Paraíba e Litoral Norte de SP.",
    ],
    photos: [
      { src: photo2025Ongs, alt: "Entrega do Prêmio Melhores ONGs 2025" },
      { src: photo2025Vanguarda, alt: "Troféu do prêmio Gente de Vanguarda" },
    ],
  },
  {
    title: "Como estamos atualmente",
    paragraphs: [
      "Hoje somos um grupo de alunos do ITA, professores voluntários dedicados e funcionários, voluntários e contratados, que buscam a democratização da educação de qualidade no Brasil e acreditam que é possível mudar a realidade de diversas famílias dessa maneira.",
    ],
    photos: [{ src: photoToday, alt: "Alunos e voluntários do CASD reunidos" }],
  },
];
