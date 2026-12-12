/**
 * Rastreamento de cliques. Hoje não envia nada.
 * Para ligar o GA4 ou o Meta Pixel, adicione o script no app/layout.tsx e descomente abaixo.
 *
 * Eventos usados no site:
 *   whatsapp_click   { origem, contexto }
 *   cta_click        { origem, destino }
 *   reel_open        { titulo }
 *   tour360_open     { titulo }
 *   filtro_destinos  { regiao, categoria }
 *   form_negocio     { tipo, cidade }
 */
export type TrackParams = Record<string, string | number | undefined>;

export function track(evento: string, params: TrackParams = {}) {
  if (typeof window === "undefined") return;
  // GA4:
  // window.gtag?.("event", evento, params);
  // Meta Pixel:
  // window.fbq?.("trackCustom", evento, params);
  if (process.env.NODE_ENV === "development") {
    console.debug("[track]", evento, params);
  }
}
