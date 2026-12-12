import Link from "next/link";
import type { Reel } from "@/content/types";
import { site } from "@/content/site";
import { Foto } from "../Foto";
import { IconeInstagram, IconePlay } from "../Icones";
import { Revelar } from "../Movimento";
import { RolagemLateral } from "../Movimento2";
import { InstagramReel } from "../embeds/InstagramReel";
import { VideoLocal } from "../embeds/VideoLocal";

/** Vitrine de vídeos curtos. Some se a lista estiver vazia. */
export function VitrineReels({ reels }: { reels: Reel[] }) {
  if (reels.length === 0) return null;
  return (
    <RolagemLateral
      className="bg-noite"
      cabecalho={
        <div className="mx-auto w-full max-w-7xl px-5 sm:px-8">
          <Revelar className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 id="reels-titulo" className="font-display text-5xl font-extrabold sm:text-7xl">
                Em um minuto de vídeo
              </h2>
              <p className="mt-4 max-w-xl text-lg text-claro-suave">
                Cada lugar vira um Reel curto: como é, o que pedir e a curiosidade que quase ninguém conta.
              </p>
            </div>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border-2 border-white/30 px-5 py-2.5 font-bold transition hover:border-white sm:self-auto"
            >
              <IconeInstagram className="h-5 w-5" />
              Seguir @{site.instagram.usuario}
            </a>
          </Revelar>
        </div>
      }
    >
      {reels.map((r, i) => (
        <div key={r.titulo} className={`w-[min(62vw,15rem)] shrink-0 lg:w-[min(19rem,calc((100vh-22rem)*9/16))] ${i % 2 ? "lg:translate-y-6" : ""}`}>
          {r.url ? (
            <InstagramReel url={r.url} titulo={r.titulo} capa={r.capa.src} />
          ) : (
            <Link
              href={r.destino ? `/destinos/${r.destino}/` : site.instagram.url}
              className="group relative block aspect-[9/16] overflow-hidden rounded-3xl bg-noite-2 shadow-suave transition hover:-translate-y-1 hover:shadow-elevada"
            >
              {r.video ? <VideoLocal video={r.video} preencher /> : <Foto src={r.capa.src} alt={r.capa.alt} categoria="eventos" tamanhos="320px" className="transition duration-700 group-hover:scale-[1.05]" />}
              <span className="absolute inset-0 bg-gradient-to-t from-noite/90 via-transparent to-transparent" />
              <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-full bg-white/90 text-tinta transition group-hover:scale-110">
                <IconePlay className="ml-0.5 h-5 w-5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 p-4 font-display text-lg font-bold leading-snug text-white">{r.titulo}</span>
            </Link>
          )}
        </div>
      ))}
    </RolagemLateral>
  );
}
