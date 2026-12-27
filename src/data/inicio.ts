import type { StaticImageData } from "next/image";
import aluno from "@/assets/banners/aluno.jpg";
import doador from "@/assets/banners/doador.jpg";
import epcar from "@/assets/banners/epcar.jpg";
import parceiro from "@/assets/banners/parceiro.jpg";
import professor from "@/assets/banners/professor.jpg";
import bain from "@/assets/parceiros/bain.png";
import brasilCursinhos from "@/assets/parceiros/brasilcursinhos.png";
import camara from "@/assets/parceiros/camara.png";
import eduqo from "@/assets/parceiros/eduqo.png";
import ita from "@/assets/parceiros/ita.png";
import medalhei from "@/assets/parceiros/medalhei.png";
import patria from "@/assets/parceiros/patria.png";
import poliedro from "@/assets/parceiros/poliedro.png";
import pranic from "@/assets/parceiros/pranic.png";
import semear from "@/assets/parceiros/semear.png";
import tarkett from "@/assets/parceiros/tarkett.png";

export type Banner = {
  titulo: string;
  texto: string;
  imagem: StaticImageData;
  links: { rotulo: string; href: string }[];
};

export const banners: Banner[] = [
  {
    titulo: "Resultado Vestibulinho 2027",
    texto: "Confira o Resultado da 1ª Etapa do Vestibulinho de 2027!",
    imagem: aluno,
    links: [
      { rotulo: "CASDinho", href: "/vestibulinho-casdinho/" },
      { rotulo: "CASDvest", href: "/vestibulinho-casdvest/" },
    ],
  },
  {
    titulo: "Seja Doador",
    texto: "Ajude-nos a mudar a realidade da educação",
    imagem: doador,
    links: [{ rotulo: "Doe agora", href: "/seja-doador/" }],
  },
  {
    titulo: "Seja Parceiro",
    texto: "Transforme vidas junto com o CASD",
    imagem: parceiro,
    links: [{ rotulo: "Entre em contato", href: "/seja-parceiro/" }],
  },
  {
    titulo: "Resultado Oficial - Turma EPCAr",
    texto: "Lista de convocados para a entrevista socioeconômica da Turma EPCAR",
    imagem: epcar,
    links: [{ rotulo: "Confira aqui", href: "/vestibulinho-epcar/" }],
  },
  {
    titulo: "Seja Professor do CASD",
    texto: "Inscreva-se no PS. Venha mudar vidas.",
    imagem: professor,
    links: [
      { rotulo: "Conheça o CASDinho", href: "/seja-voluntario/" },
      { rotulo: "Conheça o CASDvest", href: "/seja-voluntario-casdvest/" },
      { rotulo: "Inscreva-se no PS de Professores", href: "/ps-professores-2026-v1/" },
      {
        rotulo: "Manual do Candidato",
        href: "https://cursosantosdumont.org.br/wp-content/uploads/2026/01/Instrucao-ao-Candidato-1.pdf",
      },
    ],
  },
];

export const numeros = [
  { valor: 50, rotulo: "Voluntários administrativos" },
  { valor: 100, rotulo: "Voluntários professores" },
  { valor: 900, rotulo: "Alunos atendidos todos os anos" },
  { valor: 4200, rotulo: "Inscrições de alunos em 2023" },
  { valor: 5500, rotulo: "Aprovações em nossa história" },
];

export const parceiros: { nome: string; logo: StaticImageData }[] = [
  { nome: "ITA", logo: ita },
  { nome: "Câmara Municipal de São José dos Campos", logo: camara },
  { nome: "Pátria", logo: patria },
  { nome: "Eduqo", logo: eduqo },
  { nome: "Pranic", logo: pranic },
  { nome: "Tarkett", logo: tarkett },
  { nome: "Brasil Cursinhos", logo: brasilCursinhos },
  { nome: "Poliedro", logo: poliedro },
  { nome: "Medalhei", logo: medalhei },
  { nome: "Bain & Company", logo: bain },
  { nome: "Instituto Semear", logo: semear },
];

export const urlNewsletter =
  "https://docs.google.com/forms/d/1V2avr8b_0BTqzuaSLcg2qVB7Yz0YT0CIQxh562wpdO8";
