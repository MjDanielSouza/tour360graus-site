/**
 * Configuração geral do site. Edite aqui: contato, redes, textos da home e mídia da hero.
 */

export const site = {
  nome: "Tour 360 Graus",
  url: "https://tour360graus.com",
  descricao:
    "Dicas reais de Curitiba, da região metropolitana e do mundo, em vídeos curtos e roteiros prontos para você sair de casa.",
  lema: "Vem turistar com a gente",
  cidadeBase: "Curitiba, PR",

  /**
   * WhatsApp com DDI + DDD + número, só dígitos. Ex.: "5541999999999".
   * Enquanto estiver vazio, os botões abrem o WhatsApp para a pessoa escolher o contato.
   */
  whatsapp: "554185190327",

  /** E-mail de contato. Vazio = não aparece no site. */
  email: "",

  instagram: {
    usuario: "tour_360graus",
    url: "https://www.instagram.com/tour_360graus/",
  },

  /** Quem apresenta. Usado em "Quem somos" e nos dados estruturados. */
  criadora: {
    nome: "Milena Beduschi",
    instagram: "https://www.instagram.com/beduschimilena/",
    /** Foto em /public/images/sobre/milena.jpg. Vazio = placeholder. */
    foto: "/images/sobre/milena.jpg",
  },

  /**
   * Logo. Vazio = usa a marca em SVG (globo com mala) desenhada no código.
   * Para usar o arquivo oficial: salve em /public/images/logo.png e coloque "/images/logo.png".
   */
  logo: "",

  /** Fotos que passam no topo da home, na ordem (slugs de content/destinos.ts). Só entram as que têm foto. */
  heroDestaques: [
    "natal-disney-parque-barigui",
    "lavandario-vale-dos-sonhos",
    "theatro-municipal-de-sao-paulo",
    "show-de-aguas-parque-tingui",
    "confeitaria-kliewer",
    "farol-santander",
  ],
  /**
   * Mídia de fundo da hero. Com vídeo, ele toca mudo em loop.
   * Sem vídeo, a hero passa as fotos de heroDestaques em dissolve.
   */
  heroVideo: {
    // Compilado de 6 cartões-postais Envato (licença "tour360graus.com - Site"), montado por `npm run montar-hero`;
    // os nomes que aparecem na tela vêm de content/hero-lugares.json (gerado junto)
    mp4: "/videos/hero.mp4",
    webm: "/videos/hero.webm",
    poster: "/videos/hero.jpg",
  },

  /** Imagem de compartilhamento (Open Graph), 1200x630, em /public. Troque por uma foto quando houver. */
  ogImage: "/og.png",
} as const;

export const textosHome = {
  heroTitulo: "Seu próximo destino começa aqui.",
  heroSubtitulo:
    "Dicas reais de Curitiba, da região metropolitana e do mundo, em vídeos curtos e roteiros prontos para você sair de casa.",

  sobre: {
    titulo: "Oi, eu sou a Milena.",
    // TEXTO A REVISAR pela Milena: confira se a história está do jeito que ela conta.
    paragrafos: [
      "Eu sou a Milena Beduschi e apresento o Tour 360 Graus. Minha base é Curitiba, e daqui eu saio para descobrir cafés, confeitarias, parques, eventos de Natal, colônias do interior e viagens pelo Brasil e pelo mundo.",
      "Eu vou, experimento e te apresento o lugar em um vídeo curto: o que tem lá, o que vale pedir, a curiosidade que quase ninguém conta e as informações práticas para você sair de casa sabendo o que esperar.",
    ],
    bastidores: [
      "Cada matéria é gravada no próprio lugar, por mim.",
      "O roteiro junta a experiência com a história e as curiosidades do lugar.",
      "Endereço e informações práticas vão na legenda, para você salvar e usar.",
    ],
    proposta360:
      "360 graus é olhar o passeio por inteiro: o lugar, a comida, a história, o caminho até lá e o que fazer por perto. É assim que eu gosto de turistar.",
  },
};

/** Formatos oferecidos para negócios. Sem preços: o orçamento é pelo WhatsApp. */
export const formatosParceria = [
  {
    titulo: "Reel no feed",
    texto: "Vídeo vertical gravado no seu espaço, com roteiro, edição e legenda. Fica no perfil e pode ser impulsionado.",
    icone: "reel",
  },
  {
    titulo: "Stories",
    texto: "Sequência mostrando a experiência em tempo real, com link, localização e chamada para o seu contato.",
    icone: "stories",
  },
  {
    titulo: "Cobertura de evento",
    texto: "Presença no dia do evento, com stories ao vivo e um Reel de resumo depois.",
    icone: "evento",
  },
] as const;

export const beneficiosParceria = [
  {
    titulo: "Público daqui",
    texto: "Quem assiste mora em Curitiba e região ou está planejando vir. Gente procurando onde ir no próximo fim de semana.",
  },
  {
    titulo: "Conteúdo com cara de dica",
    texto: "Nada de propaganda engessada. Eu mostro a experiência como ela é, que é o que faz a pessoa sair de casa.",
  },
  {
    titulo: "Informação prática",
    texto: "Endereço, como chegar e o que vale a pena pedir. O vídeo responde a dúvida antes de a pessoa precisar perguntar.",
  },
  {
    titulo: "Vídeo que fica",
    texto: "O Reel continua no perfil e no site, então segue sendo encontrado muito depois da publicação.",
  },
] as const;

export const tiposNegocio = [
  // Entram na frase "Tenho um ___ em {cidade}", por isso todos no masculino.
  "Restaurante ou café",
  "Espaço de day-use ou chácara",
  "Hotel, pousada ou estância",
  "Parque ou atração",
  "Evento",
  "Comércio ou outro negócio",
] as const;
