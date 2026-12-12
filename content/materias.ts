import type { Regiao } from "./types";

/**
 * MATÉRIAS EM FOTOS — escritas a partir dos carrosséis publicados/aprovados.
 * As fotos são as mesmas do carrossel (sem o texto por cima), geradas por `npm run importar-materias`
 * em /public/images/materias/<slug>/NN.jpg (NN = número do slide no carrossel).
 * Sem vídeo aqui: vídeo só no topo do site e como link de Reel publicado.
 */
export type BlocoMateria = {
  /** número do slide do carrossel cuja foto ilustra o bloco */
  foto: number;
  alt: string;
  titulo: string;
  texto: string;
  /** destino com página própria no site */
  destino?: string;
  numero?: number;
};

export type Materia = {
  slug: string;
  /** pasta do conteúdo de origem (carrossel) */
  carrossel: string;
  titulo: string;
  chamada: string;
  local: string;
  regiao: Regiao;
  /** foto da capa (número do slide) */
  capa: number;
  abertura: string[];
  blocos: BlocoMateria[];
  fecho: string;
  instagram?: string;
};

export const materias: Materia[] = [
  {
    slug: "witmarsum-em-um-dia",
    carrossel: "022 CARROSSEL WITMARSUM",
    titulo: "Witmarsum em um dia",
    chamada: "Lavanda, mini fazenda e café colonial na colônia menonita pertinho de Curitiba.",
    local: "Palmeira, PR",
    regiao: "regiao-metropolitana",
    capa: 1,
    abertura: [
      "A Colônia Witmarsum, em Palmeira, é daqueles passeios que cabem num dia e deixam vontade de voltar.",
      "Montei o roteiro em três paradas: os campos de lavanda, a mini fazenda e uma mesa de café colonial com sabor de tradição alemã.",
    ],
    blocos: [
      {
        foto: 2,
        numero: 1,
        destino: "lavandario-vale-dos-sonhos",
        alt: "Campo de lavanda do Lavandário Vale dos Sonhos",
        titulo: "Lavandário Vale dos Sonhos",
        texto: "Um lugar para desacelerar e se encantar. É a primeira parada para chegar com calma e aproveitar a luz da manhã.",
      },
      {
        foto: 3,
        destino: "lavandario-vale-dos-sonhos",
        alt: "Jardins floridos do Lavandário",
        titulo: "Jardins floridos",
        texto: "Paisagens lindas para fotografar, com caminhos entre as flores.",
      },
      {
        foto: 8,
        destino: "lavandario-vale-dos-sonhos",
        alt: "Fileiras de lavanda",
        titulo: "Campos de lavanda",
        texto: "As fileiras roxas são o cartão-postal do lugar. E ainda tem sorvete de lavanda!",
      },
      {
        foto: 4,
        numero: 2,
        alt: "Animais na mini fazenda Witmarzoo",
        titulo: "Witmarzoo",
        texto: "Uma mini fazenda para ver os animais bem de perto. Os pequenos vão amar: é passeio para fazer em família.",
      },
      {
        foto: 5,
        numero: 3,
        destino: "confeitaria-kliewer",
        alt: "Fachada da Confeitaria Kliewer",
        titulo: "Confeitaria Kliewer",
        texto: "Os sabores da tradição alemã, para fechar o dia à mesa.",
      },
      {
        foto: 7,
        destino: "confeitaria-kliewer",
        alt: "Jardim da Confeitaria Kliewer",
        titulo: "Um lindo jardim",
        texto: "Tem jardim para passear depois do café e área para as crianças.",
      },
      {
        foto: 9,
        destino: "confeitaria-kliewer",
        alt: "Mesa de café colonial",
        titulo: "Café colonial",
        texto: "Doces típicos, tortas, cucas e salgados.",
      },
    ],
    fecho: "Salve esse roteiro e envie para quem vai conhecer Witmarsum com você.",
  },
  {
    slug: "o-que-fazer-em-sao-paulo",
    carrossel: "023 CARROSSEL O QUE FAZER SÃO PAULO",
    titulo: "O que fazer em São Paulo",
    chamada: "Seis paradas entre museus, teatro, mirante, Liberdade e Mercadão.",
    local: "São Paulo, SP",
    regiao: "brasil",
    capa: 1,
    abertura: [
      "Pouco tempo em São Paulo? Separei seis lugares que mostram a cidade por inteiro: história, arte, arquitetura, cultura oriental e, claro, comida.",
    ],
    blocos: [
      {
        foto: 2,
        numero: 1,
        destino: "museu-do-ipiranga",
        alt: "Fachada do Museu do Ipiranga",
        titulo: "Museu do Ipiranga",
        texto: "Um dos cartões-postais mais bonitos de São Paulo.",
      },
      {
        foto: 3,
        destino: "museu-do-ipiranga",
        alt: "Pintura Independência ou Morte",
        titulo: "Independência ou Morte!",
        texto: "Lá dentro está a famosa pintura de Pedro Américo.",
      },
      {
        foto: 4,
        numero: 2,
        destino: "masp",
        alt: "Prédio do MASP na Avenida Paulista",
        titulo: "MASP",
        texto: "Um ícone da Avenida Paulista.",
      },
      {
        foto: 5,
        destino: "masp",
        alt: "Pinturas nos cavaletes de cristal do MASP",
        titulo: "Cavaletes de cristal",
        texto: "As pinturas ficam expostas de uma maneira muito diferente, como se flutuassem na sala.",
      },
      {
        foto: 6,
        numero: 3,
        destino: "theatro-municipal-de-sao-paulo",
        alt: "Fachada do Theatro Municipal de São Paulo",
        titulo: "Theatro Municipal",
        texto: "Inaugurado em 1911.",
      },
      {
        foto: 7,
        destino: "theatro-municipal-de-sao-paulo",
        alt: "Detalhes do interior do Theatro Municipal",
        titulo: "Detalhes luxuosos",
        texto: "Tem visitas educativas gratuitas, mediante reserva.",
      },
      {
        foto: 8,
        destino: "theatro-municipal-de-sao-paulo",
        alt: "Plateia do Theatro Municipal",
        titulo: "Um verdadeiro espetáculo",
        texto: "Antes mesmo de as cortinas se abrirem.",
      },
      {
        foto: 9,
        numero: 4,
        destino: "farol-santander",
        alt: "Prédio do Farol Santander",
        titulo: "Farol Santander",
        texto: "Exposições e experiências imersivas no antigo Banespão.",
      },
      {
        foto: 10,
        destino: "farol-santander",
        alt: "Vista de São Paulo do mirante do Farol Santander",
        titulo: "São Paulo lá do alto",
        texto: "O mirante tem vista panorâmica da cidade.",
      },
      {
        foto: 11,
        numero: 5,
        destino: "bairro-da-liberdade",
        alt: "Rua do bairro da Liberdade",
        titulo: "Bairro da Liberdade",
        texto: "Uma viagem pela cultura oriental sem sair da cidade.",
      },
      {
        foto: 12,
        numero: 6,
        destino: "mercado-municipal-de-sao-paulo",
        alt: "Bancas do Mercado Municipal de São Paulo",
        titulo: "Mercado Municipal",
        texto: "Frutas exóticas, queijos, doces e temperos.",
      },
      {
        foto: 13,
        destino: "mercado-municipal-de-sao-paulo",
        alt: "Sanduíche de mortadela do Mercadão",
        titulo: "Os dois queridinhos",
        texto: "No Mercadão, os pedidos clássicos são o sanduíche de mortadela e o pastel de bacalhau.",
      },
    ],
    fecho: "Salve esse roteiro e compartilhe com quem precisa conhecer esses lugares.",
  },
  {
    slug: "5-restaurantes-em-curitiba",
    carrossel: "024 5 RESTAURANTES PARA CONHECER EM CURITIBA",
    titulo: "5 restaurantes para conhecer em Curitiba",
    chamada: "Da vista nas alturas ao galeto de Santa Felicidade.",
    local: "Curitiba, PR",
    regiao: "curitiba",
    capa: 1,
    abertura: ["Uma lista para variar o cardápio: vista da cidade, cozinha árabe, hambúrguer com música ao vivo e a tradição italiana de Curitiba."],
    blocos: [
      {
        foto: 2,
        numero: 1,
        alt: "Salão do Terrazza 40 com vista da cidade",
        titulo: "Terrazza 40",
        texto: "Jantar nas alturas, com vista de mais de 180 graus da cidade.",
      },
      {
        foto: 3,
        numero: 2,
        destino: "nayme-restaurante-arabe",
        alt: "Pratos árabes do Nayme",
        titulo: "Nayme",
        texto: "Uma viagem pelos sabores árabes: quibes, kaftas e pastas.",
      },
      {
        foto: 4,
        numero: 3,
        destino: "hard-rock-cafe-curitiba",
        alt: "Hambúrguer do Hard Rock Cafe Curitiba",
        titulo: "Hard Rock Cafe",
        texto: "Hambúrgueres famosos e música ao vivo.",
      },
      {
        foto: 5,
        numero: 4,
        alt: "Rodízio de galeto do La Campesina",
        titulo: "La Campesina",
        texto: "Rodízio de galeto em um pedacinho da Itália.",
      },
      {
        foto: 6,
        numero: 5,
        alt: "Salão do Restaurante Madalosso em Santa Felicidade",
        titulo: "Família Madalosso",
        texto: "Em Santa Felicidade, tradição italiana à mesa desde 1963.",
      },
    ],
    fecho: "Salve essa lista e marque quem vai com você.",
  },
];

export function getMateria(slug: string) {
  return materias.find((m) => m.slug === slug);
}

export const fotoMateria = (slug: string, n: number) => `/images/materias/${slug}/${String(n).padStart(2, "0")}.jpg`;
