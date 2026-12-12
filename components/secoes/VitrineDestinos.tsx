"use client";

import { AnimatePresence, LayoutGroup, motion } from "framer-motion";
import { useMemo, useState } from "react";
import { useParametroUrl } from "@/lib/hooks";
import type { Categoria, Destino, Regiao } from "@/content/types";
import { rotuloCategoria, rotuloRegiao } from "@/lib/rotulos";
import { track } from "@/lib/track";
import { CardDestino } from "../CardDestino";

const ordemRegioes: Regiao[] = ["curitiba", "regiao-metropolitana", "brasil", "mundo"];
const ordemCategorias: Categoria[] = ["gastronomia", "natureza", "historia", "eventos", "aventura"];

function Chip({
  ativo,
  onClick,
  children,
  contagem,
  claro,
}: {
  ativo: boolean;
  onClick: () => void;
  children: React.ReactNode;
  contagem: number;
  claro: boolean;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={ativo}
      className={`relative rounded-full px-4 py-2 text-sm font-semibold transition ${
        ativo ? "text-tinta" : claro ? "text-tinta-suave hover:bg-tinta/5 hover:text-tinta" : "text-claro-suave hover:bg-white/10 hover:text-white"
      }`}
    >
      {ativo && (
        <motion.span
          layoutId={`chip-${claro}`}
          className="absolute inset-0 -z-10 rounded-full bg-amarelo"
          transition={{ type: "spring", stiffness: 500, damping: 40 }}
        />
      )}
      {children}
      <span className={`ml-1.5 text-xs ${ativo ? "text-tinta/70" : "opacity-60"}`}>{contagem}</span>
    </button>
  );
}

/**
 * Grade de destinos com filtro por região e categoria.
 * Filtros com contagem zero somem sozinhos.
 */
export function VitrineDestinos({ destinos, limite, claro = true }: { destinos: Destino[]; limite?: number; claro?: boolean }) {
  const [regiao, setRegiao] = useState<Regiao | "todas">("todas");
  // ?tipo=gastronomia na URL (vindo dos cartões de categoria da home) já abre filtrado
  const tipoUrl = useParametroUrl("tipo");
  const [escolhida, setCategoria] = useState<Categoria | "todas" | null>(null);
  const categoria: Categoria | "todas" =
    escolhida ?? (tipoUrl && destinos.some((d) => d.categorias.includes(tipoUrl as Categoria)) ? (tipoUrl as Categoria) : "todas");

  const porRegiao = (r: Regiao | "todas") => destinos.filter((d) => r === "todas" || d.regiao === r);
  const regioes = ordemRegioes.filter((r) => porRegiao(r).length > 0);
  const categorias = ordemCategorias.filter((c) => porRegiao(regiao).some((d) => d.categorias.includes(c)));

  const filtrados = useMemo(
    () => porRegiao(regiao).filter((d) => categoria === "todas" || d.categorias.includes(categoria)),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [destinos, regiao, categoria],
  );
  const [verTodos, setVerTodos] = useState(false);
  const visiveis = limite && !verTodos ? filtrados.slice(0, limite) : filtrados;

  return (
    <div>
      <div className="grid gap-3" role="group" aria-label="Filtrar destinos">
        <LayoutGroup id="regiao">
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Região">
            <span className={`mr-2 text-sm font-bold ${claro ? "text-tinta" : "text-white"}`}>Onde</span>
            <div className="isolate flex flex-wrap gap-1">
              <Chip claro={claro} ativo={regiao === "todas"} contagem={destinos.length} onClick={() => { setRegiao("todas"); setCategoria("todas"); }}>
                Todos
              </Chip>
              {regioes.map((r) => (
                <Chip
                  key={r}
                  claro={claro}
                  ativo={regiao === r}
                  contagem={porRegiao(r).length}
                  onClick={() => {
                    setRegiao(r);
                    setCategoria("todas");
                    track("filtro_destinos", { regiao: r, categoria: "todas" });
                  }}
                >
                  {rotuloRegiao[r]}
                </Chip>
              ))}
            </div>
          </div>
        </LayoutGroup>
        <LayoutGroup id="categoria">
          <div className="flex flex-wrap items-center gap-1" role="group" aria-label="Categoria">
            <span className={`mr-2 text-sm font-bold ${claro ? "text-tinta" : "text-white"}`}>O quê</span>
            <div className="isolate flex flex-wrap gap-1">
              <Chip claro={claro} ativo={categoria === "todas"} contagem={porRegiao(regiao).length} onClick={() => setCategoria("todas")}>
                Tudo
              </Chip>
              {categorias.map((c) => (
                <Chip
                  key={c}
                  claro={claro}
                  ativo={categoria === c}
                  contagem={porRegiao(regiao).filter((d) => d.categorias.includes(c)).length}
                  onClick={() => {
                    setCategoria(c);
                    track("filtro_destinos", { regiao, categoria: c });
                  }}
                >
                  {rotuloCategoria[c]}
                </Chip>
              ))}
            </div>
          </div>
        </LayoutGroup>
      </div>

      <p className="sr-only" aria-live="polite">
        {filtrados.length} destinos encontrados
      </p>

      <motion.ul layout className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visiveis.map((d, i) => (
            <motion.li
              key={d.slug}
              layout
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, delay: Math.min(i, 6) * 0.03 }}
            >
              <CardDestino destino={d} prioridade={i < 3} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {limite && filtrados.length > limite && !verTodos && (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setVerTodos(true)}
            className={`rounded-full border-2 px-7 py-3 font-bold transition ${
              claro ? "border-tinta text-tinta hover:bg-tinta hover:text-white" : "border-white text-white hover:bg-white hover:text-tinta"
            }`}
          >
            Ver os {filtrados.length} destinos
          </button>
        </div>
      )}
    </div>
  );
}
