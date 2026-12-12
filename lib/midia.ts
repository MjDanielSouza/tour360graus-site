import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { Destino, Evento, Reel } from "@/content/types";

const publico = path.join(process.cwd(), "public");

/** true se o arquivo existe em /public. Roda só no build. */
export function existe(src?: string): src is string {
  if (!src || /^https?:\/\//.test(src)) return Boolean(src);
  return fs.existsSync(path.join(publico, src.replace(/^\//, "")));
}

/** Devolve o caminho só se o arquivo existir; senão undefined (o componente mostra placeholder). */
export function seExistir(src?: string) {
  return existe(src) ? src : undefined;
}

/** Limpa caminhos de mídia que ainda não existem, para os componentes usarem placeholder. */
export function prepararDestino(d: Destino): Destino {
  return {
    ...d,
    capa: { ...d.capa, src: seExistir(d.capa.src) },
    capaReel: seExistir(d.capaReel),
    video: d.video && (existe(d.video.mp4) || existe(d.video.webm)) ? d.video : undefined,
  };
}

export function prepararEvento(e: Evento): Evento {
  return { ...e, capa: { ...e.capa, src: seExistir(e.capa.src) } };
}

export function prepararReel(r: Reel): Reel {
  return { ...r, capa: { ...r.capa, src: seExistir(r.capa.src) } };
}
