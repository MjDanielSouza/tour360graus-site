/**
 * Tipos do conteúdo do site.
 * Tudo que aparece no site sai de /content. Para migrar para um CMS no futuro,
 * basta fazer o CMS devolver objetos com estes mesmos formatos.
 */

export type Regiao = "curitiba" | "regiao-metropolitana" | "brasil" | "mundo";

export type Categoria = "gastronomia" | "natureza" | "historia" | "eventos" | "aventura";

/** Foto ou vídeo. Sem `src`, o site mostra um placeholder com gradiente e ícone. */
export type Midia = {
  /** Caminho a partir de /public, ex.: "/images/destinos/mercado-municipal.jpg" */
  src?: string;
  alt: string;
};

export type Video = {
  /** Caminho a partir de /public, ex.: "/videos/hero.mp4" */
  mp4?: string;
  webm?: string;
  /** Imagem de capa enquanto o vídeo carrega */
  poster?: string;
  formato: "vertical" | "horizontal";
  alt: string;
};

/**
 * Bloco 360°. Só aparece se existir.
 * - iframe: link de incorporação do Kuula, Matterport, Google Street View ou YouTube 360.
 * - equirretangular: foto 360° (proporção 2:1) em /public.
 */
export type Tour360 =
  | { tipo: "iframe"; src: string; titulo: string; capa?: string }
  | { tipo: "equirretangular"; imagem: string; titulo: string; capa?: string };

export type Destino = {
  slug: string;
  nome: string;
  cidade: string;
  /** Linha curta exibida no card, em primeira pessoa */
  chamada: string;
  regiao: Regiao;
  categorias: Categoria[];
  /** Resumo em primeira pessoa, 2 ou 3 parágrafos */
  resumo: string[];
  /** Endereço como deve aparecer no site */
  endereco: string;
  /** Texto usado na busca do Google Maps */
  mapa: string;
  dicas: string[];
  /** Destaques do lugar (lista curta, vinda da matéria) */
  destaques?: string[];
  /** @ do lugar no Instagram, sem o @ */
  instagram?: string;
  /** Site oficial ou página de ingressos */
  site?: string;
  /** Para eventos: texto do período, ex.: "Até 23 de dezembro de 2026" */
  periodo?: string;
  /** Pasta da matéria em 02_CONTEUDOS que originou o texto */
  materia?: string;
  /** Foto horizontal/4:5 do lugar. Se o arquivo não existir em /public, vira placeholder. */
  capa: Midia;
  /** Capa vertical 9:16 do Reel (usada na vitrine de vídeos) */
  capaReel?: string;
  /** Link do Reel no Instagram, ex.: https://www.instagram.com/reel/XXXX/ */
  reel?: string;
  /** Vídeo local opcional (9:16 ou 16:9) */
  video?: Video;
  tour360?: Tour360;
  /** true = texto de exemplo, precisa ser revisado antes de publicar */
  exemplo?: boolean;
};

export type Evento = {
  titulo: string;
  local: string;
  /** Texto livre, ex.: "6 a 23 de dezembro" */
  data: string;
  /** Último dia (AAAA-MM-DD). Depois dessa data o evento some da faixa sozinho. */
  ate?: string;
  descricao: string;
  /** Destaque de Natal/evento especial: usa a serifa dourada */
  especial?: boolean;
  /** Página de destino relacionada, se houver */
  destino?: string;
  link?: string;
  capa: Midia;
  exemplo?: boolean;
};

export type ParadaRoteiro = {
  momento: string;
  titulo: string;
  texto: string;
  destino?: string;
};

export type Roteiro = {
  slug: string;
  titulo: string;
  subtitulo: string;
  duracao: string;
  paraQuem: string;
  paradas: ParadaRoteiro[];
  especial?: boolean;
  exemplo?: boolean;
};

export type Parceiro = {
  nome: string;
  instagram?: string;
  cidade?: string;
  /** Logo em /public/images/parceiros/ */
  logo?: string;
  site?: string;
};

export type Depoimento = {
  texto: string;
  autor: string;
  /** Ex.: "Dona do Restaurante X, Curitiba" */
  contexto: string;
  foto?: string;
};

export type Pergunta = {
  pergunta: string;
  resposta: string;
};

export type Reel = {
  titulo: string;
  /** Link do Reel no Instagram. Sem link, o card leva para o perfil. */
  url?: string;
  /** Vídeo local opcional para tocar mudo no card */
  video?: Video;
  capa: Midia;
  destino?: string;
};
