import type { Categoria, Destino, Regiao } from "./types";

/**
 * DESTINOS
 * Textos tirados das matérias já editadas (02_CONTEUDOS/<materia>/BRIEF.md).
 * Preços e horários ficaram de fora de propósito: eles mudam e ficam nas dicas como
 * "confira antes de ir". Endereços e fatos são os das legendas.
 *
 * Fotos: /public/images/destinos/<slug>.jpg (4:5) e /public/images/reels/<slug>.jpg (9:16).
 * Rode `npm run importar-midia` para gerar a partir das capas e dos vídeos aprovados.
 * Enquanto o arquivo não existir, o site mostra um placeholder.
 *
 * `exemplo: true` = texto genérico que ainda precisa da matéria real.
 */

function d(
  slug: string,
  dados: Omit<Destino, "slug" | "capa" | "capaReel" | "regiao" | "categorias"> & {
    regiao: Regiao;
    categorias: Categoria[];
    alt: string;
  },
): Destino {
  const { alt, ...resto } = dados;
  return {
    slug,
    ...resto,
    capa: { src: `/images/destinos/${slug}.jpg`, alt },
    capaReel: `/images/reels/${slug}.jpg`,
  };
}

export const destinos: Destino[] = [
  // ---------------- CURITIBA ----------------
  d("natal-disney-parque-barigui", {
    nome: "Natal Disney no Parque Barigui",
    cidade: "Curitiba, PR",
    chamada: "Árvore de 35 metros, Praça da Neve e cinema ao ar livre.",
    regiao: "curitiba",
    categorias: ["eventos", "natureza"],
    periodo: "Até 23 de dezembro de 2026",
    resumo: [
      "A magia da Disney tomou conta de Curitiba! O Parque Barigui virou um cenário de Natal, com uma árvore gigante de 35 metros, mais de 100 mil pontos de LED, Praça da Neve, cenários temáticos e cinema ao ar livre.",
      "É passeio para a família inteira: o circuito externo e as sessões de cinema têm entrada gratuita. O espetáculo musical Disney Celebra é uma atração à parte, com ingresso pago, no Centro de Eventos Positivo, dentro do parque.",
    ],
    destaques: ["Árvore de 35 metros", "Mais de 100 mil pontos de LED", "Praça da Neve", "Disney+ Open Air: cinema ao ar livre"],
    endereco: "Parque Barigui, Curitiba – PR",
    mapa: "Parque Barigui Curitiba",
    dicas: [
      "Chegue antes de escurecer para ver as luzes acenderem.",
      "Os horários das sessões de cinema saem na programação oficial do evento.",
      "Para o Disney Celebra, confira sessões e ingressos no site oficial.",
    ],
    site: "https://www.disneycelebrabr.com.br/",
    materia: "2026-12-04_003_disney-barigui",
    reel: "https://www.instagram.com/reel/Dgp8usCRJnp/",
    alt: "Árvore de Natal gigante iluminada no Parque Barigui",
  }),
  d("rua-iluminada-familia-moletta", {
    nome: "Rua Iluminada da Família Moletta",
    cidade: "Curitiba, PR",
    chamada: "Mais de um milhão de luzes e um castelo no Umbará.",
    regiao: "curitiba",
    categorias: ["eventos"],
    periodo: "Até 3 de janeiro de 2027 (fechado em 31/12)",
    resumo: [
      "Um verdadeiro espetáculo de Natal em Curitiba! São mais de um milhão de luzes, um castelo iluminado, uma árvore de aproximadamente 32 metros e cenários que parecem ter saído de um conto de Natal.",
      "A Rua Iluminada da Família Moletta completa 30 anos de história e transforma o bairro Umbará em um passeio mágico para toda a família. Prepare a câmera!",
    ],
    destaques: ["Mais de 1 milhão de luzes", "Castelo iluminado", "Árvore de cerca de 32 metros", "30 anos de história"],
    endereco: "Rua Nicola Pellanda, 5.962 – Umbará, Curitiba – PR",
    mapa: "Rua Nicola Pellanda, 5962, Umbará, Curitiba",
    dicas: [
      "Abre só à noite. Confira os horários e ingressos no site oficial.",
      "Crianças pequenas têm entrada gratuita, e existe ingresso solidário com doação de alimento.",
      "Não abre no dia 31 de dezembro.",
    ],
    site: "https://ruailuminada.com.br/",
    instagram: "rua_iluminada",
    materia: "2026-12-04_006_familia-moletta",
    reel: "https://www.instagram.com/reel/Dgsm9aYRiA4/",
    alt: "Castelo e árvore iluminados na Rua Iluminada da Família Moletta",
  }),
  d("show-de-aguas-parque-tingui", {
    nome: "Show de Águas no Parque Tingui",
    cidade: "Curitiba, PR",
    chamada: "Um palco flutuante sobre o lago, com água, luz e balé.",
    regiao: "curitiba",
    categorias: ["eventos", "natureza"],
    periodo: "Até 30 de dezembro de 2026",
    resumo: [
      "No Parque Tingui, o Natal da Natureza – Show de Águas reúne música, teatro, balé, projeções e jatos de água iluminados, tudo em sintonia com as luzes da encenação.",
      "Em um palco flutuante sobre o lago, 40 atores e bailarinos dão vida a uma produção da Fundação Cultural de Curitiba. Arte, tecnologia e natureza para emocionar a família inteira, com entrada gratuita.",
    ],
    destaques: ["Palco flutuante sobre o lago", "40 atores e bailarinos", "Entrada gratuita"],
    endereco: "Parque Tingui (acesso pela Rua Fredolin Wolf), Curitiba – PR",
    mapa: "Parque Tingui Rua Fredolin Wolf Curitiba",
    dicas: [
      "O show é à noite e não tem apresentação às terças-feiras.",
      "Chegue cedo para pegar um bom lugar na beira do lago.",
      "Leve agasalho: perto da água a noite esfria.",
    ],
    materia: "2026-12-10_021_show-de-aguas-parque-tingui",
    alt: "Jatos de água iluminados sobre o lago do Parque Tingui",
  }),
  d("quebra-nozes-ruinas-de-sao-francisco", {
    nome: "Quebra-Nozes nas Ruínas de São Francisco",
    cidade: "Curitiba, PR",
    chamada: "O clássico de Natal com as ruínas históricas de cenário.",
    regiao: "curitiba",
    categorias: ["eventos", "historia"],
    periodo: "1º a 11 de dezembro de 2026",
    resumo: [
      "A magia do clássico Quebra-Nozes tomou conta do Natal de Curitiba! As históricas Ruínas de São Francisco recebem o balé, com música de Tchaikovsky, figurinos encantadores e uma história que atravessa gerações.",
      "A produção é da Curitiba Cia. de Dança, com participação especial da bailarina Ana Botafogo e de bailarinos do Theatro Municipal do Rio de Janeiro. E a entrada é gratuita.",
    ],
    destaques: ["Música de Tchaikovsky", "Participação de Ana Botafogo", "Entrada gratuita"],
    endereco: "Ruínas de São Francisco – Largo da Ordem, Curitiba – PR",
    mapa: "Ruínas de São Francisco Largo da Ordem Curitiba",
    dicas: [
      "Chegue com antecedência: o público lota o Largo.",
      "Aproveite para passear pelo Largo da Ordem antes da apresentação.",
    ],
    materia: "2026-12-10_020_quebra-nozes",
    reel: "https://www.instagram.com/reel/Dgz_3N8twRY/",
    alt: "Bailarinos do Quebra-Nozes nas Ruínas de São Francisco",
  }),
  d("mercado-municipal-de-curitiba", {
    nome: "Mercado Municipal de Curitiba",
    cidade: "Curitiba, PR",
    chamada: "Um festival de aromas, cores e sabores desde 1958.",
    regiao: "curitiba",
    categorias: ["gastronomia", "historia"],
    resumo: [
      "Um passeio que é um verdadeiro festival de aromas, cores e sabores! Inaugurado em 1958, o Mercado Municipal é um dos endereços mais tradicionais de Curitiba.",
      "Tem frutas, queijos, vinhos, temperos, especiarias, cafés, produtos coloniais, empórios, praça de alimentação e o setor de orgânicos, pioneiro entre os mercados municipais do Brasil.",
    ],
    destaques: ["Inaugurado em 1958", "Setor de orgânicos pioneiro no Brasil", "Empórios e praça de alimentação"],
    endereco: "Av. Sete de Setembro, 1865 – Jardim Botânico, Curitiba – PR",
    mapa: "Mercado Municipal de Curitiba, Av. Sete de Setembro 1865",
    dicas: [
      "Fecha às segundas. Confira os horários antes de ir.",
      "Dê uma volta completa antes de escolher onde almoçar.",
      "Leve sacola: é difícil sair sem comprar alguma coisa.",
    ],
    materia: "2026-12-04_013_mercado-municipal-curitiba",
    reel: "https://www.instagram.com/reel/DUyru3XkjWk/",
    alt: "Bancas de frutas coloridas no Mercado Municipal de Curitiba",
  }),
  d("sesc-paco-da-liberdade", {
    nome: "Sesc Paço da Liberdade",
    cidade: "Curitiba, PR",
    chamada: "Café, cultura e história em um prédio centenário.",
    regiao: "curitiba",
    categorias: ["historia"],
    resumo: [
      "Já imaginou tomar um café, conhecer espaços culturais e viajar pela história de Curitiba em um único lugar? O Sesc Paço da Liberdade fica no coração da cidade, em um edifício centenário que já foi sede da prefeitura.",
      "A arquitetura impressiona por dentro e por fora, e a experiência continua com biblioteca, exposições, oficinas e um café cheio de charme.",
    ],
    destaques: ["Antiga sede da prefeitura", "Biblioteca e exposições", "Oficinas culturais", "Café charmoso"],
    endereco: "Praça Generoso Marques, 189 – Centro, Curitiba – PR",
    mapa: "Paço da Liberdade, Praça Generoso Marques 189, Curitiba",
    dicas: [
      "A programação cultural sai no site do Sesc PR e no @sesc_pr.",
      "Combine com uma caminhada pelo centro histórico e o Largo da Ordem.",
    ],
    site: "https://www.sescpr.com.br/",
    instagram: "sesc_pr",
    materia: "2026-12-04_015_paco-da-liberdade",
    alt: "Fachada histórica do Paço da Liberdade, em Curitiba",
  }),
  d("broto-cafe-e-mercearia", {
    nome: "Broto Café e Mercearia",
    cidade: "Curitiba, PR",
    chamada: "Café com gostinho de infância e jeitinho de casa de vó.",
    regiao: "curitiba",
    categorias: ["gastronomia"],
    resumo: [
      "O Broto Café e Mercearia é um convite para desacelerar. Um espaço acolhedor, com clima intimista, jardim e aquele aconchego que faz a gente se sentir em casa.",
      "É o lugar perfeito para uma pausa gostosa, um café acompanhado de boas conversas e momentos sem pressa.",
    ],
    endereco: "Rua Padre Anchieta, 830 – Mercês, Curitiba – PR",
    mapa: "Broto Café e Mercearia, Rua Padre Anchieta 830, Curitiba",
    dicas: [
      "Fecha às segundas. Confira os horários no Instagram antes de ir.",
      "Peça uma mesa no jardim se o dia estiver bonito.",
    ],
    instagram: "broto.cafemercearia",
    materia: "2026-12-04_001_broto-cafe",
    alt: "Mesa de café no salão aconchegante do Broto Café e Mercearia",
  }),
  d("delices-de-sucre", {
    nome: "Délices de Sucre",
    cidade: "Curitiba, PR",
    chamada: "Alta confeitaria com vitrine de encher os olhos.",
    regiao: "curitiba",
    categorias: ["gastronomia"],
    resumo: [
      "Um pedacinho da alta confeitaria em Curitiba! A Délices de Sucre conquistou os curitibanos com doces autorais, vitrines encantadoras e criações que unem técnicas da pâtisserie francesa à criatividade brasileira.",
      "Não é à toa que já foi premiada como Melhor Confeitaria de Curitiba pelo Prêmio Bom Gourmet. E aí, qual dessas delícias você escolheria primeiro?",
    ],
    destaques: ["Pâtisserie francesa com criatividade brasileira", "Melhor Confeitaria de Curitiba pelo Prêmio Bom Gourmet"],
    endereco: "Curitiba – PR",
    mapa: "Délices de Sucre Curitiba",
    dicas: ["Vá com tempo para escolher: a vitrine é grande.", "Confira os horários nas redes da confeitaria antes de ir."],
    materia: "2026-12-04_004_delices-de-sucre",
    alt: "Vitrine colorida de doces da Délices de Sucre",
  }),
  d("goodies-bakery", {
    nome: "Goodies Bakery",
    cidade: "Curitiba, PR",
    chamada: "Parece casinha de boneca, mas é confeitaria de verdade.",
    regiao: "curitiba",
    categorias: ["gastronomia"],
    resumo: [
      "A Goodies Bakery é aquele lugar que encanta antes mesmo da primeira mordida, com ambientes delicadamente decorados.",
      "O cardápio é inspirado na confeitaria americana: cookies, cupcakes, donuts, brownies e outras delícias.",
    ],
    destaques: ["Cookies, cupcakes e donuts", "Decoração de casinha de boneca"],
    endereco: "Rua Coronel Brasilino Moura, 382 – Ahú, Curitiba – PR",
    mapa: "Goodies Bakery, Rua Coronel Brasilino Moura 382, Curitiba",
    dicas: ["Os horários podem mudar: consulte o Instagram antes da visita.", "Ótimo lugar para fotos, vá com a câmera pronta."],
    instagram: "goodiesbakery",
    materia: "2026-12-04_008_goodies-bakery",
    alt: "Doces decorados e ambiente cor-de-rosa da Goodies Bakery",
  }),
  d("hard-rock-cafe-curitiba", {
    nome: "Hard Rock Cafe Curitiba",
    cidade: "Curitiba, PR",
    chamada: "Três andares de rock, relíquias e hambúrguer.",
    regiao: "curitiba",
    categorias: ["gastronomia"],
    resumo: [
      "O Hard Rock Cafe Curitiba vai muito além de uma refeição. A decoração é cheia de relíquias de grandes nomes da música, em três andares de experiências, shows e sabores inspirados na culinária americana.",
      "Tem hambúrgueres clássicos, costelas, petiscos, drinks, música ao vivo todos os dias à noite e a Rock Shop, com produtos oficiais e souvenirs.",
    ],
    destaques: ["Três andares", "Música ao vivo todos os dias", "Rock Shop com souvenirs"],
    endereco: "Rua Buenos Aires, 50 – Batel, Curitiba – PR",
    mapa: "Hard Rock Cafe Curitiba, Rua Buenos Aires 50",
    dicas: ["A música ao vivo começa à noite: chegue antes para pegar mesa.", "Confira os horários no @hrccuritiba."],
    instagram: "hrccuritiba",
    materia: "2026-12-04_009_hard-rock",
    alt: "Guitarras e memorabilia na parede do Hard Rock Cafe Curitiba",
  }),
  d("nayme-restaurante-arabe", {
    nome: "Nayme Restaurante Árabe",
    cidade: "Curitiba, PR",
    chamada: "Uma viagem pela culinária libanesa sem sair de Curitiba.",
    regiao: "curitiba",
    categorias: ["gastronomia"],
    resumo: [
      "Fui conhecer o Nayme e é daqueles lugares que abraçam: receitas de família, temperos do Oriente Médio e uma apresentação cheia de charme, que transformam cada refeição numa experiência especial.",
      "Tem quibe, esfiha, homus, charutinho, kafta e, para fechar, as sobremesas tradicionais, como a baklewa e o ataif. Uma delícia atrás da outra!",
    ],
    destaques: ["Receitas de família", "Quibe, esfiha, homus e kafta", "Baklewa e ataif de sobremesa"],
    endereco: "Rua Coronel Dulcídio, 572 – Batel, Curitiba – PR",
    mapa: "Restaurante Nayme, Rua Coronel Dulcídio 572, Curitiba",
    dicas: ["Vá em grupo para provar mais pratos.", "Guarde espaço para a sobremesa."],
    instagram: "restaurantenayme",
    materia: "2026-12-04_016_restaurante-arabe-nayme",
    alt: "Mesa com pratos árabes no Restaurante Nayme",
  }),

  // ---------------- REGIÃO METROPOLITANA ----------------
  d("cirque-du-soleil-alegria", {
    nome: "Cirque du Soleil: Alegría",
    cidade: "Pinhais, PR",
    chamada: "Fui aos bastidores da tenda e ao espetáculo.",
    regiao: "regiao-metropolitana",
    categorias: ["eventos"],
    periodo: "De 19 de novembro a 13 de dezembro de 2026",
    resumo: [
      "O Cirque du Soleil chegou à região de Curitiba com Alegría – In a New Light, uma nova versão de um dos clássicos mais queridos da companhia canadense: acrobacias impressionantes, figurinos deslumbrantes e música ao vivo.",
      "São 54 artistas de diferentes partes do mundo contando uma história sobre poder, esperança e renovação. Eu também fui aos bastidores ver a montagem da tenda, uma operação gigantesca para fazer o impossível parecer realidade.",
    ],
    destaques: ["54 artistas de vários países", "Música ao vivo", "Classificação livre"],
    endereco: "Expotrade – Rod. Dep. João Leopoldo Jacomel, 10.454, Vila Amélia, Pinhais – PR",
    mapa: "Expotrade Pinhais",
    dicas: [
      "O espetáculo dura cerca de 2h15, com intervalo.",
      "Menores de 16 anos precisam estar com os pais ou responsáveis.",
      "Ingressos e sessões no site oficial da Eventim.",
    ],
    site: "https://www.eventim.com.br/cirquealegria",
    materia: "2026-12-04_002_cirque",
    reel: "https://www.instagram.com/reel/DgumH41xtn7/",
    alt: "Tenda do Cirque du Soleil montada na Expotrade, em Pinhais",
  }),

  // ---------------- BRASIL ----------------
  d("lavandario-vale-dos-sonhos", {
    nome: "Lavandário Vale dos Sonhos",
    cidade: "Colônia Witmarsum, Palmeira – PR",
    chamada: "Campos de lavanda e sorvete de lavanda pertinho de Curitiba.",
    regiao: "brasil",
    categorias: ["natureza"],
    resumo: [
      "Um pedacinho de encanto em meio à natureza! Na Colônia Witmarsum, o Lavandário Vale dos Sonhos é um convite para desacelerar: jardins floridos, diferentes variedades de lavanda, pequenos lagos e cenários perfeitos para fotos.",
      "E tem mais: um armazém com produtos à base de lavanda e o famoso sorvete artesanal de lavanda.",
    ],
    destaques: ["Várias espécies de lavanda", "Lagos e jardins floridos", "Sorvete artesanal de lavanda"],
    endereco: "Colônia Witmarsum – Palmeira, PR",
    mapa: "Lavandário Vale dos Sonhos Witmarsum",
    dicas: [
      "A visitação acontece em datas programadas, geralmente em fins de semana e feriados.",
      "Fotos com celular são liberadas. Ensaio profissional só com agendamento.",
      "Combine com a Confeitaria Kliewer no mesmo dia.",
    ],
    instagram: "lavandariovaledossonhos",
    materia: "2026-12-04_018_witmarsum-lavandario-dos-sonhos",
    alt: "Campo de lavanda roxa no Lavandário Vale dos Sonhos",
  }),
  d("confeitaria-kliewer", {
    nome: "Confeitaria Kliewer",
    cidade: "Colônia Witmarsum, Palmeira – PR",
    chamada: "Tradição alemã, apfelstrudel e café colonial à beira do lago.",
    regiao: "brasil",
    categorias: ["gastronomia"],
    resumo: [
      "Um pedacinho da tradição alemã pertinho de Curitiba! A Kliewer é um cantinho acolhedor em meio à natureza, com jardim florido, lavandas, lago e espaço ao ar livre para aproveitar com a família.",
      "É famosa pelos doces artesanais e pelo café colonial. Os destaques: apfelstrudel, bienenstich, torta alemã, cucas, bolos, empadões e quiches.",
    ],
    destaques: ["Apfelstrudel e bienenstich", "Café colonial nos fins de semana", "Jardim e lago"],
    endereco: "Av. Presidente Ernesto Geisel, 2817 – Colônia Witmarsum, Palmeira – PR",
    mapa: "Confeitaria Kliewer Witmarsum",
    dicas: [
      "Fecha segunda e terça. Confira os horários no Instagram.",
      "O café colonial é servido nos fins de semana.",
    ],
    instagram: "confeitariakliewer",
    materia: "2026-12-04_019_witmarsum-confeitaria-kliewer",
    alt: "Lago e jardim da Confeitaria Kliewer na Colônia Witmarsum",
  }),
  d("farol-santander", {
    nome: "Farol Santander",
    cidade: "São Paulo, SP",
    chamada: "São Paulo das alturas, com bar dentro de um cofre.",
    regiao: "brasil",
    categorias: ["historia"],
    resumo: [
      "Fui conhecer o Farol Santander, no coração do Centro Histórico. Inaugurado em 1947, o antigo prédio do Banespa tem 35 andares e 161 metros de altura, inspirado nos arranha-céus de Nova York.",
      "Cada andar é uma surpresa: exposições imersivas, a história da cidade e do edifício, o Bar do Cofre no antigo cofre do banco, café no 26º andar, pista de skate nas alturas e o grande destaque, o mirante.",
    ],
    destaques: ["35 andares e 161 metros", "Bar do Cofre", "Pista de skate nas alturas", "Mirante do centro de SP"],
    endereco: "Rua João Brícola, 24 – Centro Histórico, São Paulo – SP",
    mapa: "Farol Santander São Paulo",
    dicas: [
      "Fica pertinho do metrô São Bento.",
      "O hall do térreo e o Boteco do 28 não exigem ingresso.",
      "O Bar do Cofre tem acesso independente: melhor reservar.",
    ],
    instagram: "farolsantander",
    materia: "2026-12-04_007_farol-santander",
    alt: "Vista do centro de São Paulo a partir do mirante do Farol Santander",
  }),
  d("bairro-da-liberdade", {
    nome: "Bairro da Liberdade",
    cidade: "São Paulo, SP",
    chamada: "Um pedacinho da Ásia no coração de São Paulo.",
    regiao: "brasil",
    categorias: ["gastronomia", "historia"],
    resumo: [
      "A Liberdade encanta com lanternas orientais, portais tradicionais, lojas, mercados e restaurantes que convidam a uma viagem cultural e gastronômica.",
      "Com forte influência da imigração japonesa, o bairro também reúne tradições chinesas e coreanas.",
    ],
    destaques: ["Praça da Liberdade", "Rua Galvão Bueno e o portal", "Feira da Liberdade nos fins de semana"],
    endereco: "Liberdade, São Paulo – SP",
    mapa: "Praça da Liberdade São Paulo",
    dicas: [
      "Vá no fim de semana para pegar a feirinha.",
      "Reserve tempo para caminhar e provar comidas típicas.",
    ],
    materia: "2026-12-04_010_liberdade-sp",
    alt: "Lanternas vermelhas na rua do bairro da Liberdade",
  }),
  d("masp", {
    nome: "MASP",
    cidade: "São Paulo, SP",
    chamada: "Quatro pilares vermelhos e mais de 11 mil obras.",
    regiao: "brasil",
    categorias: ["historia"],
    resumo: [
      "No coração da Avenida Paulista existe um lugar onde a arte ganha vida. Inaugurado em 1947, o MASP ganhou o endereço mais famoso em 1968: quatro pilares vermelhos sustentam o prédio e deixam um vão livre de 74 metros.",
      "Lá dentro são mais de 11 mil obras e os famosos cavaletes de cristal, que deixam as pinturas suspensas e mudam o jeito de apreciar a arte. O novo Edifício Pietro ampliou os espaços de exposição.",
    ],
    destaques: ["Vão livre de 74 metros", "Mais de 11 mil obras", "Cavaletes de cristal", "Edifício Pietro"],
    endereco: "Av. Paulista, São Paulo – SP",
    mapa: "MASP Avenida Paulista",
    dicas: ["Confira dias de entrada gratuita no site do museu.", "Combine com um passeio pela Paulista."],
    materia: "2026-12-04_011_masp",
    alt: "Prédio do MASP com os pilares vermelhos na Avenida Paulista",
  }),
  d("mercado-municipal-de-sao-paulo", {
    nome: "Mercadão de São Paulo",
    cidade: "São Paulo, SP",
    chamada: "Sanduíche de mortadela, pastel de bacalhau e vitrais.",
    regiao: "brasil",
    categorias: ["gastronomia", "historia"],
    resumo: [
      "Um passeio para comer com os olhos e experimentar de verdade! O Mercadão tem frutas exóticas, queijos, doces, temperos e especiarias, e os dois queridinhos: o sanduíche de mortadela e o pastel de bacalhau.",
      "O prédio é uma atração à parte: inaugurado em 1933, tem arquitetura belíssima e vitrais que encantam.",
    ],
    destaques: ["Inaugurado em 1933", "Sanduíche de mortadela", "Pastel de bacalhau", "Vitrais"],
    endereco: "Rua da Cantareira, 306 – Centro Histórico, São Paulo – SP",
    mapa: "Mercado Municipal de São Paulo",
    dicas: ["Antes de comprar, confira o preço por quilo.", "Divida o sanduíche: ele é enorme."],
    instagram: "mercadaosp",
    materia: "2026-12-04_012_mercado-municipal-sp",
    alt: "Bancas de frutas exóticas no Mercado Municipal de São Paulo",
  }),
  d("museu-do-ipiranga", {
    nome: "Museu do Ipiranga",
    cidade: "São Paulo, SP",
    chamada: "O palácio que guarda o quadro Independência ou Morte.",
    regiao: "brasil",
    categorias: ["historia"],
    resumo: [
      "Um verdadeiro palácio que guarda histórias do Brasil! A arquitetura monumental, os jardins franceses e as exposições fazem do museu uma parada imperdível para quem ama história.",
      "Inaugurado como museu em 1895, ele reúne obras, documentos e objetos da história do país. Entre os destaques está a pintura Independência ou Morte!, de Pedro Américo.",
    ],
    destaques: ["Museu desde 1895", "Independência ou Morte!, de Pedro Américo", "Jardins franceses"],
    endereco: "Rua dos Patriotas, 100 – Ipiranga, São Paulo – SP",
    mapa: "Museu do Ipiranga",
    dicas: [
      "Tem dias de entrada gratuita, com retirada na bilheteria no próprio dia.",
      "Fecha às segundas. Confira horários no site oficial.",
    ],
    materia: "2026-12-04_014_museu-do-ipiranga",
    alt: "Fachada do Museu do Ipiranga e seus jardins",
  }),
  d("theatro-municipal-de-sao-paulo", {
    nome: "Theatro Municipal de São Paulo",
    cidade: "São Paulo, SP",
    chamada: "Vitrais, lustres e o palco da Semana de 22.",
    regiao: "brasil",
    categorias: ["historia"],
    resumo: [
      "O Theatro Municipal impressiona logo na chegada, com arquitetura inspirada nos grandes teatros europeus: vitrais, escadarias, lustres e salões lindíssimos.",
      "Inaugurado em 1911, foi palco da Semana de Arte Moderna de 1922 e continua recebendo grandes espetáculos de ópera, balé e música.",
    ],
    destaques: ["Inaugurado em 1911", "Palco da Semana de Arte Moderna de 1922", "Visitas educativas gratuitas"],
    endereco: "Praça Ramos de Azevedo, Centro, São Paulo – SP",
    mapa: "Theatro Municipal de São Paulo",
    dicas: ["As visitas educativas gratuitas precisam de reserva."],
    materia: "2026-12-04_017_teatro-municipal-sp",
    alt: "Escadaria e lustres no interior do Theatro Municipal de São Paulo",
  }),
  d("chale-em-chapeco", {
    nome: "Chalé Alto do Refúgio",
    cidade: "Chapecó, SC",
    chamada: "Um refúgio no alto para desacelerar.",
    regiao: "brasil",
    categorias: ["natureza"],
    resumo: [
      "No oeste catarinense eu encontrei um chalé com vista e silêncio de sobra, perfeito para um fim de semana a dois.",
      "É o tipo de viagem em que o melhor programa é não ter programa: café da manhã demorado, paisagem e descanso.",
    ],
    endereco: "Chapecó – SC",
    mapa: "Chalé Alto do Refúgio Chapecó",
    dicas: ["Reserve com antecedência em feriados.", "Leve agasalho: as noites costumam ser frias."],
    alt: "Chalé de madeira com vista em Chapecó",
    exemplo: true,
  }),

  // ---------------- MUNDO ----------------
  d("mosteiro-dos-jeronimos-lisboa", {
    nome: "Mosteiro dos Jerónimos",
    cidade: "Lisboa, Portugal",
    chamada: "De cair o queixo por dentro e por fora.",
    regiao: "mundo",
    categorias: ["historia"],
    resumo: [
      "Em Belém fica o Mosteiro dos Jerónimos, um dos monumentos mais famosos de Portugal. Bem pertinho estão a Torre de Belém e a casa de pastel de nata mais conhecida de Lisboa.",
      "De Lisboa dá para ir até Queluz e Nazaré em passeios de um dia.",
    ],
    endereco: "Belém, Lisboa – Portugal",
    mapa: "Mosteiro dos Jerónimos Lisboa",
    dicas: [
      "Compre o ingresso com antecedência no site oficial.",
      "Use sapato confortável: Lisboa tem muita subida.",
    ],
    alt: "Claustro do Mosteiro dos Jerónimos em Lisboa",
    exemplo: true,
  }),
];

export function getDestino(slug: string) {
  return destinos.find((d) => d.slug === slug);
}
