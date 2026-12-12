import { site } from "@/content/site";

function numero() {
  const n = site.whatsapp.replace(/\D/g, "");
  return n.length >= 12 ? n : "";
}

/** Gera um link wa.me com a mensagem pré-preenchida. Sem número configurado, abre o seletor de contato. */
export function linkWhatsApp(mensagem: string) {
  const base = numero() ? `https://wa.me/${numero()}` : "https://wa.me/";
  return `${base}?text=${encodeURIComponent(mensagem)}`;
}

export function mensagemGeral() {
  return "Olá, Tour 360 Graus! Vim pelo site e queria uma dica de passeio. Podem me ajudar?";
}

export function mensagemVisitante({
  destino,
  pessoas,
  data,
}: {
  destino?: string;
  pessoas?: string;
  data?: string;
}) {
  const d = destino?.trim() || "Curitiba";
  const p = pessoas?.trim() || "[nº]";
  const dt = data?.trim() || "[data]";
  return `Olá, Tour 360 Graus! Vim pelo site e queria dicas de passeio em ${d}. Seremos ${p} pessoas, em ${dt}. Podem me ajudar?`;
}

export function mensagemNegocio({
  tipo,
  cidade,
  nome,
  negocio,
  whatsapp,
  mensagem,
}: {
  tipo?: string;
  cidade?: string;
  nome?: string;
  negocio?: string;
  whatsapp?: string;
  mensagem?: string;
}) {
  const linhas = [
    `Olá! Tenho um ${tipo?.trim() || "negócio"} em ${cidade?.trim() || "[cidade]"} e gostaria de saber como divulgar com a Tour 360 Graus.`,
  ];
  if (nome || negocio) linhas.push("", `Sou ${nome?.trim() || ""}${negocio ? `, do ${negocio.trim()}` : ""}.`);
  if (whatsapp) linhas.push(`Meu WhatsApp: ${whatsapp.trim()}`);
  if (mensagem) linhas.push("", mensagem.trim());
  return linhas.join("\n");
}
