"""Converte os textos da marca em desenho (paths SVG) com as fontes reais.

Assim o logo e as imagens não dependem de fonte instalada no computador.
Uso: python scripts/letreiro.py  → scripts/letreiro.json (lido por gerar-marca.mjs)
Fontes (OFL) em scripts/fontes/: Bricolage Grotesque variável (opsz, wdth, wght) e Inter.
"""
import json
from pathlib import Path

from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

AQUI = Path(__file__).parent
TAM = 100  # tudo sai em corpo 100; o gerar-marca.mjs escala


def instancia(arquivo, eixos):
    f = TTFont(AQUI / "fontes" / arquivo)
    if "fvar" in f:
        validos = {a.axisTag for a in f["fvar"].axes}
        f = instantiateVariableFont(f, {k: v for k, v in eixos.items() if k in validos})
    return f


def texto(fonte, s, tracking=0.0):
    """tracking em em (0.02 = +2%). Retorna d (baseline em y=0), largura, topo e base."""
    gs = fonte.getGlyphSet()
    cmap = fonte.getBestCmap()
    upm = fonte["head"].unitsPerEm
    esc = TAM / upm
    pen = SVGPathPen(gs)
    caixa = BoundsPen(gs)
    x = 0.0
    for i, ch in enumerate(s):
        g = cmap[ord(ch)]
        for p in (pen, caixa):
            g_ = gs[g]
            g_.draw(TransformPen(p, (esc, 0, 0, -esc, x, 0)))
        x += gs[g].width * esc
        if i < len(s) - 1:
            x += tracking * TAM
    b = caixa.bounds or (0, 0, 0, 0)
    return {"d": pen.getCommands(), "w": round(x, 2), "topo": round(b[1], 2), "base": round(b[3], 2)}


cond = instancia("BricolageGrotesque-latin.woff2", {"wdth": 75, "opsz": 96, "wght": 800})
inter = instancia("Inter-latin.woff2", {"wght": 600, "opsz": 14})

saida = {
    "TOUR": texto(cond, "TOUR", 0.02),
    "TOUR_": texto(cond, "TOUR ", 0.0),
    "360": texto(cond, "360", -0.01),
    "grau": texto(cond, "°"),
    "sub": texto(inter, "TURISMO · LAZER · GASTRONOMIA", 0.32),
    "frase": texto(cond, "SEU PRÓXIMO DESTINO COMEÇA AQUI.", 0.01),
    "dominio": texto(inter, "tour360graus.com", 0.02),
}
(AQUI / "letreiro.json").write_text(json.dumps(saida), encoding="utf-8")
print("letreiro.json:", ", ".join(f"{k} {v['w']:.0f}" for k, v in saida.items()))
