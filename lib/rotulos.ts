import type { Categoria, Regiao } from "@/content/types";

export const rotuloRegiao: Record<Regiao, string> = {
  curitiba: "Curitiba",
  "regiao-metropolitana": "Região metropolitana",
  brasil: "Brasil",
  mundo: "Mundo",
};

export const rotuloCategoria: Record<Categoria, string> = {
  gastronomia: "Gastronomia",
  natureza: "Natureza",
  historia: "História",
  eventos: "Eventos",
  aventura: "Aventura",
};

/** Gradientes dos placeholders, um por categoria, todos dentro da paleta da marca. */
export const gradienteCategoria: Record<Categoria, string> = {
  gastronomia: "from-[#F26B1D] via-[#C2410C] to-[#3B1206]",
  natureza: "from-[#2E9E4F] via-[#1C6B36] to-[#0B2414]",
  historia: "from-[#FFC928] via-[#B7791F] to-[#3A2405]",
  eventos: "from-[#7C3AED] via-[#3B1E7A] to-[#0B1220]",
  aventura: "from-[#0EA5E9] via-[#0F5C8A] to-[#0B1220]",
};

export function mapsUrl(busca: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(busca)}`;
}
