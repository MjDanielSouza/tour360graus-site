# Site Tour 360 Graus

Site oficial do @tour_360graus: guia de passeios em vídeo e página de parcerias.
Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion, exportado como site estático.
Domínio: **tour360graus.com** · Hospedagem: **GitHub Pages**.

## Rodar no computador

Precisa de Node 20 ou mais novo.

```powershell
npm install
npm run dev          # abre em http://localhost:3000
npm run build        # gera o site pronto na pasta out/
npm run preview      # serve a pasta out/ para conferir o build
npm run lint
```

## Onde fica cada coisa

| Pasta | O que tem |
|---|---|
| `content/` | **Todo o conteúdo do site.** É o único lugar que precisa ser editado no dia a dia. |
| `public/images/` | Fotos (destinos, reels, sobre, parceiros). |
| `public/videos/` | Vídeos locais (hero e cards). |
| `public/marca/` | Marca em SVG e PNG: símbolo (vidro Noite e Luz), logo horizontal escuro/claro e avatar do Instagram. |
| `components/` | Peças visuais. `secoes/` são as seções da home; `embeds/` são Reel, vídeo e 360°. |
| `app/` | Páginas: home, `/destinos`, `/destinos/[slug]`, `/roteiros`, `/para-negocios`, sitemap e robots. |
| `scripts/` | `importar-midia.mjs` (fotos das matérias) e `gerar-marca.mjs` (arquivos do logo). |

## Editar conteúdo (`content/`)

| Arquivo | O que muda |
|---|---|
| `site.ts` | **WhatsApp**, e-mail, Instagram, textos da hero e do "Quem somos", vídeo da hero, formatos de parceria. |
| `destinos.ts` | Os destinos. Cada um vira uma página em `/destinos/<slug>/`. |
| `eventos.ts` | Faixa "Agora em Curitiba". O campo `ate` faz o evento sumir sozinho depois da data. |
| `roteiros.ts` | Roteiros. Os 3 primeiros aparecem na home. |
| `reels.ts` | Vitrine de vídeos. Cole aqui o link de cada Reel publicado. |
| `faq.ts` | Perguntas frequentes. |
| `prova-social.ts` | Parceiros e depoimentos. **Começa vazio e a seção fica escondida** até ter dados reais. |
| `types.ts` | Formato de cada tipo de conteúdo (útil para migrar para um CMS depois). |

Os textos dos destinos vieram das legendas das matérias em `02_CONTEUDOS/`. Preços e horários ficaram de fora
de propósito, porque mudam. Destinos com `exemplo: true` ainda não têm matéria e mostram um aviso na página.

### WhatsApp

Em `content/site.ts`, preencha `whatsapp` só com dígitos, com DDI e DDD: `"5541999999999"`.
Enquanto estiver vazio, os botões abrem o WhatsApp para a pessoa escolher o contato.
As mensagens prontas estão em `lib/whatsapp.ts`.

### Bloco 360°

Em um destino, adicione:

```ts
tour360: { tipo: "iframe", src: "https://kuula.co/share/...", titulo: "Salão principal" },
// ou uma foto 360° (2:1) salva em /public/images/360/
tour360: { tipo: "equirretangular", imagem: "/images/360/salao.jpg", titulo: "Salão principal" },
```

Sem `tour360`, o bloco não aparece. Funciona com Kuula, Matterport, Google Street View e YouTube 360.

### Reel do Instagram

No destino: `reel: "https://www.instagram.com/reel/XXXX/"`. Na vitrine da home: mapa `linksInstagram` em `content/reels.ts`.
O embed do Instagram só carrega depois do clique.

### Vídeo local

`video: { mp4: "/videos/x.mp4", poster: "/images/x.jpg", formato: "vertical", alt: "..." }` num destino, ou `heroVideo` em `site.ts`.
O vídeo toca mudo quando aparece na tela e não toca sozinho para quem pediu menos movimento no sistema.

## Fotos

Cada destino procura duas imagens. Se o arquivo não existir, o site mostra um placeholder com gradiente e ícone.

| Arquivo | Formato | Uso |
|---|---|---|
| `public/images/destinos/<slug>.jpg` | 4:5, 1080x1350 | card e topo da página do destino |
| `public/images/reels/<slug>.jpg` | 9:16, 720x1280 | mosaico da hero e vitrine de Reels |
| `public/images/sobre/milena.jpg` | 4:5 | "Quem somos" (preencher `criadora.foto` em `site.ts`) |
| `public/images/parceiros/*.png` | logo com fundo transparente | prova social |

### Gerar as fotos a partir das matérias

```powershell
npm run importar-midia
```

O script só lê `02_CONTEUDOS` e nunca altera nada lá. Para cada destino com `materia`:

- **Foto do lugar:** a primeira foto (`F*.jpg`) dos brutos. Sem foto, um quadro do primeiro vídeo bruto (`B*`). Os brutos não têm legenda gravada.
- **Capa vertical:** a capa aprovada em `export/`.

Para escolher outra foto ou outro momento do vídeo, edite `scripts/midia.json` e rode `npm run importar-midia -- --refazer`.
Para ver as opções antes, rode `npm run importar-midia -- --folhas` e abra `scripts/_folhas/<slug>.jpg`.

## Marca

Marca v2 aprovada em 2026-12-11: ícone de vidro "Noite" (principal) e "Luz" (para fundo claro), gerados por `scripts/gerar-marca.mjs`. Ele também gera `app/icon.svg`, `app/apple-icon.png`, `public/og.png` e `public/marca/tour360-instagram-perfil.png`. Para regerar depois de mudar algo: Letreiro "Bússola": Bricolage Grotesque condensada (wdth 75), maiúsculas, convertida em desenho por `scripts/letreiro.py` (precisa de Python com fontTools e brotli; fontes OFL em `scripts/fontes/`). Os títulos h1/h2 do site usam o mesmo estilo (`app/globals.css`).
`npm run gerar-marca`. Para usar outro arquivo de logo, salve em `public/images/` e preencha `logo` em `site.ts`.

## Rastreamento

`lib/track.ts` tem a função `track()` chamada em todos os botões de WhatsApp, filtros, Reels e formulário.
Hoje ela não envia nada. Para ligar GA4 ou Meta Pixel, adicione o script no `app/layout.tsx` e descomente as linhas indicadas.

## Publicar

### GitHub Pages (escolhido)

1. Suba esta pasta como raiz de um repositório **público** (GitHub Pages grátis exige repositório público).
2. No repositório: **Settings > Pages > Source = GitHub Actions**.
3. Cada push na `main` roda `.github/workflows/deploy.yml`: lint, build e publicação.
4. Em **Settings > Pages > Custom domain**, confirme `tour360graus.com` e marque **Enforce HTTPS** quando liberar.

DNS na Hostinger (hPanel > Domínios > tour360graus.com > DNS):

| Tipo | Nome | Valor |
|---|---|---|
| A | @ | 185.199.108.153 |
| A | @ | 185.199.109.153 |
| A | @ | 185.199.110.153 |
| A | @ | 185.199.111.153 |
| CNAME | www | `<seu-usuario>.github.io` |

Apague registros A ou CNAME antigos de `@` e `www` que apontem para a Hostinger. A propagação leva de minutos a algumas horas.

### Netlify ou Cloudflare Pages

Build command `npm run build`, pasta de publicação `out`. Nada mais precisa mudar.

## Acessibilidade e desempenho

- Contraste AA nas cores de texto. Botões com texto branco usam o verde escuro `#1E7A3B`.
- Foco visível amarelo em tudo, link "Pular para o conteúdo", menu e diálogo navegáveis por teclado.
- `prefers-reduced-motion` desliga animações, mosaico, letreiro e autoplay de vídeo.
- Embeds (Instagram, 360°) e vídeos só carregam quando necessários.
