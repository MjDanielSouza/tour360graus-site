// Monta o vídeo do topo do site: compilado curto de vários clipes (ex.: Envato licenciado).
// Lê a lista abaixo (arquivos em _envato/, fora do repositório) e gera, sem áudio:
//   public/videos/hero.mp4 (H.264, 1280x720, ~3–5 MB) · public/videos/hero.webm (VP9) · public/videos/hero.jpg (pôster)
// Cada clipe entra ~3 s, com dissolve de 0,6 s entre eles. Depois: preencher site.heroVideo em content/site.ts.
// Uso: npm run montar-hero
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";

// [arquivo, segundo de início dentro do clipe, nome do lugar, cidade/país] — o nome aparece na tela, sincronizado
const CLIPES = [
  ["_envato/cristo/clipe.mp4", 1, "Cristo Redentor", "Rio de Janeiro, Brasil"],
  ["_envato/santorini-domo/clipe.mp4", 4.6, "Oia", "Santorini, Grécia"],
  ["_envato/coliseu/clipe.mp4", 9, "Coliseu", "Roma, Itália"],
  ["_envato/eiffel/clipe.mp4", 2, "Torre Eiffel", "Paris, França"],
  ["_envato/capadocia/clipe.mp4", 18, "Balões da Capadócia", "Turquia"],
  ["_envato/jb-por-do-sol/clipe.mov", 2, "Jardim Botânico", "Curitiba, Brasil"],
];
const DUR = 3.2, FADE = 0.6, W = 1280, H = 720, FPS = 30;

const faltam = CLIPES.filter(([f]) => !existsSync(f));
if (faltam.length) {
  console.error("Faltam os clipes:\n- " + faltam.map(([f]) => f).join("\n- "));
  process.exit(1);
}
mkdirSync("public/videos", { recursive: true });

const entradas = CLIPES.flatMap(([f, ini]) => ["-ss", String(ini), "-t", String(DUR), "-i", f]);
const prep = CLIPES.map(
  (_, i) => `[${i}:v]scale=${W}:${H}:force_original_aspect_ratio=increase,crop=${W}:${H},fps=${FPS},setsar=1,format=yuv420p,settb=AVTB[v${i}]`,
).join(";");
let cadeia = "", ant = "v0";
for (let i = 1; i < CLIPES.length; i++) {
  const off = (i * (DUR - FADE)).toFixed(2);
  const out = i === CLIPES.length - 1 ? "saida" : `x${i}`;
  cadeia += `;[${ant}][v${i}]xfade=transition=fade:duration=${FADE}:offset=${off}[${out}]`;
  ant = out;
}
const filtro = prep + cadeia;
const base = ["-hide_banner", "-loglevel", "error", "-y", ...entradas, "-filter_complex", filtro, "-map", "[saida]", "-an"];

execFileSync("ffmpeg", [...base, "-c:v", "libx264", "-profile:v", "high", "-level", "4.0", "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "26", "-movflags", "+faststart", "public/videos/hero.mp4"], { stdio: "inherit" });
execFileSync("ffmpeg", [...base, "-c:v", "libvpx-vp9", "-pix_fmt", "yuv420p", "-b:v", "0", "-crf", "38", "-row-mt", "1", "public/videos/hero.webm"], { stdio: "inherit" });
execFileSync("ffmpeg", ["-hide_banner", "-loglevel", "error", "-y", "-ss", "0.5", "-i", "public/videos/hero.mp4", "-frames:v", "1", "-q:v", "4", "public/videos/hero.jpg"], { stdio: "inherit" });
writeFileSync(
  "content/hero-lugares.json",
  JSON.stringify({ trecho: +(DUR - FADE).toFixed(2), fade: FADE, lugares: CLIPES.map(([, , nome, local]) => ({ nome, local })) }, null, 2) + "\n",
);
console.log("Vídeo do topo pronto em public/videos/ (hero.mp4, hero.webm, hero.jpg) + content/hero-lugares.json.");
