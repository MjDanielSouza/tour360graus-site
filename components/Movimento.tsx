"use client";

import { MotionConfig, motion, type HTMLMotionProps } from "framer-motion";
import type { ReactNode } from "react";

/** Envolve o site: respeita prefers-reduced-motion em todas as animações do Framer Motion. */
export function ProvedorMovimento({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Revela o conteúdo uma vez, ao entrar na tela. Usado com parcimônia: títulos de seção e grupos. */
export function Revelar({
  children,
  atraso = 0,
  className,
  ...resto
}: { children: ReactNode; atraso?: number } & HTMLMotionProps<"div">) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, delay: atraso, ease: [0.22, 1, 0.36, 1] }}
      className={className}
      {...resto}
    >
      {children}
    </motion.div>
  );
}
