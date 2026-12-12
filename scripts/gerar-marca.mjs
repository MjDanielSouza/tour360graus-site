// Marca v2 — estilo ícone Apple: vidro, profundidade e brilho especular.
// Gera os arquivos da marca (SVG e PNG), o favicon e a imagem de compartilhamento.
// Uso: npm run gerar-marca
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const C = 256; // centro do ícone (viewBox 512)

function marcas({ r1, r2, r1c, r2c, cor, opac, corCardeal, larg = 5, largC = 12, filtro = "" }) {
  return Array.from({ length: 36 }, (_, i) => {
    const c = i % 9 === 0;
    return `<line x1="${C}" y1="${C - (c ? r2c : r2)}" x2="${C}" y2="${C - (c ? r1c : r1)}" stroke="${c ? corCardeal : cor}" stroke-opacity="${c ? 1 : opac}" stroke-width="${c ? largC : larg}" stroke-linecap="round" transform="rotate(${i * 10} ${C} ${C})" ${c && filtro ? `filter="url(#${filtro})"` : ""}/>`;
  }).join("");
}

// pin: ponta em y=352, cabeça centrada em (256,236), raio 64
const PIN = `M256 356 C226 322 192 288 192 236 A64 64 0 1 1 320 236 C320 288 286 322 256 356 Z`;
const PIN_BRILHO = `M214 214 C222 186 246 174 266 176 C244 184 228 200 222 226 Z`;

// ---------- A: NOITE (vidro escuro, aurora laranja/verde) ----------
const vidroEscuro = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<title>Tour 360 Graus</title>
<defs>
  <clipPath id="sq"><rect width="512" height="512" rx="116"/></clipPath>
  <linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1C2B4D"/><stop offset="1" stop-color="#070C18"/></linearGradient>
  <filter id="nevoa" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="52"/></filter>
  <filter id="brilho" x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  <filter id="sombra" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="10"/></filter>
  <radialGradient id="esfera" cx=".34" cy=".28" r=".85"><stop offset="0" stop-color="#fff" stop-opacity=".30"/><stop offset=".45" stop-color="#fff" stop-opacity=".08"/><stop offset="1" stop-color="#fff" stop-opacity=".03"/></radialGradient>
  <radialGradient id="esferaBase" cx=".5" cy="1" r=".75"><stop offset="0" stop-color="#2E9E4F" stop-opacity=".45"/><stop offset="1" stop-color="#2E9E4F" stop-opacity="0"/></radialGradient>
  <linearGradient id="borda" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".85"/><stop offset=".5" stop-color="#fff" stop-opacity=".12"/><stop offset="1" stop-color="#fff" stop-opacity=".35"/></linearGradient>
  <linearGradient id="reflexo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".75"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
  <linearGradient id="pin" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#FFE27A"/><stop offset=".45" stop-color="#FFC928"/><stop offset="1" stop-color="#F26B1D"/></linearGradient>
  <radialGradient id="furo" cx=".5" cy=".35" r=".7"><stop offset="0" stop-color="#0B1220"/><stop offset="1" stop-color="#22304F"/></radialGradient>
  <clipPath id="clipEsfera"><circle cx="${C}" cy="${C}" r="146"/></clipPath>
  <linearGradient id="aro" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity=".04"/></linearGradient>
</defs>
<g clip-path="url(#sq)">
  <rect width="512" height="512" fill="url(#fundo)"/>
  <circle cx="120" cy="96" r="150" fill="#F26B1D" opacity=".55" filter="url(#nevoa)"/>
  <circle cx="420" cy="440" r="170" fill="#2E9E4F" opacity=".55" filter="url(#nevoa)"/>
  <circle cx="440" cy="110" r="90" fill="#FFC928" opacity=".25" filter="url(#nevoa)"/>
  <!-- aro de vidro com as 36 marcas -->
  <circle cx="${C}" cy="${C}" r="200" fill="none" stroke="url(#aro)" stroke-width="34"/>
  <circle cx="${C}" cy="${C}" r="217" fill="none" stroke="#fff" stroke-opacity=".22" stroke-width="1.5"/>
  ${marcas({ r1: 190, r2: 210, r1c: 184, r2c: 214, cor: "#fff", opac: 0.55, corCardeal: "#FF8A3D", larg: 4, largC: 9, filtro: "brilho" })}
  <!-- esfera de vidro (globo) -->
  <circle cx="${C}" cy="${C}" r="146" fill="#0B1220" fill-opacity=".35"/>
  <circle cx="${C}" cy="${C}" r="146" fill="url(#esferaBase)"/>
  <circle cx="${C}" cy="${C}" r="146" fill="url(#esfera)"/>
  <g clip-path="url(#clipEsfera)" fill="none" stroke="#fff" stroke-opacity=".16" stroke-width="2">
    <ellipse cx="${C}" cy="${C}" rx="60" ry="146"/><ellipse cx="${C}" cy="${C}" rx="112" ry="146"/>
    <ellipse cx="${C}" cy="${C}" rx="146" ry="46"/><ellipse cx="${C}" cy="${C - 92}" rx="112" ry="22"/><ellipse cx="${C}" cy="${C + 92}" rx="112" ry="22"/>
  </g>
  <circle cx="${C}" cy="${C}" r="145" fill="none" stroke="url(#borda)" stroke-width="2.5"/>
  <ellipse cx="200" cy="160" rx="78" ry="34" transform="rotate(-28 200 160)" fill="url(#reflexo)" opacity=".55"/>
  <!-- pin 3D -->
  <ellipse cx="${C}" cy="362" rx="44" ry="11" fill="#000" opacity=".55" filter="url(#sombra)"/>
  <path d="${PIN}" fill="url(#pin)"/>
  <path d="${PIN}" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2"/>
  <path d="${PIN_BRILHO}" fill="#fff" opacity=".6"/>
  <circle cx="${C}" cy="236" r="24" fill="url(#furo)"/>
  <circle cx="${C}" cy="236" r="24" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="2"/>
  <!-- realce da borda do ícone -->
  <rect x="1.5" y="1.5" width="509" height="509" rx="114.5" fill="none" stroke="#fff" stroke-opacity=".14" stroke-width="3"/>
</g>
</svg>`;

// ---------- B: LUZ (vidro fosco claro sobre orbe colorido) ----------
const vidroClaro = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
<title>Tour 360 Graus</title>
<defs>
  <clipPath id="sq"><rect width="512" height="512" rx="116"/></clipPath>
  <linearGradient id="fundo" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFFFFF"/><stop offset="1" stop-color="#E3E9F2"/></linearGradient>
  <filter id="nevoa" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="38"/></filter>
  <filter id="sombra" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="14"/></filter>
  <filter id="sombraPin" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="8"/></filter>
  <linearGradient id="vidro" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity=".28"/></linearGradient>
  <linearGradient id="borda" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="1"/><stop offset=".6" stop-color="#fff" stop-opacity=".2"/><stop offset="1" stop-color="#fff" stop-opacity=".6"/></linearGradient>
  <linearGradient id="pin" x1=".2" y1="0" x2=".8" y2="1"><stop offset="0" stop-color="#2A3B63"/><stop offset=".55" stop-color="#131C2E"/><stop offset="1" stop-color="#05080F"/></linearGradient>
  <radialGradient id="furo" cx=".5" cy=".3" r=".8"><stop offset="0" stop-color="#FFE27A"/><stop offset="1" stop-color="#F26B1D"/></radialGradient>
  <clipPath id="clipDisco"><circle cx="${C}" cy="${C}" r="168"/></clipPath>
</defs>
<g clip-path="url(#sq)">
  <rect width="512" height="512" fill="url(#fundo)"/>
  <!-- orbe colorido atrás do vidro -->
  <g filter="url(#nevoa)">
    <circle cx="196" cy="206" r="110" fill="#F26B1D"/>
    <circle cx="318" cy="200" r="96" fill="#FFC928"/>
    <circle cx="272" cy="320" r="112" fill="#2E9E4F"/>
  </g>
  <!-- disco de vidro fosco -->
  <circle cx="${C}" cy="${C + 10}" r="170" fill="#0B1220" opacity=".12" filter="url(#sombra)"/>
  <circle cx="${C}" cy="${C}" r="168" fill="url(#vidro)"/>
  <g clip-path="url(#clipDisco)">
    <ellipse cx="190" cy="120" rx="150" ry="60" transform="rotate(-20 190 120)" fill="#fff" opacity=".45"/>
  </g>
  <circle cx="${C}" cy="${C}" r="167" fill="none" stroke="url(#borda)" stroke-width="3"/>
  ${marcas({ r1: 140, r2: 156, r1c: 134, r2c: 160, cor: "#0B1220", opac: 0.35, corCardeal: "#F26B1D", larg: 3.5, largC: 8 })}
  <!-- pin de vidro escuro -->
  <ellipse cx="${C}" cy="360" rx="40" ry="10" fill="#0B1220" opacity=".35" filter="url(#sombraPin)"/>
  <path d="${PIN}" fill="url(#pin)"/>
  <path d="${PIN}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2"/>
  <path d="${PIN_BRILHO}" fill="#fff" opacity=".35"/>
  <circle cx="${C}" cy="236" r="24" fill="url(#furo)"/>
  <rect x="1.5" y="1.5" width="509" height="509" rx="114.5" fill="none" stroke="#0B1220" stroke-opacity=".06" stroke-width="3"/>
</g>
</svg>`;

const corpo = (svg) => svg.replace(/^<svg[^>]*>/, "").replace(/<\/svg>$/, "").replace(/<title>.*?<\/title>/, "");

// Letreiro "Bússola" (tipografia A, aprovada em 2026-12-11): Bricolage Grotesque condensada (wdth 75, opsz 96, 800),
// maiúsculas, empilhada: TOUR na largura exata do 360, ° em laranja. Texto em desenho: npm run letreiro gera letreiro.json.
const L = JSON.parse(readFileSync(new URL("./letreiro.json", import.meta.url), "utf-8"));
const peca = (k, x, base, tam, cor) => `<path transform="translate(${x.toFixed(2)} ${base.toFixed(2)}) scale(${(tam / 100).toFixed(4)})" fill="${cor}" d="${L[k].d}"/>`;

function empilhado(x, y, s2, cor, corSub, sub = true) {
  const s1 = (s2 * L["360"].w) / L.TOUR.w;
  const b1 = y - (L.TOUR.topo * s1) / 100;
  const b2 = b1 + 0.13 * s2 - (L["360"].topo * s2) / 100;
  const w = (L["360"].w * s2) / 100;
  let svg = peca("TOUR", x, b1, s1, cor) + peca("360", x, b2, s2, cor) + peca("grau", x + w + 0.02 * s2, b2, s2, "#F26B1D");
  let h = b2 - y, largura = w + 0.02 * s2 + (L.grau.w * s2) / 100;
  if (sub) {
    const ss = (largura * 100) / L.sub.w; // subtítulo na largura do bloco
    const bs = b2 + 0.16 * s2 - (L.sub.topo * ss) / 100;
    svg += peca("sub", x, bs, ss, corSub);
    h = bs - y;
  }
  return { svg, w: largura, h };
}

const lockup = (simbolo, fundo, texto, sub) => {
  const t = empilhado(276, 52, 118, texto, sub);
  const W = Math.ceil(276 + t.w + 52);
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} 260">
<title>Tour 360 Graus</title>
<rect width="${W}" height="260" rx="40" fill="${fundo}"/>
<svg x="36" y="30" width="200" height="200" viewBox="0 0 512 512">${corpo(simbolo)}</svg>
<g transform="translate(0 ${((260 - 52 * 2 - t.h) / 2).toFixed(2)})">${t.svg}</g>
</svg>`;
};

// ---------- saídas (marca v2 aprovada em 2026-12-11: NOITE = principal, LUZ = fundo claro) ----------
const sharp = (await import("sharp")).default;

// sem cantos arredondados: para avatar redondo do Instagram e apple-icon (o iOS arredonda sozinho)
const quadrado = (svg) => svg.replace('rx="116"', 'rx="0"').replace(/<rect x="1\.5"[^>]*\/>/, "");
const png = (svg, arquivo, w, h = w) => sharp(Buffer.from(svg), { density: 300 }).resize(w, h).png().toFile(arquivo);

const ogT = empilhado(500, 150, 210, "#FFFFFF", "#B9C3D6", false);
const ogFrase = 580 * 100 / L.frase.w;
const ogBase = 150 + ogT.h + 56;
const og = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630">
<defs><filter id="ogN" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="90"/></filter></defs>
<rect width="1200" height="630" fill="#0B1220"/>
<circle cx="160" cy="80" r="260" fill="#F26B1D" opacity=".35" filter="url(#ogN)"/>
<circle cx="1100" cy="600" r="300" fill="#2E9E4F" opacity=".35" filter="url(#ogN)"/>
<svg x="90" y="135" width="360" height="360" viewBox="0 0 512 512">${corpo(vidroEscuro)}</svg>
${ogT.svg}
${peca("frase", 502, ogBase, ogFrase, "#FFC928")}
${peca("dominio", 503, ogBase + 52, 26, "#B9C3D6")}
</svg>`;

mkdirSync("public/marca", { recursive: true });
writeFileSync("public/marca/tour360-simbolo.svg", vidroEscuro);
writeFileSync("public/marca/tour360-simbolo-claro.svg", vidroClaro);
writeFileSync("public/marca/tour360-logo-escuro.svg", lockup(vidroEscuro, "#0B1220", "#FFFFFF", "#B9C3D6"));
writeFileSync("public/marca/tour360-logo-claro.svg", lockup(vidroClaro, "#FFFFFF", "#0B1220", "#44506A"));
writeFileSync("app/icon.svg", vidroEscuro);
await png(quadrado(vidroEscuro), "app/apple-icon.png", 180);
await png(quadrado(vidroEscuro), "public/marca/tour360-instagram-perfil.png", 1080);
await png(vidroEscuro, "public/marca/tour360-simbolo.png", 1024);
await png(vidroClaro, "public/marca/tour360-simbolo-claro.png", 1024);
await png(og, "public/og.png", 1200, 630);
console.log("Marca gerada: public/marca, app/icon.svg, app/apple-icon.png, public/og.png");
