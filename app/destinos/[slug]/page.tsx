import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { destinos, getDestino } from "@/content/destinos";
import { site } from "@/content/site";
import { prepararDestino } from "@/lib/midia";
import { mapsUrl, rotuloCategoria, rotuloRegiao } from "@/lib/rotulos";
import { CardDestino } from "@/components/CardDestino";
import { Foto } from "@/components/Foto";
import { IconeCalendario, IconeExterno, IconeInstagram, IconeMapa, IconePin, IconeWhatsApp } from "@/components/Icones";
import { JsonLd } from "@/components/JsonLd";
import { BotaoPlanejar } from "@/components/WhatsApp";
import { Embed360 } from "@/components/embeds/Embed360";
import { InstagramReel } from "@/components/embeds/InstagramReel";
import { VideoLocal } from "@/components/embeds/VideoLocal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return destinos.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestino(slug);
  if (!d) return {};
  const dd = prepararDestino(d);
  return {
    title: `${d.nome}, ${d.cidade}`,
    description: `${d.chamada} ${d.resumo[0]}`.slice(0, 158),
    alternates: { canonical: `/destinos/${d.slug}/` },
    openGraph: {
      title: `${d.nome} | ${site.nome}`,
      description: d.chamada,
      url: `/destinos/${d.slug}/`,
      images: [dd.capa.src ? { url: dd.capa.src, alt: d.capa.alt } : { url: site.ogImage, width: 1200, height: 630 }],
    },
  };
}

export default async function PaginaDestino({ params }: Props) {
  const { slug } = await params;
  const bruto = getDestino(slug);
  if (!bruto) notFound();
  const d = prepararDestino(bruto);

  const relacionados = destinos
    .filter((o) => o.slug !== d.slug && (o.regiao === d.regiao || o.categorias.some((c) => d.categorias.includes(c))))
    .slice(0, 3)
    .map(prepararDestino);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    name: d.nome,
    description: d.resumo.join(" "),
    url: `${site.url}/destinos/${d.slug}/`,
    address: { "@type": "PostalAddress", streetAddress: d.endereco, addressLocality: d.cidade },
    hasMap: mapsUrl(d.mapa),
    touristType: d.categorias.map((c) => rotuloCategoria[c]),
    ...(d.capa.src ? { image: `${site.url}${d.capa.src}` } : {}),
    ...(d.site ? { sameAs: [d.site] } : {}),
  };

  return (
    <>
      <JsonLd dados={jsonLd} />

      <section className="relative isolate flex min-h-[78svh] items-end overflow-hidden bg-noite">
        <div className="absolute inset-0 -z-10">
          {d.video ? <VideoLocal video={d.video} preencher /> : <Foto src={d.capa.src} alt={d.capa.alt} categoria={d.categorias[0]} prioridade tamanhos="100vw" />}
          <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/50 to-noite/30" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-5 pb-14 pt-32 sm:px-8">
          <nav aria-label="Trilha" className="mb-6 text-sm text-white/80">
            <Link href="/" className="hover:text-white">Início</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/destinos/" className="hover:text-white">Destinos</Link>
          </nav>
          <p className="inline-flex items-center gap-1.5 rounded-full bg-noite/55 py-1.5 pl-2 pr-4 text-sm font-semibold backdrop-blur-sm">
            <IconePin className="h-4.5 w-4.5 text-white" style={{ ["--pin-miolo" as string]: "#1d2840" }} />
            {d.cidade}
          </p>
          <h1 className="mt-5 max-w-[18ch] font-display text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">{d.nome}</h1>
          <p className="mt-5 max-w-2xl text-xl text-white/90">{d.chamada}</p>
          <ul className="mt-6 flex flex-wrap gap-2" aria-label="Categorias">
            {d.categorias.map((c) => (
              <li key={c} className="rounded-full bg-white/12 px-3.5 py-1 text-sm font-semibold backdrop-blur-sm">{rotuloCategoria[c]}</li>
            ))}
            <li className="rounded-full bg-white/12 px-3.5 py-1 text-sm font-semibold backdrop-blur-sm">{rotuloRegiao[d.regiao]}</li>
          </ul>
        </div>
      </section>

      <div className="bg-white text-tinta">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[1.35fr_1fr] lg:gap-20">
          <article>
            {d.exemplo && (
              <p className="mb-8 rounded-2xl bg-amarelo/25 px-5 py-4 text-sm font-semibold">
                Texto de exemplo: esta página ainda não tem matéria gravada no arquivo do projeto.
              </p>
            )}
            {d.periodo && (
              <p className="mb-8 inline-flex items-center gap-2 rounded-full bg-amarelo px-4 py-2 font-bold">
                <IconeCalendario className="h-5 w-5" />
                {d.periodo}
              </p>
            )}
            <h2 className="font-display text-3xl font-extrabold tracking-tight">Como foi</h2>
            <div className="mt-5 grid max-w-[65ch] gap-5 text-lg leading-relaxed text-tinta-suave">
              {d.resumo.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            {d.destaques && d.destaques.length > 0 && (
              <>
                <h2 className="mt-12 font-display text-2xl font-extrabold">Destaques</h2>
                <ul className="mt-5 flex flex-wrap gap-2.5">
                  {d.destaques.map((x) => (
                    <li key={x} className="rounded-full bg-nevoa px-4 py-2 font-semibold">{x}</li>
                  ))}
                </ul>
              </>
            )}

            <h2 className="mt-12 font-display text-2xl font-extrabold">Dicas práticas</h2>
            <ul className="mt-5 grid gap-3">
              {d.dicas.map((x) => (
                <li key={x} className="flex gap-3 text-lg leading-relaxed">
                  <span aria-hidden="true" className="mt-3 h-1.5 w-4 shrink-0 rounded-full bg-laranja" />
                  {x}
                </li>
              ))}
            </ul>

            {d.tour360 && (
              <>
                <h2 className="mt-14 font-display text-2xl font-extrabold">Visita em 360°</h2>
                <div className="mt-5">
                  <Embed360 tour={d.tour360} />
                </div>
              </>
            )}
          </article>

          <aside className="grid content-start gap-6">
            <div className="rounded-[1.75rem] bg-nevoa p-6 sm:p-7">
              <h2 className="font-display text-xl font-bold">Onde fica</h2>
              <p className="mt-3 flex gap-2 leading-relaxed">
                <IconePin className="mt-1 h-5 w-5 shrink-0 text-laranja-escuro" style={{ ["--pin-miolo" as string]: "#F3F6FB" }} />
                {d.endereco}
              </p>
              <div className="mt-5 grid gap-2.5">
                <a href={mapsUrl(d.mapa)} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full bg-noite px-5 py-3 font-bold text-white transition hover:bg-noite-3">
                  <IconeMapa className="h-5 w-5" />
                  Abrir no Google Maps
                </a>
                {d.site && (
                  <a href={d.site} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-tinta/15 px-5 py-2.5 font-bold transition hover:border-tinta">
                    <IconeExterno className="h-5 w-5" />
                    Site oficial
                  </a>
                )}
                {d.instagram && (
                  <a href={`https://www.instagram.com/${d.instagram}/`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 rounded-full border-2 border-tinta/15 px-5 py-2.5 font-bold transition hover:border-tinta">
                    <IconeInstagram className="h-5 w-5" />@{d.instagram}
                  </a>
                )}
              </div>
              <p className="mt-4 text-sm text-tinta-suave">Horários e valores mudam: confirme com o lugar antes de sair.</p>
            </div>

            <div className="rounded-[1.75rem] bg-noite p-6 text-white sm:p-7">
              <h2 className="font-display text-xl font-bold">Quer ir?</h2>
              <p className="mt-2 text-claro-suave">Me conta quantas pessoas e quando. Eu te ajudo a montar o passeio.</p>
              <BotaoPlanejar destino={d.slug} origem={`destino-${d.slug}`} className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-verde-escuro px-5 py-3.5 font-bold transition hover:bg-verde">
                <IconeWhatsApp className="h-5 w-5" />
                Planejar no WhatsApp
              </BotaoPlanejar>
            </div>

            {d.reel && (
              <div className="rounded-[1.75rem] bg-noite p-6 sm:p-7">
                <h2 className="mb-4 font-display text-xl font-bold text-white">O vídeo</h2>
                <InstagramReel url={d.reel} titulo={d.nome} capa={d.capaReel} />
              </div>
            )}
          </aside>
        </div>
      </div>

      {relacionados.length > 0 && (
        <section aria-labelledby="relacionados" className="bg-nevoa py-16 text-tinta sm:py-20">
          <div className="mx-auto max-w-7xl px-5 sm:px-8">
            <h2 id="relacionados" className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Você também vai gostar</h2>
            <ul className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {relacionados.map((r) => (
                <li key={r.slug}>
                  <CardDestino destino={r} />
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </>
  );
}
