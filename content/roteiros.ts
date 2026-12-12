import type { Roteiro } from "./types";

/**
 * ROTEIROS
 * Montados só com lugares que já viraram matéria. `destino` liga a parada à página do lugar.
 * Os três primeiros aparecem na home. Todos aparecem em /roteiros.
 */
export const roteiros: Roteiro[] = [
  {
    slug: "natal-em-curitiba",
    titulo: "Natal em Curitiba",
    subtitulo: "Uma tarde e uma noite inteira de luzes, água e música.",
    duracao: "1 tarde e noite",
    paraQuem: "Famílias com crianças e casais",
    especial: true,
    paradas: [
      {
        momento: "Fim da tarde",
        titulo: "Natal Disney no Parque Barigui",
        texto: "Chegue com sol para ver a árvore de 35 metros, passear pela Praça da Neve e esperar as luzes acenderem.",
        destino: "natal-disney-parque-barigui",
      },
      {
        momento: "Começo da noite",
        titulo: "Show de Águas no Parque Tingui",
        texto: "O espetáculo começa às 20h no palco flutuante do lago. Não tem sessão às terças.",
        destino: "show-de-aguas-parque-tingui",
      },
      {
        momento: "Noite",
        titulo: "Rua Iluminada da Família Moletta",
        texto: "Feche a noite no Umbará, entre mais de um milhão de luzes e o castelo iluminado.",
        destino: "rua-iluminada-familia-moletta",
      },
    ],
  },
  {
    slug: "fim-de-semana-em-curitiba",
    titulo: "Fim de semana em Curitiba",
    subtitulo: "Mercado, centro histórico, cafés e um jantar com rock.",
    duracao: "2 dias",
    paraQuem: "Quem visita a cidade ou quer redescobrir Curitiba",
    paradas: [
      {
        momento: "Sábado de manhã",
        titulo: "Mercado Municipal",
        texto: "Comece pelo Mercadão: frutas, queijos, empórios e o setor de orgânicos.",
        destino: "mercado-municipal-de-curitiba",
      },
      {
        momento: "Sábado, almoço",
        titulo: "Nayme Restaurante Árabe",
        texto: "Quibe, esfiha, homus e kafta no Batel. Guarde espaço para a baklewa.",
        destino: "nayme-restaurante-arabe",
      },
      {
        momento: "Sábado à tarde",
        titulo: "Sesc Paço da Liberdade",
        texto: "Café, exposições e a arquitetura do antigo prédio da prefeitura, no coração do centro.",
        destino: "sesc-paco-da-liberdade",
      },
      {
        momento: "Domingo de manhã",
        titulo: "Broto Café e Mercearia",
        texto: "Café sem pressa com jeitinho de casa de vó, no Mercês.",
        destino: "broto-cafe-e-mercearia",
      },
      {
        momento: "Domingo à tarde",
        titulo: "Goodies Bakery ou Délices de Sucre",
        texto: "Escolha a sua confeitaria: a casinha de boneca americana ou a alta confeitaria premiada.",
        destino: "goodies-bakery",
      },
      {
        momento: "Domingo à noite",
        titulo: "Hard Rock Cafe",
        texto: "Feche o fim de semana com hambúrguer e música ao vivo em três andares.",
        destino: "hard-rock-cafe-curitiba",
      },
    ],
  },
  {
    slug: "day-use-perto-de-curitiba",
    titulo: "Day-use perto de Curitiba",
    subtitulo: "Um dia na Colônia Witmarsum, um pedacinho da Europa no Paraná.",
    duracao: "1 dia (bate-volta)",
    paraQuem: "Famílias, casais e quem quer sair da cidade sem viajar longe",
    paradas: [
      {
        momento: "Manhã",
        titulo: "Café colonial na Confeitaria Kliewer",
        texto: "Comece com apfelstrudel, cuca e café colonial à beira do lago. O café colonial é nos fins de semana.",
        destino: "confeitaria-kliewer",
      },
      {
        momento: "Fim da manhã",
        titulo: "Witmarzoo",
        texto: "Mini fazenda com contato com os animais, passeio de pônei e atividades para as crianças. Abre em sábados, domingos e feriados.",
      },
      {
        momento: "Tarde",
        titulo: "Lavandário Vale dos Sonhos",
        texto: "Campos de lavanda, lagos e o sorvete de lavanda. Abre em datas programadas: confira antes.",
        destino: "lavandario-vale-dos-sonhos",
      },
    ],
  },
  {
    slug: "sao-paulo-em-2-dias",
    titulo: "São Paulo em 2 dias",
    subtitulo: "Seis lugares imperdíveis, do centro histórico à Paulista.",
    duracao: "2 dias",
    paraQuem: "Quem vai a São Paulo pela primeira vez",
    paradas: [
      {
        momento: "Dia 1, manhã",
        titulo: "Mercadão",
        texto: "Sanduíche de mortadela e pastel de bacalhau no prédio de 1933.",
        destino: "mercado-municipal-de-sao-paulo",
      },
      {
        momento: "Dia 1, tarde",
        titulo: "Farol Santander e Theatro Municipal",
        texto: "Suba ao mirante do antigo Banespa e, se tiver reserva, faça a visita educativa gratuita do Theatro.",
        destino: "farol-santander",
      },
      {
        momento: "Dia 1, noite",
        titulo: "Liberdade",
        texto: "Lanternas, portal e jantar com sabores japoneses, chineses e coreanos.",
        destino: "bairro-da-liberdade",
      },
      {
        momento: "Dia 2, manhã",
        titulo: "Museu do Ipiranga",
        texto: "O palácio, os jardins franceses e o quadro Independência ou Morte!",
        destino: "museu-do-ipiranga",
      },
      {
        momento: "Dia 2, tarde",
        titulo: "MASP e Avenida Paulista",
        texto: "Os cavaletes de cristal e o vão livre de 74 metros.",
        destino: "masp",
      },
    ],
  },
  {
    slug: "5-restaurantes-em-curitiba",
    titulo: "5 restaurantes em Curitiba",
    subtitulo: "Vista, rock, galeto e tradição italiana: um para cada ocasião.",
    duracao: "Para escolher",
    paraQuem: "Quem quer comer bem em Curitiba",
    paradas: [
      {
        momento: "Para comemorar",
        titulo: "Terrazza 40",
        texto: "Restaurante panorâmico na cobertura de um edifício, com vista de mais de 180 graus da cidade.",
      },
      {
        momento: "Para provar algo novo",
        titulo: "Nayme",
        texto: "Culinária árabe e libanesa: pães, quibes, kaftas e pratos com cordeiro.",
        destino: "nayme-restaurante-arabe",
      },
      {
        momento: "Para ir com a turma",
        titulo: "Hard Rock Cafe",
        texto: "Hambúrguer, decoração do rock e música ao vivo.",
        destino: "hard-rock-cafe-curitiba",
      },
      {
        momento: "Para chegar com fome",
        titulo: "La Campesina",
        texto: "Galeteria italiana com rodízio de galeto, polenta frita, massas e risotos.",
      },
      {
        momento: "Para viver a tradição",
        titulo: "Família Madalosso",
        texto: "Fundado em 1963 em Santa Felicidade, considerado o maior restaurante da América Latina em atendimento simultâneo.",
      },
    ],
  },
];
