"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useRolou } from "@/lib/hooks";
import { Logo } from "./Logo";
import { IconeFechar, IconeMenu, IconeWhatsApp } from "./Icones";
import { abrirPlanejador } from "./WhatsApp";

const menu = [
  { href: "/destinos/", rotulo: "Destinos" },
  { href: "/roteiros/", rotulo: "Roteiros" },
  { href: "/materias/", rotulo: "Matérias" },
  { href: "/para-negocios/", rotulo: "Para negócios" },
  { href: "/#sobre", rotulo: "Sobre" },
  { href: "/#faq", rotulo: "FAQ" },
];

export function Header() {
  const rolou = useRolou(40);
  const [aberto, setAberto] = useState(false);
  const caminho = usePathname();
  // fecha o menu ao trocar de página (ajuste durante a renderização, sem efeito)
  const [caminhoAnterior, setCaminhoAnterior] = useState(caminho);
  if (caminho !== caminhoAnterior) {
    setCaminhoAnterior(caminho);
    setAberto(false);
  }

  useEffect(() => {
    if (!aberto) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setAberto(false);
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, [aberto]);

  const solido = rolou || aberto;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${
        solido ? "bg-noite/92 shadow-[0_1px_0_rgb(255_255_255/0.08)] backdrop-blur-md" : "bg-gradient-to-b from-noite/70 to-transparent"
      }`}
    >
      <a
        href="#conteudo"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-amarelo focus:px-4 focus:py-2 focus:font-bold focus:text-tinta"
      >
        Pular para o conteúdo
      </a>
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
        <Link href="/" aria-label="Tour 360 Graus, página inicial" className="rounded-lg">
          <Logo />
        </Link>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {menu.map((m) => {
              const ativo = m.href.startsWith("/") && !m.href.includes("#") && caminho.startsWith(m.href.replace(/\/$/, ""));
              return (
                <li key={m.href}>
                  <Link
                    href={m.href}
                    aria-current={ativo ? "page" : undefined}
                    className={`rounded-full px-4 py-2 text-[0.95rem] font-semibold transition hover:bg-white/10 ${
                      ativo ? "text-amarelo" : "text-white/90"
                    }`}
                  >
                    {m.rotulo}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => abrirPlanejador(undefined, "header")}
            className="hidden items-center gap-2 rounded-full bg-verde-escuro px-5 py-2.5 text-sm font-bold text-white transition hover:bg-verde sm:flex"
          >
            <IconeWhatsApp className="h-4.5 w-4.5" />
            WhatsApp
          </button>
          <button
            type="button"
            onClick={() => setAberto((v) => !v)}
            aria-expanded={aberto}
            aria-controls="menu-movel"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            className="grid h-11 w-11 place-items-center rounded-full text-white hover:bg-white/10 lg:hidden"
          >
            {aberto ? <IconeFechar className="h-6 w-6" /> : <IconeMenu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {aberto && (
          <motion.nav
            id="menu-movel"
            aria-label="Menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/10 lg:hidden"
          >
            <ul className="grid gap-1 px-5 pb-6 pt-3">
              {menu.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} onClick={() => setAberto(false)} className="block rounded-2xl px-4 py-3.5 font-display text-2xl font-bold hover:bg-white/5">
                    {m.rotulo}
                  </Link>
                </li>
              ))}
              <li className="mt-3">
                <button
                  type="button"
                  onClick={() => {
                    setAberto(false);
                    abrirPlanejador(undefined, "menu-movel");
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-verde-escuro px-6 py-4 font-bold text-white"
                >
                  <IconeWhatsApp className="h-5 w-5" />
                  Planejar meu passeio no WhatsApp
                </button>
              </li>
            </ul>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
