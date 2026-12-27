import type { StaticImageData } from "next/image";
import student from "@/assets/banners/student.jpg";
import donor from "@/assets/banners/donor.jpg";
import epcar from "@/assets/banners/epcar.jpg";
import partner from "@/assets/banners/partner.jpg";
import teacher from "@/assets/banners/teacher.jpg";
import bain from "@/assets/partners/bain.png";
import brasilCursinhos from "@/assets/partners/brasilcursinhos.png";
import cityCouncil from "@/assets/partners/city-council.png";
import eduqo from "@/assets/partners/eduqo.png";
import ita from "@/assets/partners/ita.png";
import medalhei from "@/assets/partners/medalhei.png";
import patria from "@/assets/partners/patria.png";
import poliedro from "@/assets/partners/poliedro.png";
import pranic from "@/assets/partners/pranic.png";
import semear from "@/assets/partners/semear.png";
import tarkett from "@/assets/partners/tarkett.png";

export type Banner = {
  title: string;
  text: string;
  image: StaticImageData;
  links: { label: string; href: string }[];
};

export const banners: Banner[] = [
  {
    title: "Resultado Vestibulinho 2027",
    text: "Confira o Resultado da 1ª Etapa do Vestibulinho de 2027!",
    image: student,
    links: [
      { label: "CASDinho", href: "/vestibulinho-casdinho/" },
      { label: "CASDvest", href: "/vestibulinho-casdvest/" },
    ],
  },
  {
    title: "Seja Doador",
    text: "Ajude-nos a mudar a realidade da educação",
    image: donor,
    links: [{ label: "Doe agora", href: "/seja-doador/" }],
  },
  {
    title: "Seja Parceiro",
    text: "Transforme vidas junto com o CASD",
    image: partner,
    links: [{ label: "Entre em contato", href: "/seja-parceiro/" }],
  },
  {
    title: "Resultado Oficial - Turma EPCAr",
    text: "Lista de convocados para a entrevista socioeconômica da Turma EPCAR",
    image: epcar,
    links: [{ label: "Confira aqui", href: "/vestibulinho-epcar/" }],
  },
  {
    title: "Seja Professor do CASD",
    text: "Inscreva-se no PS. Venha mudar vidas.",
    image: teacher,
    links: [
      { label: "Conheça o CASDinho", href: "/seja-voluntario/" },
      { label: "Conheça o CASDvest", href: "/seja-voluntario-casdvest/" },
      { label: "Inscreva-se no PS de Professores", href: "/ps-professores-2026-v1/" },
      {
        label: "Manual do Candidato",
        href: "https://cursosantosdumont.org.br/wp-content/uploads/2026/01/Instrucao-ao-Candidato-1.pdf",
      },
    ],
  },
];

export const numbers = [
  { value: 50, label: "Voluntários administrativos" },
  { value: 100, label: "Voluntários professores" },
  { value: 900, label: "Alunos atendidos todos os anos" },
  { value: 4200, label: "Inscrições de alunos em 2023" },
  { value: 5500, label: "Aprovações em nossa história" },
];

export const partners: { name: string; logo: StaticImageData }[] = [
  { name: "ITA", logo: ita },
  { name: "Câmara Municipal de São José dos Campos", logo: cityCouncil },
  { name: "Pátria", logo: patria },
  { name: "Eduqo", logo: eduqo },
  { name: "Pranic", logo: pranic },
  { name: "Tarkett", logo: tarkett },
  { name: "Brasil Cursinhos", logo: brasilCursinhos },
  { name: "Poliedro", logo: poliedro },
  { name: "Medalhei", logo: medalhei },
  { name: "Bain & Company", logo: bain },
  { name: "Instituto Semear", logo: semear },
];

export const newsletterUrl =
  "https://docs.google.com/forms/d/1V2avr8b_0BTqzuaSLcg2qVB7Yz0YT0CIQxh562wpdO8";
