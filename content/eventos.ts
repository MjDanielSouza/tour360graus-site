import type { Evento } from "./types";

/**
 * FAIXA "AGORA EM CURITIBA"
 * Datas tiradas das matérias. `ate` (AAAA-MM-DD) faz o evento sumir sozinho depois do último dia.
 * Lista vazia (ou tudo vencido) = a faixa some da home.
 * `especial: true` usa a serifa dourada (Natal e eventos de gala).
 */
export const eventos: Evento[] = [
  {
    titulo: "Natal Disney no Parque Barigui",
    local: "Parque Barigui, Curitiba",
    data: "Até 23 de dezembro",
    ate: "2026-12-23",
    descricao: "Árvore de 35 metros, Praça da Neve e cinema ao ar livre gratuito.",
    especial: true,
    destino: "natal-disney-parque-barigui",
    capa: { src: "/images/destinos/natal-disney-parque-barigui.jpg", alt: "Árvore de Natal gigante no Parque Barigui" },
  },
  {
    titulo: "Show de Águas no Parque Tingui",
    local: "Parque Tingui, Curitiba",
    data: "Até 30 de dezembro, exceto às terças",
    ate: "2026-12-30",
    descricao: "Balé, teatro e jatos de água iluminados num palco flutuante. Entrada gratuita.",
    especial: true,
    destino: "show-de-aguas-parque-tingui",
    capa: { src: "/images/destinos/show-de-aguas-parque-tingui.jpg", alt: "Jatos de água iluminados no Parque Tingui" },
  },
  {
    titulo: "Rua Iluminada da Família Moletta",
    local: "Umbará, Curitiba",
    data: "Até 3 de janeiro de 2027",
    ate: "2027-01-03",
    descricao: "Mais de um milhão de luzes, castelo iluminado e árvore de 32 metros.",
    especial: true,
    destino: "rua-iluminada-familia-moletta",
    capa: { src: "/images/destinos/rua-iluminada-familia-moletta.jpg", alt: "Castelo iluminado na Rua Iluminada" },
  },
  {
    titulo: "Cirque du Soleil: Alegría",
    local: "Expotrade, Pinhais",
    data: "Até 13 de dezembro",
    ate: "2026-12-13",
    descricao: "54 artistas, música ao vivo e acrobacias de tirar o fôlego.",
    destino: "cirque-du-soleil-alegria",
    capa: { src: "/images/destinos/cirque-du-soleil-alegria.jpg", alt: "Tenda do Cirque du Soleil em Pinhais" },
  },
  {
    titulo: "Quebra-Nozes nas Ruínas de São Francisco",
    local: "Largo da Ordem, Curitiba",
    data: "1º a 11 de dezembro, às 20h",
    ate: "2026-12-11",
    descricao: "O balé de Natal ao ar livre, com Ana Botafogo. Entrada gratuita.",
    especial: true,
    destino: "quebra-nozes-ruinas-de-sao-francisco",
    capa: { src: "/images/destinos/quebra-nozes-ruinas-de-sao-francisco.jpg", alt: "Balé Quebra-Nozes nas Ruínas de São Francisco" },
  },
];
