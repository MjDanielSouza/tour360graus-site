// Prepara as fotos das matérias a partir dos carrosséis (mesmas fotos, sem o texto por cima).
// Lê 02_CONTEUDOS/<conteúdo>/edicao/slides.json e as fotos da 2.BRUTAS no Google Drive (G:).
// Saída: public/images/materias/<slug>/NN.jpg (1080x1350, ~150–250 KB). Não escreve nada fora do site.
// Uso: npm run importar-materias [-- --refazer]
import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import path from "node:path";

const CONTEUDOS = path.resolve("../../02_CONTEUDOS");
const DRIVE = process.env.DRIVE_MILENA || "G:/Meu Drive/02_PRODUTORA/CLIENTES/MILENA_360";
const refazer = process.argv.includes("--refazer");

// slug da matéria → pasta local do carrossel
const MAPA = {
  "witmarsum-em-um-dia": "2026-12-10_022_carrossel-witmarsum",
  "o-que-fazer-em-sao-paulo": "2026-12-10_023_carrossel-o-que-fazer-sao-paulo",
  "5-restaurantes-em-curitiba": "2026-12-10_024_5-restaurantes-curitiba",
};

const W = 1080, H = 1350;
let feitos = 0, pulados = 0, faltas = [];

for (const [slug, pasta] of Object.entries(MAPA)) {
  const arq = path.join(CONTEUDOS, pasta, "edicao", "slides.json");
  if (!existsSync(arq)) { faltas.push(`${slug}: sem ${arq}`); continue; }
  const cfg = JSON.parse(readFileSync(arq, "utf-8"));
  const brutas = cfg.fotos || path.join(DRIVE, cfg.pasta, "2.BRUTAS");
  const destino = path.join("public/images/materias", slug);
  mkdirSync(destino, { recursive: true });
  const nomes = existsSync(brutas) ? readdirSync(brutas) : [];

  cfg.slides.forEach((s, i) => {
    if (!s.midia) return;
    const saida = path.join(destino, `${String(i + 1).padStart(2, "0")}.jpg`);
    if (existsSync(saida) && !refazer) { pulados++; return; }
    // o nome no JSON pode vir com acentos em outra normalização: compara em NFC
    const nome = nomes.find((n) => n.normalize("NFC") === s.midia.normalize("NFC"));
    if (!nome) { faltas.push(`${slug} slide ${i + 1}: não achei "${s.midia}" em ${brutas}`); return; }
    const entrada = path.join(brutas, nome);
    const [fx, fy] = s.foco || [0.5, 0.5];
    const z = s.zoom || 1;
    const filtro = `scale=${Math.round(W * z)}:${Math.round(H * z)}:force_original_aspect_ratio=increase,crop=${W}:${H}:(iw-${W})*${fx}:(ih-${H})*${fy}`;
    const ehVideo = /\.(mp4|mov|m4v)$/i.test(nome);
    const t = ehVideo ? (s.trecho ? (s.trecho[0] + s.trecho[1]) / 2 : 1) : null;
    const args = ["-hide_banner", "-loglevel", "error", "-y", ...(t !== null ? ["-ss", String(t)] : []), "-i", entrada, "-frames:v", "1", "-vf", filtro, "-q:v", "4", saida];
    execFileSync("ffmpeg", args, { stdio: "inherit" });
    feitos++;
  });
}

console.log(`Matérias: ${feitos} fotos geradas, ${pulados} já existiam.`);
if (faltas.length) console.log("Faltando:\n- " + faltas.join("\n- "));
