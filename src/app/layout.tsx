import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import { Cabecalho } from "@/components/cabecalho";
import { Rodape } from "@/components/rodape";
import "./globals.css";

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cursosantosdumont.org.br"),
  title: { default: "CASD - Curso Alberto Santos Dumont", template: "%s - CASD" },
  description:
    "ONG que oferece educação gratuita e de qualidade para jovens e crianças em situação de vulnerabilidade socioeconômica em São José dos Campos.",
  openGraph: { siteName: "CASD - Curso Alberto Santos Dumont", locale: "pt_BR", type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" data-scroll-behavior="smooth" className={poppins.variable}>
      <body className="flex min-h-dvh flex-col">
        <a
          href="#conteudo"
          className="sr-only focus:not-sr-only focus:absolute focus:z-30 focus:bg-white focus:p-4 focus:text-azul"
        >
          Ir para o conteúdo
        </a>
        <Cabecalho />
        <main id="conteudo" className="flex-1">
          {children}
        </main>
        <Rodape />
      </body>
    </html>
  );
}
