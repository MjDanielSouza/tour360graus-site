"use client";

import { useId, useState } from "react";
import { tiposNegocio } from "@/content/site";
import { track } from "@/lib/track";
import { linkWhatsApp, mensagemNegocio } from "@/lib/whatsapp";
import { IconeWhatsApp } from "../Icones";

const campo =
  "w-full rounded-xl border border-tinta/15 bg-white px-4 py-3 text-tinta outline-none transition placeholder:text-tinta-suave/70 focus:border-laranja focus:ring-2 focus:ring-laranja/20";

/** Formulário de parceria: não envia nada para servidor, só monta a mensagem e abre o WhatsApp. */
export function FormNegocio() {
  const id = useId();
  const [dados, setDados] = useState({ nome: "", negocio: "", tipo: "", cidade: "", whatsapp: "", mensagem: "" });
  const [erro, setErro] = useState("");
  const set = (k: keyof typeof dados) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setDados((d) => ({ ...d, [k]: e.target.value }));

  return (
    <form
      noValidate
      onSubmit={(e) => {
        e.preventDefault();
        if (!dados.nome.trim() || !dados.negocio.trim() || !dados.cidade.trim()) {
          setErro("Preencha seu nome, o nome do negócio e a cidade para eu entender quem você é.");
          return;
        }
        setErro("");
        track("form_negocio", { tipo: dados.tipo, cidade: dados.cidade });
        track("whatsapp_click", { origem: "form-negocio", contexto: dados.tipo || "negocio" });
        window.open(linkWhatsApp(mensagemNegocio({ ...dados, tipo: dados.tipo.toLowerCase() })), "_blank", "noopener,noreferrer");
      }}
      className="grid gap-4 rounded-[2rem] bg-nevoa p-6 sm:grid-cols-2 sm:p-8"
      aria-describedby={erro ? `${id}-erro` : undefined}
    >
      <label className="grid gap-1.5 text-sm font-semibold text-tinta">
        Seu nome
        <input className={campo} value={dados.nome} onChange={set("nome")} autoComplete="name" required aria-invalid={Boolean(erro) && !dados.nome.trim()} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-tinta">
        Nome do negócio
        <input className={campo} value={dados.negocio} onChange={set("negocio")} autoComplete="organization" required aria-invalid={Boolean(erro) && !dados.negocio.trim()} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-tinta">
        Tipo de negócio
        <select className={campo} value={dados.tipo} onChange={set("tipo")}>
          <option value="">Escolha</option>
          {tiposNegocio.map((t) => (
            <option key={t}>{t}</option>
          ))}
        </select>
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-tinta">
        Cidade
        <input className={campo} value={dados.cidade} onChange={set("cidade")} placeholder="Ex.: Curitiba" autoComplete="address-level2" required aria-invalid={Boolean(erro) && !dados.cidade.trim()} />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-tinta sm:col-span-2">
        Seu WhatsApp
        <input className={campo} value={dados.whatsapp} onChange={set("whatsapp")} type="tel" inputMode="tel" autoComplete="tel" placeholder="(41) 90000-0000" />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold text-tinta sm:col-span-2">
        Conte um pouco sobre o espaço
        <textarea className={`${campo} min-h-28`} value={dados.mensagem} onChange={set("mensagem")} placeholder="O que tem de especial, o que você gostaria de mostrar, se tem alguma data em mente." />
      </label>
      {erro && (
        <p id={`${id}-erro`} role="alert" className="rounded-xl bg-laranja/10 px-4 py-3 text-sm font-semibold text-laranja-escuro sm:col-span-2">
          {erro}
        </p>
      )}
      <div className="flex flex-col gap-3 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-tinta-suave">A mensagem abre pronta no WhatsApp. Nada fica salvo no site.</p>
        <button type="submit" className="inline-flex items-center justify-center gap-2 rounded-full bg-verde-escuro px-7 py-3.5 font-bold text-white transition hover:bg-verde">
          <IconeWhatsApp className="h-5 w-5" />
          Enviar pelo WhatsApp
        </button>
      </div>
    </form>
  );
}
