"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { destinos } from "@/content/destinos";
import { track } from "@/lib/track";
import { linkWhatsApp, mensagemGeral, mensagemVisitante } from "@/lib/whatsapp";
import { IconeFechar, IconeWhatsApp } from "./Icones";

const EVENTO = "tour360:planejar";

/** Abre o planejador de passeio de qualquer lugar do site. */
export function abrirPlanejador(destino?: string, origem = "desconhecida") {
  track("cta_click", { origem, destino: "planejador" });
  window.dispatchEvent(new CustomEvent(EVENTO, { detail: { destino } }));
}

export function BotaoPlanejar({
  destino,
  origem,
  children = "Planejar meu passeio no WhatsApp",
  className = "",
}: {
  destino?: string;
  origem: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" onClick={() => abrirPlanejador(destino, origem)} className={className}>
      {children}
    </button>
  );
}

/** Link direto para o WhatsApp com mensagem pronta. */
export function LinkWhatsApp({
  mensagem = mensagemGeral(),
  origem,
  children,
  className = "",
  ...resto
}: {
  mensagem?: string;
  origem: string;
  children: ReactNode;
  className?: string;
  "aria-label"?: string;
}) {
  return (
    <a
      href={linkWhatsApp(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => track("whatsapp_click", { origem, contexto: "direto" })}
      className={className}
      {...resto}
    >
      {children}
    </a>
  );
}

/** Janela do planejador (montada uma vez no layout). Usa <dialog> nativo: foco preso e Esc fecham sozinhos. */
export function Planejador() {
  const ref = useRef<HTMLDialogElement>(null);
  const id = useId();
  const [destino, setDestino] = useState("");
  const [pessoas, setPessoas] = useState("2");
  const [data, setData] = useState("");

  useEffect(() => {
    const abrir = (e: Event) => {
      const slug = (e as CustomEvent<{ destino?: string }>).detail?.destino;
      const nome = destinos.find((d) => d.slug === slug)?.nome;
      setDestino(nome ?? slug ?? "");
      ref.current?.showModal();
    };
    window.addEventListener(EVENTO, abrir);
    return () => window.removeEventListener(EVENTO, abrir);
  }, []);

  const dataBonita = data
    ? new Date(`${data}T12:00:00`).toLocaleDateString("pt-BR", { day: "numeric", month: "long" })
    : "";
  const mensagem = mensagemVisitante({ destino, pessoas, data: dataBonita });

  return (
    <dialog
      ref={ref}
      aria-labelledby={`${id}-titulo`}
      className="m-auto w-[min(100%-2rem,28rem)] rounded-3xl bg-white p-0 text-tinta shadow-elevada"
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <form
        method="dialog"
        className="grid gap-5 p-6 sm:p-8"
        onSubmit={() => {
          track("whatsapp_click", { origem: "planejador", contexto: destino || "geral" });
          window.open(linkWhatsApp(mensagem), "_blank", "noopener,noreferrer");
        }}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={`${id}-titulo`} className="font-display text-2xl font-extrabold leading-tight">
              Vamos planejar seu passeio
            </h2>
            <p className="mt-1 text-sm text-tinta-suave">Preencha o que souber. A mensagem abre pronta no WhatsApp.</p>
          </div>
          <button
            type="button"
            onClick={() => ref.current?.close()}
            className="-m-2 rounded-full p-2 text-tinta-suave hover:bg-nevoa hover:text-tinta"
            aria-label="Fechar"
          >
            <IconeFechar className="h-5 w-5" />
          </button>
        </div>

        <label className="grid gap-1.5 text-sm font-semibold">
          Para onde?
          <input
            list={`${id}-destinos`}
            value={destino}
            onChange={(e) => setDestino(e.target.value)}
            placeholder="Ex.: Curitiba, Witmarsum, São Paulo"
            className="rounded-xl border border-tinta/15 bg-nevoa px-4 py-3 font-normal outline-none focus:border-laranja"
          />
          <datalist id={`${id}-destinos`}>
            {destinos.map((d) => (
              <option key={d.slug} value={d.nome} />
            ))}
          </datalist>
        </label>

        <div className="grid grid-cols-2 gap-4">
          <label className="grid gap-1.5 text-sm font-semibold">
            Quantas pessoas?
            <input
              type="number"
              min={1}
              max={50}
              inputMode="numeric"
              value={pessoas}
              onChange={(e) => setPessoas(e.target.value)}
              className="rounded-xl border border-tinta/15 bg-nevoa px-4 py-3 font-normal outline-none focus:border-laranja"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-semibold">
            Quando?
            <input
              type="date"
              value={data}
              onChange={(e) => setData(e.target.value)}
              className="rounded-xl border border-tinta/15 bg-nevoa px-4 py-3 font-normal outline-none focus:border-laranja"
            />
          </label>
        </div>

        <p className="rounded-2xl bg-nevoa p-4 text-sm leading-relaxed text-tinta-suave">
          <span className="sr-only">Prévia da mensagem: </span>“{mensagem}”
        </p>

        <button
          type="submit"
          className="flex items-center justify-center gap-2 rounded-full bg-verde-escuro px-6 py-3.5 font-bold text-white transition hover:bg-verde"
        >
          <IconeWhatsApp className="h-5 w-5" />
          Abrir no WhatsApp
        </button>
      </form>
    </dialog>
  );
}

/** Botão flutuante, presente em todas as páginas. */
export function WhatsAppFlutuante() {
  return (
    <button
      type="button"
      onClick={() => abrirPlanejador(undefined, "flutuante")}
      aria-label="Falar com a Tour 360 Graus no WhatsApp"
      className="fixed bottom-5 right-5 z-40 grid h-14 w-14 place-items-center rounded-full bg-verde-escuro text-white shadow-elevada ring-4 ring-white/10 transition hover:-translate-y-0.5 hover:bg-verde sm:bottom-6 sm:right-6"
    >
      <IconeWhatsApp className="h-7 w-7" />
    </button>
  );
}
