"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { useMovimentoReduzido } from "@/lib/hooks";

/**
 * Imagem que se abre ao entrar na tela (recorte que cresce) e desliza um pouco dentro da moldura ao rolar.
 * O pai define o tamanho; os filhos (Foto) preenchem.
 */
export function RevelarImagem({
  children,
  sobre,
  className = "",
  raio = "1.75rem",
}: {
  children: ReactNode;
  /** Camada fixa por cima da foto (degradê, título): não se mexe com o parallax. */
  sobre?: ReactNode;
  className?: string;
  raio?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduzido = useMovimentoReduzido();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-7%", "7%"]);

  return (
    <motion.div
      ref={ref}
      className={`relative overflow-hidden ${className}`}
      style={{ borderRadius: raio }}
      initial={reduzido ? false : { clipPath: `inset(14% 10% 14% 10% round ${raio})` }}
      whileInView={{ clipPath: `inset(0% 0% 0% 0% round ${raio})` }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
    >
      <motion.div className="absolute -inset-y-[8%] inset-x-0" style={reduzido ? undefined : { y }}>
        {children}
      </motion.div>
      {sobre}
    </motion.div>
  );
}

/** Trilho horizontal com setas (estilo newzealand.com). Rola com o dedo/trackpad e por botões. */
export function Trilho({ children, rotulo, escuro = false }: { children: ReactNode; rotulo: string; escuro?: boolean }) {
  const ref = useRef<HTMLUListElement>(null);
  const mover = (dir: number) => {
    const el = ref.current;
    if (!el) return;
    const item = el.querySelector("li");
    const passo = item ? item.getBoundingClientRect().width + 20 : el.clientWidth * 0.8;
    el.scrollBy({ left: dir * passo, behavior: "smooth" });
  };
  const botao = `grid h-12 w-12 place-items-center rounded-full border-2 transition ${
    escuro ? "border-white/30 text-white hover:border-white hover:bg-white/10" : "border-tinta/20 text-tinta hover:border-tinta hover:bg-tinta/5"
  }`;
  return (
    <div>
      <ul ref={ref} aria-label={rotulo} className="rolagem-x flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-5 px-5 pb-4 sm:scroll-px-8 sm:px-8 lg:scroll-px-[max(2rem,calc((100vw-80rem)/2+2rem))] lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
        {children}
      </ul>
      <div className="mx-auto mt-6 flex max-w-7xl justify-end gap-3 px-5 sm:px-8">
        <button type="button" onClick={() => mover(-1)} aria-label="Voltar" className={botao}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
        </button>
        <button type="button" onClick={() => mover(1)} aria-label="Avançar" className={botao}>
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
        </button>
      </div>
    </div>
  );
}

/**
 * Seção "presa" na tela: enquanto a página desce, a faixa de cartões anda para o lado.
 * Só em telas grandes e sem "reduzir movimento"; no celular vira um trilho comum com rolagem lateral.
 */
export function RolagemLateral({ cabecalho, children, className = "" }: { cabecalho: ReactNode; children: ReactNode; className?: string }) {
  const secao = useRef<HTMLElement>(null);
  const faixa = useRef<HTMLDivElement>(null);
  const [distancia, setDistancia] = useState(0);
  const { scrollYProgress } = useScroll({ target: secao, offset: ["start start", "end end"] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -distancia]);

  useEffect(() => {
    const el = faixa.current;
    if (!el) return;
    const medir = () => {
      const ativo = window.matchMedia("(min-width: 1024px)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      setDistancia(ativo ? Math.max(0, el.scrollWidth - window.innerWidth) : 0);
    };
    const ro = new ResizeObserver(medir);
    ro.observe(el);
    window.addEventListener("resize", medir);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", medir);
    };
  }, []);

  const preso = distancia > 0;
  return (
    <section ref={secao} className={`relative ${className}`} style={preso ? { height: `calc(100vh + ${distancia}px)` } : undefined}>
      <div className={preso ? "sticky top-0 flex h-screen flex-col justify-center overflow-hidden" : "py-20 sm:py-28"}>
        {cabecalho}
        <div className={preso ? "mt-10" : "rolagem-x mt-10 overflow-x-auto pb-4"}>
          <motion.div ref={faixa} style={preso ? { x } : undefined} className="flex w-max gap-5 px-5 sm:px-8 lg:px-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            {children}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
