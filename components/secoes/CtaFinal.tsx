import { site } from "@/content/site";
import { IconeInstagram, IconeWhatsApp } from "../Icones";
import { Selo360 } from "../Selo360";
import { BotaoPlanejar } from "../WhatsApp";

export function CtaFinal() {
  return (
    <section aria-labelledby="cta-titulo" className="relative isolate overflow-hidden bg-laranja py-20 text-tinta sm:py-28">
      <Selo360 claro={false} girando className="absolute -right-[20%] top-1/2 -z-10 w-[70%] -translate-y-1/2 opacity-20 sm:-right-[8%] sm:w-[45%]" />
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="cta-titulo" className="max-w-[16ch] font-display text-5xl font-extrabold leading-[0.95] tracking-tight sm:text-7xl">
          {site.lema}.
        </h2>
        <p className="mt-6 max-w-xl text-lg font-medium sm:text-xl">
          Me conta para onde você quer ir, com quantas pessoas e quando. Eu te mando as dicas.
        </p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row">
          <BotaoPlanejar
            origem="cta-final"
            className="inline-flex items-center justify-center gap-2.5 rounded-full bg-noite px-8 py-4 text-lg font-bold text-white transition hover:-translate-y-0.5"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Planejar meu passeio no WhatsApp
          </BotaoPlanejar>
          <a
            href={site.instagram.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-noite px-7 py-[0.9rem] text-lg font-bold transition hover:bg-noite hover:text-white"
          >
            <IconeInstagram className="h-5 w-5" />
            Seguir no Instagram
          </a>
        </div>
      </div>
    </section>
  );
}
