"use client";

import Link from "next/link";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import type { Categoria } from "@/content/types";
import { useMovimentoReduzido } from "@/lib/hooks";
import { Foto } from "../Foto";
import { IconePin } from "../Icones";

/** Lugares do vídeo do topo, na ordem dos clipes; cada um ocupa `trecho` segundos (gerado por montar-hero). */
export type LugaresVideo = { trecho: number; fade: number; lugares: { nome: string; local: string }[] };

export type SlideHero = { src?: string; alt: string; titulo: string; local: string; href?: string; categoria: Categoria };

const DURACAO = 6500;

/**
 * Topo cinematográfico: fotos em tela cheia trocando em dissolve, com aproximação lenta (estilo Ken Burns),
 * legenda do lugar, indicadores com progresso e pausa. Ao rolar, a foto desce devagar (parallax)
 * e o texto sobe e some. A borda de baixo é curva.
 */
export function HeroCinema({
  slides,
  video,
  lugaresVideo,
  children,
}: {
  slides: SlideHero[];
  video?: ReactNode;
  lugaresVideo?: LugaresVideo;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduzido = useMovimentoReduzido();
  const [atual, setAtual] = useState(0);
  const [pausado, setPausado] = useState(false);
  const total = slides.length;

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const fundoY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const textoY = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const textoOpacidade = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Nome do lugar que está na tela, acompanhando o tempo do vídeo (troca no meio de cada dissolve)
  const [lugarVideo, setLugarVideo] = useState(0);
  useEffect(() => {
    const v = ref.current?.querySelector("video");
    if (!v || !lugaresVideo?.lugares.length) return;
    const { trecho, fade, lugares } = lugaresVideo;
    const atualizar = () => {
      const i = Math.floor((v.currentTime - fade / 2) / trecho);
      setLugarVideo(Math.min(Math.max(i, 0), lugares.length - 1));
    };
    v.addEventListener("timeupdate", atualizar);
    v.addEventListener("seeked", atualizar);
    return () => {
      v.removeEventListener("timeupdate", atualizar);
      v.removeEventListener("seeked", atualizar);
    };
  }, [lugaresVideo]);
  const lv = lugaresVideo?.lugares[lugarVideo];

  const ir = useCallback((i: number) => setAtual(((i % total) + total) % total), [total]);
  const rodando = !video && total > 1 && !pausado && !reduzido;

  useEffect(() => {
    if (!rodando) return;
    const t = window.setTimeout(() => ir(atual + 1), DURACAO);
    return () => window.clearTimeout(t);
  }, [rodando, atual, ir]);

  const s = slides[atual];

  return (
    <section
      ref={ref}
      aria-roledescription={video ? undefined : "carrossel"}
      aria-label="Destinos em destaque"
      className="relative isolate h-[100svh] min-h-[640px] overflow-hidden bg-noite [clip-path:ellipse(140%_100%_at_50%_0%)] sm:[clip-path:ellipse(95%_100%_at_50%_0%)]"
    >
      <motion.div style={{ y: reduzido ? 0 : fundoY }} className="absolute inset-0 -z-10" aria-hidden={video ? true : undefined}>
        {video ?? (
          <AnimatePresence initial={false}>
            <motion.div
              key={atual}
              className="absolute inset-0"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.4, ease: "easeInOut" }}
            >
              <motion.div
                className="absolute inset-0"
                initial={{ scale: 1.14 }}
                animate={{ scale: 1 }}
                transition={{ duration: (DURACAO + 1400) / 1000, ease: "linear" }}
              >
                <Foto src={s.src} alt={s.alt} categoria={s.categoria} prioridade={atual === 0} tamanhos="100vw" />
              </motion.div>
            </motion.div>
          </AnimatePresence>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/40 to-noite/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-noite/85 via-noite/35 to-transparent" />
      </motion.div>

      <motion.div
        style={reduzido ? undefined : { y: textoY, opacity: textoOpacidade }}
        className="mx-auto flex h-full w-full max-w-7xl flex-col justify-end px-5 pb-28 pt-32 sm:px-8 sm:pb-32"
      >
        {children}
      </motion.div>

      {video && lv && (
        <div className="pointer-events-none absolute inset-x-0 bottom-[4.5rem] z-10 sm:bottom-20" aria-hidden="true">
          <div className="mx-auto flex max-w-7xl justify-center px-5 sm:px-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={lugarVideo}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.4 }}
                className="inline-flex items-center gap-2 rounded-full bg-noite/45 py-1.5 pl-2 pr-4 text-sm font-semibold text-white backdrop-blur-sm sm:text-base"
              >
                <IconePin className="h-4.5 w-4.5 text-amarelo" style={{ ["--pin-miolo" as string]: "#0B1220" }} />
                {lv.nome} <span className="font-medium text-white/70">{lv.local}</span>
              </motion.p>
            </AnimatePresence>
          </div>
        </div>
      )}

      {!video && total > 1 && (
        <div className="absolute inset-x-0 bottom-[4.5rem] z-10 sm:bottom-20">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 sm:px-8">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={atual}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.5 }}
                className="hidden sm:block"
                aria-live={pausado ? "polite" : "off"}
              >
                {s.href ? (
                  <Link href={s.href} className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-white">
                    <IconePin className="h-4.5 w-4.5 text-amarelo" style={{ ["--pin-miolo" as string]: "#0B1220" }} />
                    <span className="underline-offset-4 group-hover:underline">{s.titulo}</span>
                    <span className="text-white/60">· {s.local}</span>
                  </Link>
                ) : (
                  <span className="inline-flex items-center gap-2 text-sm font-semibold text-white/90">
                    <IconePin className="h-4.5 w-4.5 text-amarelo" style={{ ["--pin-miolo" as string]: "#0B1220" }} />
                    {s.titulo} <span className="text-white/60">· {s.local}</span>
                  </span>
                )}
              </motion.div>
            </AnimatePresence>

            <div className="ml-auto flex items-center gap-3">
              <ol className="flex items-center gap-1.5" aria-label="Escolher foto">
                {slides.map((sl, i) => (
                  <li key={sl.titulo + i}>
                    <button
                      type="button"
                      onClick={() => ir(i)}
                      aria-label={`Foto ${i + 1}: ${sl.titulo}`}
                      aria-current={i === atual}
                      className="relative block h-1 w-7 overflow-hidden rounded-full bg-white/30 sm:w-10"
                    >
                      {i === atual && (
                        <motion.span
                          key={`${atual}-${rodando}`}
                          className="absolute inset-0 origin-left rounded-full bg-amarelo"
                          initial={{ scaleX: rodando ? 0 : 1 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: rodando ? DURACAO / 1000 : 0, ease: "linear" }}
                        />
                      )}
                    </button>
                  </li>
                ))}
              </ol>
              <button
                type="button"
                onClick={() => setPausado((p) => !p)}
                aria-label={pausado ? "Continuar a troca de fotos" : "Pausar a troca de fotos"}
                className="grid h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition hover:bg-white/15"
              >
                {pausado ? (
                  <svg viewBox="0 0 24 24" className="ml-0.5 h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 5v14l12-7z" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" className="h-4 w-4" fill="currentColor" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" /></svg>
                )}
              </button>
              <button
                type="button"
                onClick={() => ir(atual - 1)}
                aria-label="Foto anterior"
                className="hidden h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition hover:bg-white/15 sm:grid"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
              </button>
              <button
                type="button"
                onClick={() => ir(atual + 1)}
                aria-label="Próxima foto"
                className="hidden h-10 w-10 place-items-center rounded-full border border-white/35 text-white transition hover:bg-white/15 sm:grid"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
