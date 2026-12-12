import { destinos } from "@/content/destinos";
import { eventos } from "@/content/eventos";
import { faq } from "@/content/faq";
import { reels } from "@/content/reels";
import { roteiros } from "@/content/roteiros";
import { site } from "@/content/site";
import { existe, prepararDestino, prepararEvento, prepararReel, seExistir } from "@/lib/midia";
import { Hero } from "@/components/secoes/Hero";
import { Faixa } from "@/components/secoes/Faixa";
import { AgoraEmCuritiba } from "@/components/secoes/AgoraEmCuritiba";
import Link from "next/link";
import { Categorias } from "@/components/secoes/Categorias";
import { CardDestino } from "@/components/CardDestino";
import { Trilho } from "@/components/Movimento2";
import { VitrineReels } from "@/components/secoes/VitrineReels";
import { SecaoRoteiros } from "@/components/secoes/Roteiros";
import { ParaNegocios } from "@/components/secoes/ParaNegocios";
import { QuemSomos } from "@/components/secoes/QuemSomos";
import { ProvaSocial } from "@/components/secoes/ProvaSocial";
import { Faq } from "@/components/secoes/Faq";
import { CtaFinal } from "@/components/secoes/CtaFinal";
import { Revelar } from "@/components/Movimento";

export default function Home() {
  const lista = destinos.map(prepararDestino);
  const reais = lista.filter((d) => d.materia);
  const temVideo = existe(site.heroVideo.mp4 || undefined) || existe(site.heroVideo.webm || undefined);

  return (
    <>
      <Hero destinos={reais} temVideo={temVideo} />
      <Faixa itens={reais.map((d) => d.nome)} />
      <AgoraEmCuritiba eventos={eventos.map(prepararEvento)} />

      <Categorias destinos={lista} />

      <section id="destinos" aria-labelledby="destinos-titulo" className="overflow-hidden bg-white pb-20 pt-6 text-tinta sm:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <Revelar className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 id="destinos-titulo" className="font-display text-5xl font-extrabold sm:text-7xl">
                Para onde vamos?
              </h2>
              <p className="mt-4 text-lg text-tinta-suave">Lugares que eu visitei, gravei e recomendo.</p>
            </div>
            <Link
              href="/destinos/"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-tinta px-6 py-3 font-bold text-white transition hover:bg-laranja-escuro sm:self-auto"
            >
              Ver os {lista.length} destinos
            </Link>
          </Revelar>
        </div>
        <Trilho rotulo="Destinos">
          {reais.map((d, i) => (
            <li key={d.slug} className="w-[78vw] shrink-0 snap-start sm:w-[20rem] lg:w-[22rem]">
              <CardDestino destino={d} prioridade={i < 2} />
            </li>
          ))}
        </Trilho>
      </section>

      <VitrineReels reels={reels.map(prepararReel)} />
      <SecaoRoteiros roteiros={roteiros.slice(0, 3)} />
      <ParaNegocios />
      <QuemSomos foto={seExistir(site.criadora.foto || undefined)} />
      <ProvaSocial />
      <Faq perguntas={faq} />
      <CtaFinal />
    </>
  );
}
