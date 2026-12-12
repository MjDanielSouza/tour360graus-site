"use client";

import { useEffect, useRef, useState } from "react";
import { track } from "@/lib/track";
import { Foto } from "../Foto";
import { IconeExterno, IconePlay } from "../Icones";

declare global {
  interface Window {
    instgrm?: { Embeds: { process: () => void } };
  }
}

/**
 * Reel do Instagram com "facade": mostra só a capa e um botão.
 * O script oficial do Instagram só carrega depois do clique (página mais leve e sem rastreio antecipado).
 * Se o embed falhar, fica o link para abrir no Instagram.
 */
export function InstagramReel({ url, titulo, capa }: { url: string; titulo: string; capa?: string }) {
  const [ativo, setAtivo] = useState(false);
  const caixa = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ativo) return;
    const processar = () => window.instgrm?.Embeds.process();
    if (window.instgrm) return processar();
    const s = document.createElement("script");
    s.src = "https://www.instagram.com/embed.js";
    s.async = true;
    s.onload = processar;
    document.body.appendChild(s);
  }, [ativo]);

  if (ativo) {
    return (
      <div ref={caixa} className="mx-auto w-full max-w-[400px]">
        <blockquote className="instagram-media" data-instgrm-permalink={url} data-instgrm-version="14" style={{ margin: 0, width: "100%" }}>
          <a href={url} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 p-4 font-semibold text-laranja underline">
            Ver “{titulo}” no Instagram <IconeExterno className="h-4 w-4" />
          </a>
        </blockquote>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-[400px]">
      <button
        type="button"
        onClick={() => {
          setAtivo(true);
          track("reel_open", { titulo });
        }}
        className="group relative block aspect-[9/16] w-full overflow-hidden rounded-3xl bg-noite-2 shadow-elevada"
        aria-label={`Assistir ao Reel: ${titulo}`}
      >
        <Foto src={capa} alt="" categoria="eventos" tamanhos="400px" />
        <span className="absolute inset-0 bg-gradient-to-t from-noite/80 via-transparent to-transparent" />
        <span className="absolute left-1/2 top-1/2 grid h-18 w-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/95 text-tinta shadow-elevada transition group-hover:scale-105">
          <IconePlay className="ml-1 h-8 w-8" />
        </span>
        <span className="absolute inset-x-0 bottom-0 p-5 text-left font-display text-lg font-bold leading-tight text-white">{titulo}</span>
      </button>
      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-claro-suave underline-offset-4 hover:text-white hover:underline">
        Abrir no Instagram <IconeExterno className="h-4 w-4" />
      </a>
    </div>
  );
}
