"use client";

import { useEffect, useRef } from "react";
import type { Video } from "@/content/types";
import { useMovimentoReduzido } from "@/lib/hooks";

/**
 * Vídeo local (MP4/WebM), vertical 9:16 ou horizontal 16:9.
 * Toca mudo em loop só enquanto estiver visível (IntersectionObserver) e pausa fora da tela.
 * Com prefers-reduced-motion, não toca sozinho: mostra o poster e os controles.
 */
export function VideoLocal({
  video,
  className = "",
  preencher = false,
}: {
  video: Video;
  className?: string;
  /** true = cobre o contêiner pai (fundo da hero, cards) */
  preencher?: boolean;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduzido = useMovimentoReduzido();

  useEffect(() => {
    const el = ref.current;
    if (!el || reduzido) return;
    // iOS/Safari só toca sozinho se o vídeo estiver mudo de verdade (o React não grava o atributo "muted" no HTML)
    el.muted = true;
    el.defaultMuted = true;
    el.setAttribute("muted", "");
    const obs = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) el.play().catch(() => {});
        else el.pause();
      },
      { threshold: 0.25 },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduzido]);

  const proporcao = video.formato === "vertical" ? "aspect-[9/16]" : "aspect-video";

  return (
    <video
      ref={ref}
      muted
      loop
      playsInline
      autoPlay={preencher && !reduzido}
      preload={preencher ? "auto" : "none"}
      poster={video.poster}
      controls={reduzido && !preencher}
      aria-label={video.alt}
      className={`${preencher ? "absolute inset-0 h-full w-full" : `w-full ${proporcao}`} object-cover ${className}`}
    >
      {/* MP4 (H.264) primeiro: é o que o iPhone/Safari toca com certeza */}
      {video.mp4 && <source src={video.mp4} type="video/mp4" />}
      {video.webm && <source src={video.webm} type="video/webm" />}
    </video>
  );
}
