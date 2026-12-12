import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Fraunces, Inter } from "next/font/google";
import { site } from "@/content/site";
import { Header } from "@/components/Header";
import { BarraProgresso, RolagemSuave } from "@/components/RolagemSuave";
import { Footer } from "@/components/Footer";
import { ProvedorMovimento } from "@/components/Movimento";
import { Planejador, WhatsAppFlutuante } from "@/components/WhatsApp";
import { JsonLd } from "@/components/JsonLd";
import "./globals.css";

const bricolage = Bricolage_Grotesque({ subsets: ["latin"], axes: ["wdth", "opsz"], variable: "--font-bricolage", display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", display: "swap" });
// Serifa só para destaques de Natal e eventos especiais
const fraunces = Fraunces({ subsets: ["latin"], variable: "--font-fraunces", style: ["normal", "italic"], display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.nome} | Dicas de passeios em Curitiba e pelo mundo`,
    template: `%s | ${site.nome}`,
  },
  description: site.descricao,
  applicationName: site.nome,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: site.url,
    siteName: site.nome,
    title: `${site.nome} | Seu próximo destino começa aqui`,
    description: site.descricao,
    ...(site.ogImage ? { images: [{ url: site.ogImage, width: 1200, height: 630 }] } : {}),
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
};

export const viewport: Viewport = {
  themeColor: "#0B1220",
  colorScheme: "dark",
};

const organizacao = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.nome,
  url: site.url,
  logo: `${site.url}/marca/tour360-simbolo.svg`,
  description: site.descricao,
  sameAs: [site.instagram.url],
  founder: { "@type": "Person", name: site.criadora.nome, sameAs: [site.criadora.instagram] },
  areaServed: { "@type": "City", name: "Curitiba" },
  ...(site.email ? { email: site.email } : {}),
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" className={`${bricolage.variable} ${inter.variable} ${fraunces.variable}`}>
      <body className="min-h-screen bg-noite text-white">
        <JsonLd dados={organizacao} />
        <ProvedorMovimento>
          <RolagemSuave />
          <BarraProgresso />
          <Header />
          <main id="conteudo">{children}</main>
          <Footer />
          <WhatsAppFlutuante />
          <Planejador />
        </ProvedorMovimento>
      </body>
    </html>
  );
}
