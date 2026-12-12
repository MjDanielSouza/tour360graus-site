"use client";

import { useEffect, useRef, useState } from "react";
import type { Tour360 } from "@/content/types";
import { track } from "@/lib/track";
import { Foto } from "../Foto";
import { Icone360 } from "../Icones";

/**
 * Bloco 360°.
 * - tipo "iframe": Kuula, Matterport, Google Street View ou YouTube 360 (cole o link de incorporação).
 * - tipo "equirretangular": foto 360° 2:1 em /public, aberta com o Photo Sphere Viewer.
 * - sem dados: não renderiza nada.
 * Sempre com "facade": nada pesado carrega antes do clique.
 */
export function Embed360({ tour }: { tour?: Tour360 }) {
  const [ativo, setAtivo] = useState(false);
  if (!tour) return null;

  return (
    <div className="relative aspect-video w-full overflow-hidden rounded-3xl bg-noite-2 shadow-elevada">
      {!ativo ? (
        <button
          type="button"
          onClick={() => {
            setAtivo(true);
            track("tour360_open", { titulo: tour.titulo });
          }}
          className="group absolute inset-0"
          aria-label={`Abrir visita 360°: ${tour.titulo}`}
        >
          <Foto src={tour.capa} alt="" categoria="aventura" tamanhos="(min-width: 1024px) 60vw, 100vw" />
          <span className="absolute inset-0 bg-noite/45" />
          <span className="absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center gap-3 rounded-full bg-white px-6 py-3.5 font-bold text-tinta shadow-elevada transition group-hover:scale-105">
            <Icone360 className="h-6 w-6 text-laranja" />
            Explorar em 360°
          </span>
        </button>
      ) : tour.tipo === "iframe" ? (
        <iframe
          src={tour.src}
          title={tour.titulo}
          className="absolute inset-0 h-full w-full"
          allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
          allowFullScreen
          loading="lazy"
        />
      ) : (
        <Visualizador imagem={tour.imagem} titulo={tour.titulo} />
      )}
    </div>
  );
}

function Visualizador({ imagem, titulo }: { imagem: string; titulo: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    let viewer: { destroy: () => void } | undefined;
    let cancelado = false;
    (async () => {
      const [{ Viewer }] = await Promise.all([
        import("@photo-sphere-viewer/core"),
        import("@photo-sphere-viewer/core/index.css"),
      ]);
      if (cancelado || !ref.current) return;
      viewer = new Viewer({ container: ref.current, panorama: imagem, caption: titulo, navbar: ["zoom", "move", "caption", "fullscreen"] });
    })();
    return () => {
      cancelado = true;
      viewer?.destroy();
    };
  }, [imagem, titulo]);
  return <div ref={ref} className="absolute inset-0" role="application" aria-label={`Visita 360°: ${titulo}`} />;
}
