"use client";

import Link from "next/link";
import type { Evento } from "@/content/types";
import { useHojeCuritiba } from "@/lib/hooks";
import { Foto } from "../Foto";
import { IconeCalendario, IconePin } from "../Icones";
import { Revelar } from "../Movimento";

/**
 * Faixa de eventos da temporada. Some sozinha quando todos os eventos passarem de `ate`.
 * O filtro por data roda no navegador, então o site estático continua certo sem novo build.
 */
export function AgoraEmCuritiba({ eventos }: { eventos: Evento[] }) {
  const hoje = useHojeCuritiba();
  const lista = hoje ? eventos.filter((e) => !e.ate || e.ate >= hoje) : eventos;

  if (lista.length === 0) return null;
  const MESES = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];
  const mes = MESES[Number((hoje ?? lista[0].ate ?? "2026-12").slice(5, 7)) - 1] ?? "dezembro";

  return (
    <section aria-labelledby="agora-titulo" className="relative bg-noite py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Revelar className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2 id="agora-titulo" className="font-display text-5xl font-extrabold sm:text-7xl">
              O que fazer em <span className="font-serifa font-semibold normal-case italic text-ouro">{mes}</span>
            </h2>
            <p className="mt-3 max-w-xl text-lg text-claro-suave">Agora em Curitiba: o que está acontecendo nesta temporada, com data e lugar. Corre que é por tempo limitado.</p>
          </div>
        </Revelar>
      </div>

      <ul className="rolagem-x mt-10 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-4 sm:px-8 lg:mx-auto lg:max-w-7xl">
        {lista.map((e) => {
          const conteudo = (
            <>
              <div className="relative aspect-[16/10] overflow-hidden rounded-2xl">
                <Foto src={e.capa.src} alt={e.capa.alt} categoria="eventos" tamanhos="360px" className="transition duration-700 group-hover:scale-[1.04]" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-amarelo px-3 py-1 text-sm font-bold text-tinta">
                  <IconeCalendario className="h-4 w-4" />
                  {e.data}
                </span>
              </div>
              <div className="px-1 pt-4">
                <h3 className={e.especial ? "font-serifa text-2xl font-semibold leading-tight text-ouro" : "font-display text-xl font-extrabold leading-tight text-white"}>
                  {e.titulo}
                </h3>
                <p className="mt-2 flex items-center gap-1.5 text-sm font-semibold text-white">
                  <IconePin className="h-4 w-4 text-white" />
                  {e.local}
                </p>
                <p className="mt-2 text-[0.95rem] leading-relaxed text-claro-suave">{e.descricao}</p>
              </div>
            </>
          );
          return (
            <li key={e.titulo} className="w-[min(80vw,22rem)] shrink-0 snap-start">
              {e.destino ? (
                <Link href={`/destinos/${e.destino}/`} className="group block rounded-3xl">
                  {conteudo}
                </Link>
              ) : (
                <div className="group">{conteudo}</div>
              )}
            </li>
          );
        })}
      </ul>
    </section>
  );
}
