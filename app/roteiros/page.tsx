import type { Metadata } from "next";
import { roteiros } from "@/content/roteiros";
import { LinhaDoTempo } from "@/components/secoes/Roteiros";
import { CtaFinal } from "@/components/secoes/CtaFinal";

export const metadata: Metadata = {
  title: "Roteiros prontos",
  description: "Natal em Curitiba, fim de semana na cidade, bate-volta para a Colônia Witmarsum, São Paulo em 2 dias e mais roteiros prontos.",
  alternates: { canonical: "/roteiros/" },
};

export default function PaginaRoteiros() {
  return (
    <>
      <section className="bg-noite pb-14 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">Roteiros prontos</h1>
          <p className="mt-5 max-w-2xl text-lg text-claro-suave sm:text-xl">
            Paradas em ordem, com o melhor momento para cada uma. É só salvar e sair de casa.
          </p>
          <nav aria-label="Roteiros nesta página" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {roteiros.map((r) => (
                <li key={r.slug}>
                  <a href={`#${r.slug}`} className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold transition hover:bg-white/20">
                    {r.titulo}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>
      <section aria-label="Roteiros" className="bg-noite pb-24">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-8 lg:grid-cols-2">
          {roteiros.map((r) => (
            <LinhaDoTempo key={r.slug} roteiro={r} />
          ))}
        </div>
      </section>
      <CtaFinal />
    </>
  );
}
