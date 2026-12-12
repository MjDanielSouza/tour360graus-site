"use client";

import Lenis from "lenis";
import { motion, useScroll, useSpring } from "framer-motion";
import { useEffect } from "react";

/**
 * Rolagem com inércia (Lenis), como nos sites de referência. Desliga sozinha com "reduzir movimento".
 * Para um bloco que precisa da rolagem nativa (diálogo, lista longa), use o atributo data-lenis-prevent.
 */
export function RolagemSuave() {
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -80 } });
    let id = 0;
    const quadro = (t: number) => {
      lenis.raf(t);
      id = requestAnimationFrame(quadro);
    };
    id = requestAnimationFrame(quadro);
    return () => {
      cancelAnimationFrame(id);
      lenis.destroy();
    };
  }, []);
  return null;
}

/** Linha laranja no topo que enche conforme a página é lida. */
export function BarraProgresso() {
  const { scrollYProgress } = useScroll();
  const escala = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: escala }}
      className="fixed inset-x-0 top-0 z-[70] h-[3px] origin-left bg-gradient-to-r from-laranja via-amarelo to-verde"
    />
  );
}
