"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useId, useState } from "react";
import type { Pergunta } from "@/content/types";
import { IconeMais } from "../Icones";

/** Acordeão acessível: botões com aria-expanded/aria-controls, navegável por Tab, Enter e Espaço. */
export function Faq({ perguntas }: { perguntas: Pergunta[] }) {
  const id = useId();
  const [aberta, setAberta] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby={`${id}-titulo`} className="bg-white py-20 text-tinta sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
        <div>
          <h2 id={`${id}-titulo`} className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            Perguntas frequentes
          </h2>
          <p className="mt-4 max-w-sm text-lg text-tinta-suave">Não achou a sua? Manda no WhatsApp que eu respondo.</p>
        </div>
        <ul className="divide-y divide-tinta/10 border-y border-tinta/10">
          {perguntas.map((p, i) => {
            const aberto = aberta === i;
            return (
              <li key={p.pergunta}>
                <h3>
                  <button
                    type="button"
                    id={`${id}-b${i}`}
                    aria-expanded={aberto}
                    aria-controls={`${id}-p${i}`}
                    onClick={() => setAberta(aberto ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-bold sm:text-xl"
                  >
                    {p.pergunta}
                    <motion.span animate={{ rotate: aberto ? 45 : 0 }} className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-nevoa">
                      <IconeMais className="h-5 w-5" />
                    </motion.span>
                  </button>
                </h3>
                <AnimatePresence initial={false}>
                  {aberto && (
                    <motion.div
                      id={`${id}-p${i}`}
                      role="region"
                      aria-labelledby={`${id}-b${i}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="max-w-[62ch] pb-6 pr-12 leading-relaxed text-tinta-suave">{p.resposta}</p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
