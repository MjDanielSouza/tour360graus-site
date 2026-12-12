// Gera as imagens do site a partir das matérias em 02_CONTEUDOS (só lê de lá, nunca altera).
//
//   npm run importar-midia            → gera o que ainda não existe
//   npm run importar-midia -- --refazer   → refaz tudo
//   npm run importar-midia -- --folhas    → também gera folhas de contato em scripts/_folhas/
//
// Para cada destino com `materia` em content/destinos.ts:
//   1. Foto do lugar (4:5, 1080x1350) → public/images/destinos/<slug>.jpg
//      Fonte: a 1ª foto (F*.jpg) dos brutos; se não houver, um quadro do 1º vídeo bruto (B*), a 40% da duração.
//      Brutos não têm legenda gravada, por isso não usamos o vídeo final.
//   2. Capa vertical (9:16, 720x1280) → public/images/reels/<slug>.jpg
//      Fonte: a capa aprovada em export/ (*capa*.jpg); se não houver, a mesma fonte do item 1.
//
// Para escolher outra foto ou outro momento, edite scripts/midia.json, por exemplo:
//   { "hard-rock-cafe-curitiba": { "fonte": "brutos/F04_foto.jpg" },
//     "mercado-municipal-de-curitiba": { "fonte": "brutos/B03_bruta.mp4", "tempo": 2.5 } }
// Precisa de ffmpeg e ffprobe no PATH.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const raiz = path.resolve(import.meta.dirname, "..");
const conteudos = path.resolve(raiz, "../../02_CONTEUDOS");
const refazer = process.argv.includes("--refazer");
const folhas = process.argv.includes("--folhas");

// Lê os pares slug → materia direto do arquivo de conteúdo (sem precisar compilar TypeScript)
const fonteTs = readFileSync(path.join(raiz, "content/destinos.ts"), "utf8");
const pares = [...fonteTs.matchAll(/d\("([^"]+)",\s*\{[\s\S]*?materia:\s*"([^"]+)"/g)].map((m) => ({ slug: m[1], materia: m[2] }));
const ajustes = existsSync(path.join(raiz, "scripts/midia.json")) ? JSON.parse(readFileSync(path.join(raiz, "scripts/midia.json"), "utf8")) : {};

const pasta = (p) => (mkdirSync(p, { recursive: true }), p);
const dirDestinos = pasta(path.join(raiz, "public/images/destinos"));
const dirReels = pasta(path.join(raiz, "public/images/reels"));

const ffmpeg = (args) => execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: "inherit" });
const duracao = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim()) || 0;
const ehVideo = (f) => /\.(mp4|mov|m4v)$/i.test(f);
const ehFoto = (f) => /\.(jpe?g|png|webp)$/i.test(f);

function recorte(w, h) {
  // cobre e corta no centro, levemente acima do meio (fachadas e rostos costumam estar no terço superior)
  return `scale=${w}:${h}:force_original_aspect_ratio=increase,crop=${w}:${h}:(iw-${w})/2:(ih-${h})*0.4`;
}

function gerar(fonte, tempo, saida, w, h) {
  const entrada = ehVideo(fonte) ? ["-ss", String(tempo ?? Math.max(0, duracao(fonte) * 0.4)), "-i", fonte] : ["-i", fonte];
  ffmpeg([...entrada, "-frames:v", "1", "-vf", recorte(w, h), "-q:v", "4", saida]);
}

let feitos = 0;
for (const { slug, materia } of pares) {
  const dir = path.join(conteudos, materia);
  if (!existsSync(dir)) {
    console.warn(`! ${slug}: pasta ${materia} não encontrada`);
    continue;
  }
  const brutos = existsSync(path.join(dir, "brutos")) ? readdirSync(path.join(dir, "brutos")).sort() : [];
  const ajuste = ajustes[slug] ?? {};
  let fonte = ajuste.fonte ? path.join(dir, ajuste.fonte) : undefined;
  if (!fonte) {
    const foto = brutos.find((f) => /^F\d+/i.test(f) && ehFoto(f));
    const video = brutos.find((f) => /^B\d+/i.test(f) && ehVideo(f));
    fonte = foto ? path.join(dir, "brutos", foto) : video ? path.join(dir, "brutos", video) : undefined;
  }
  const exports = existsSync(path.join(dir, "export")) ? readdirSync(path.join(dir, "export")) : [];
  const capa = exports.find((f) => /capa.*\.jpe?g$/i.test(f)) ?? exports.find((f) => / - 01\.jpe?g$/i.test(f));

  const saidaFoto = path.join(dirDestinos, `${slug}.jpg`);
  const saidaReel = path.join(dirReels, `${slug}.jpg`);
  try {
    if (fonte && (refazer || !existsSync(saidaFoto))) {
      gerar(fonte, ajuste.tempo, saidaFoto, 1080, 1350);
      console.log(`✓ ${slug} ← ${path.relative(dir, fonte)}`);
      feitos++;
    }
    if (refazer || !existsSync(saidaReel)) {
      const f = capa ? path.join(dir, "export", capa) : fonte;
      if (f) gerar(f, ajuste.tempo, saidaReel, 720, 1280);
    }
  } catch (e) {
    console.warn(`! ${slug}: ${e.message}`);
  }

  if (folhas && brutos.length) {
    const dirF = pasta(path.join(raiz, "scripts/_folhas", slug));
    brutos.filter((f) => ehFoto(f) || ehVideo(f)).slice(0, 24).forEach((f, i) => {
      const o = path.join(dirF, `${String(i + 1).padStart(2, "0")}.jpg`);
      const src = path.join(dir, "brutos", f);
      const ent = ehVideo(f) ? ["-ss", String(duracao(src) * 0.4), "-i", src] : ["-i", src];
      ffmpeg([...ent, "-frames:v", "1", "-vf", "scale=200:200:force_original_aspect_ratio=decrease,pad=200:200:(ow-iw)/2:(oh-ih)/2", o]);
    });
    ffmpeg(["-framerate", "1", "-i", path.join(dirF, "%02d.jpg"), "-vf", "tile=6x4", "-frames:v", "1", path.join(raiz, "scripts/_folhas", `${slug}.jpg`)]);
  }
}
console.log(`\n${feitos} fotos geradas. Rode "npm run build" para o site usar as imagens novas.`);
