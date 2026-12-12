import type { Metadata } from "next";
import { destinos } from "@/content/destinos";
import { prepararDestino } from "@/lib/midia";
import { VitrineDestinos } from "@/components/secoes/VitrineDestinos";
import { CtaFinal } from "@/components/secoes/CtaFinal";

export const metadata: Metadata = {
  title: "Destinos",
  description: "Restaurantes, cafés, parques, eventos e viagens que eu visitei e mostrei em vídeo: Curitiba, região, Brasil e mundo.",
  alternates: { canonical: "/destinos/" },
};

export default function PaginaDestinos() {
  return (
    <>
      <section className="bg-noite pb-14 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">Destinos</h1>
          <p className="mt-5 max-w-2xl text-lg text-claro-suave sm:text-xl">
            Todos os lugares que já viraram vídeo, com endereço, dicas práticas e o que vale a pena.
          </p>
        </div>
      </section>
      <section aria-label="Lista de destinos" className="bg-nevoa py-16 text-tinta sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <VitrineDestinos destinos={destinos.map(prepararDestino)} />
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
