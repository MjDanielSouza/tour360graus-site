import Link from "next/link";
import type { Destino } from "@/content/types";
import { site, textosHome } from "@/content/site";
import { HeroCinema, type SlideHero } from "./HeroCinema";
import lugaresVideo from "@/content/hero-lugares.json";
import { IconePin, IconeWhatsApp } from "../Icones";
import { Selo360 } from "../Selo360";
import { BotaoPlanejar } from "../WhatsApp";
import { VideoLocal } from "../embeds/VideoLocal";

/**
 * Hero em tela cheia (HeroCinema).
 * Com `site.heroVideo` preenchido, toca o vídeo mudo em loop.
 * Sem vídeo, passa as fotos dos destinos de `site.heroDestaques` (ou os primeiros com foto) em dissolve.
 */
export function Hero({ destinos, temVideo }: { destinos: Destino[]; temVideo: boolean }) {
  const escolhidos = site.heroDestaques
    .map((slug) => destinos.find((d) => d.slug === slug))
    .filter((d): d is Destino => Boolean(d));
  const comFoto = destinos.filter((d) => d.capa.src && !escolhidos.includes(d));
  const base = [...escolhidos.filter((d) => d.capa.src), ...comFoto].slice(0, 6);
  const lista = base.length ? base : escolhidos.slice(0, 5);
  const slides: SlideHero[] = lista.map((d) => ({
    src: d.capa.src,
    alt: d.capa.alt,
    titulo: d.nome,
    local: d.cidade,
    href: `/destinos/${d.slug}/`,
    categoria: d.categorias[0],
  }));

  const video = temVideo ? (
    <VideoLocal
      preencher
      video={{
        mp4: site.heroVideo.mp4 || undefined,
        webm: site.heroVideo.webm || undefined,
        poster: site.heroVideo.poster || undefined,
        formato: "horizontal",
        alt: "",
      }}
    />
  ) : undefined;

  return (
    <HeroCinema slides={slides} video={video} lugaresVideo={temVideo ? lugaresVideo : undefined}>
      <Selo360
        girando
        className="pointer-events-none absolute -right-[30vw] top-[12%] -z-10 w-[80vw] opacity-20 sm:-right-[12vw] sm:w-[60vw] lg:-right-[6vw] lg:top-[10%] lg:w-[40vw] lg:opacity-25"
      />
      <div>
        <p className="mb-6 inline-flex items-center gap-2 rounded-full bg-white/10 py-1.5 pl-2 pr-4 text-sm font-semibold text-white backdrop-blur-sm">
          <IconePin className="h-4.5 w-4.5 text-white" style={{ ["--pin-miolo" as string]: "#1d2840" }} />
          De {site.cidadeBase} para o mundo
        </p>
        <h1 className="max-w-[14ch] font-display text-[clamp(3.4rem,11vw,8.5rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-white">
          Seu próximo destino <span className="pincelada text-white">começa aqui.</span>
        </h1>
        <p className="mt-7 max-w-[38rem] text-lg leading-relaxed text-white/85 sm:text-xl">{textosHome.heroSubtitulo}</p>
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
          <Link
            href="#destinos"
            className="inline-flex items-center justify-center rounded-full bg-amarelo px-8 py-4 text-lg font-bold text-tinta shadow-elevada transition hover:-translate-y-0.5 hover:bg-white"
          >
            Explorar destinos
          </Link>
          <BotaoPlanejar
            origem="hero"
            className="inline-flex items-center justify-center gap-2.5 rounded-full border-2 border-white/40 px-7 py-[0.9rem] text-lg font-bold text-white transition hover:border-white hover:bg-white/10"
          >
            <IconeWhatsApp className="h-5 w-5" />
            Planejar meu passeio no WhatsApp
          </BotaoPlanejar>
        </div>
      </div>
    </HeroCinema>
  );
}
