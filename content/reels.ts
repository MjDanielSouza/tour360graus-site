import type { Reel } from "./types";
import { destinos } from "./destinos";

/**
 * VITRINE DE REELS na home.
 * Por padrão, mostra as matérias reais (destinos com `materia`), usando a capa vertical em
 * /public/images/reels/<slug>.jpg.
 *
 * Para o card abrir o vídeo oficial do Instagram, preencha o link no mapa abaixo:
 *   "hard-rock-cafe-curitiba": "https://www.instagram.com/reel/XXXXXXXX/",
 * Sem link, o card leva para a página do destino.
 */
const linksInstagram: Record<string, string> = {
  // "slug-do-destino": "https://www.instagram.com/reel/.../",
};

/** Ordem da vitrine (os primeiros aparecem primeiro). */
const ordem = [
  "natal-disney-parque-barigui",
  "rua-iluminada-familia-moletta",
  "cirque-du-soleil-alegria",
  "hard-rock-cafe-curitiba",
  "lavandario-vale-dos-sonhos",
  "farol-santander",
  "mercado-municipal-de-curitiba",
  "nayme-restaurante-arabe",
  "show-de-aguas-parque-tingui",
  "goodies-bakery",
];

export const reels: Reel[] = ordem
  .map((slug) => destinos.find((d) => d.slug === slug))
  .filter((d): d is NonNullable<typeof d> => Boolean(d && d.materia))
  .map((d) => ({
    titulo: d.chamada,
    url: linksInstagram[d.slug],
    capa: { src: d.capaReel, alt: d.capa.alt },
    destino: d.slug,
  }));
