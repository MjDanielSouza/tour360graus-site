"use client";

import { useSyncExternalStore } from "react";

/** true se o usuário pediu menos movimento no sistema. No servidor, assume false. */
export function useMovimentoReduzido() {
  return useSyncExternalStore(
    (aviso) => {
      const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
      mq.addEventListener("change", aviso);
      return () => mq.removeEventListener("change", aviso);
    },
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    () => false,
  );
}

/** Data de hoje em Curitiba (AAAA-MM-DD). No servidor/build devolve null. */
export function useHojeCuritiba() {
  return useSyncExternalStore(
    () => () => {},
    () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Sao_Paulo" }).format(new Date()),
    () => null,
  );
}

/** true depois que a página rolou além de `limite` px. */
export function useRolou(limite = 40) {
  return useSyncExternalStore(
    (aviso) => {
      window.addEventListener("scroll", aviso, { passive: true });
      return () => window.removeEventListener("scroll", aviso);
    },
    () => window.scrollY > limite,
    () => false,
  );
}

const semInscricao = () => () => {};
/** Lê um parâmetro da URL (?tipo=...) no navegador; no servidor/build devolve null. */
export function useParametroUrl(nome: string): string | null {
  return useSyncExternalStore(
    semInscricao,
    () => new URLSearchParams(window.location.search).get(nome),
    () => null,
  );
}
