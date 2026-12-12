import Link from "next/link";
import type { Roteiro } from "@/content/types";
import { Revelar } from "../Movimento";
import { BotaoPlanejar } from "../WhatsApp";

/** Um roteiro em formato de linha do tempo vertical. As paradas são uma sequência real, por isso numeradas. */
export function LinhaDoTempo({ roteiro, compacto = false }: { roteiro: Roteiro; compacto?: boolean }) {
  return (
    <article
      id={roteiro.slug}
      className={`flex h-full flex-col rounded-[2rem] p-7 sm:p-8 ${roteiro.especial ? "bg-gradient-to-b from-[#2a1d0c] to-noite-2 ring-1 ring-ouro/30" : "bg-noite-2 ring-1 ring-white/10"}`}
    >
      <header>
        <h3 className={roteiro.especial ? "font-serifa text-3xl font-semibold leading-tight text-ouro" : "font-display text-2xl font-extrabold leading-tight text-white"}>
          {roteiro.titulo}
        </h3>
        <p className="mt-2 text-claro-suave">{roteiro.subtitulo}</p>
        <dl className="mt-4 flex flex-wrap gap-2 text-sm">
          <div className="rounded-full bg-white/10 px-3 py-1">
            <dt className="sr-only">Duração</dt>
            <dd className="font-semibold text-white">{roteiro.duracao}</dd>
          </div>
          <div className="rounded-full bg-white/10 px-3 py-1">
            <dt className="sr-only">Para quem</dt>
            <dd className="text-white/85">{roteiro.paraQuem}</dd>
          </div>
        </dl>
      </header>

      <ol className="relative mt-8 grid gap-6 border-l-2 border-dashed border-white/15 pl-7">
        {(compacto ? roteiro.paradas.slice(0, 4) : roteiro.paradas).map((p, i) => (
          <li key={p.titulo} className="relative">
            <span
              className={`absolute -left-[2.55rem] top-0 grid h-8 w-8 place-items-center rounded-full text-sm font-extrabold ${
                roteiro.especial ? "bg-ouro text-tinta" : "bg-laranja text-tinta"
              }`}
              aria-hidden="true"
            >
              {i + 1}
            </span>
            <p className="text-sm font-semibold text-amarelo">{p.momento}</p>
            <h4 className="mt-0.5 font-display text-lg font-bold leading-snug text-white">
              {p.destino ? (
                <Link href={`/destinos/${p.destino}/`} className="underline decoration-white/25 underline-offset-4 hover:decoration-amarelo">
                  {p.titulo}
                </Link>
              ) : (
                p.titulo
              )}
            </h4>
            {!compacto && <p className="mt-1.5 leading-relaxed text-claro-suave">{p.texto}</p>}
          </li>
        ))}
        {compacto && roteiro.paradas.length > 4 && (
          <li className="text-sm text-claro-suave">+ {roteiro.paradas.length - 4} paradas</li>
        )}
      </ol>

      <div className="mt-auto flex flex-wrap gap-3 pt-8">
        {compacto ? (
          <Link href={`/roteiros/#${roteiro.slug}`} className="rounded-full bg-white px-5 py-2.5 text-sm font-bold text-tinta transition hover:bg-amarelo">
            Ver roteiro completo
          </Link>
        ) : (
          <BotaoPlanejar
            origem={`roteiro-${roteiro.slug}`}
            destino={roteiro.titulo}
            className="rounded-full bg-verde-escuro px-5 py-2.5 text-sm font-bold text-white transition hover:bg-verde"
          >
            Quero fazer esse roteiro
          </BotaoPlanejar>
        )}
      </div>
    </article>
  );
}

export function SecaoRoteiros({ roteiros }: { roteiros: Roteiro[] }) {
  return (
    <section id="roteiros" aria-labelledby="roteiros-titulo" className="bg-noite py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Revelar className="max-w-2xl">
          <h2 id="roteiros-titulo" className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Roteiros prontos
          </h2>
          <p className="mt-4 text-lg text-claro-suave">
            Escolha um, salve no celular e saia de casa. Cada parada é um lugar que eu visitei e mostrei em vídeo.
          </p>
        </Revelar>
        <div className="mt-12 grid gap-5 lg:grid-cols-3">
          {roteiros.map((r, i) => (
            <Revelar key={r.slug} atraso={i * 0.08}>
              <LinhaDoTempo roteiro={r} compacto />
            </Revelar>
          ))}
        </div>
        <div className="mt-10 flex justify-center">
          <Link href="/roteiros/" className="rounded-full border-2 border-white/30 px-7 py-3 font-bold transition hover:border-white">
            Ver todos os roteiros
          </Link>
        </div>
      </div>
    </section>
  );
}
