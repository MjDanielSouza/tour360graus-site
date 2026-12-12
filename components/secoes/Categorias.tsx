import Link from "next/link";
import type { Categoria, Destino } from "@/content/types";
import { Foto } from "../Foto";
import { Revelar } from "../Movimento";
import { RevelarImagem } from "../Movimento2";

const GRUPOS: { categoria: Categoria; titulo: string; texto: string }[] = [
  { categoria: "eventos", titulo: "Natal e eventos", texto: "Luzes, shows e o que só acontece nesta época." },
  { categoria: "gastronomia", titulo: "Onde comer", texto: "Cafés, confeitarias e restaurantes que valem a ida." },
  { categoria: "natureza", titulo: "Ao ar livre", texto: "Parques, campos de lavanda e passeios de um dia." },
  { categoria: "historia", titulo: "História e cultura", texto: "Museus, teatros e bairros com muita história." },
];

/** Quatro portas de entrada por tipo de passeio, em cartões altos com foto (estilo newzealand.com). */
export function Categorias({ destinos }: { destinos: Destino[] }) {
  return (
    <section aria-labelledby="categorias-titulo" className="bg-nevoa pb-20 pt-24 text-tinta sm:pb-28 sm:pt-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Revelar className="mb-12 grid gap-4 lg:grid-cols-[1fr_minmax(0,28rem)] lg:items-end">
          <h2 id="categorias-titulo" className="font-display text-5xl font-extrabold sm:text-7xl">
            Que passeio você quer hoje?
          </h2>
          <p className="text-lg text-tinta-suave">Escolha pelo clima do dia: comer bem, pegar sol, ver as luzes de Natal ou mergulhar na história.</p>
        </Revelar>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {GRUPOS.map((g, i) => {
            const lista = destinos.filter((d) => d.categorias.includes(g.categoria));
            const capa = lista.find((d) => d.capa.src) ?? lista[0];
            return (
              <li key={g.categoria}>
                <Revelar atraso={i * 0.08}>
                  <Link href={`/destinos/?tipo=${g.categoria}`} className="group block">
                    <RevelarImagem
                      className="aspect-[3/4] bg-noite-2"
                      sobre={
                        <>
                          <span className="absolute inset-0 bg-gradient-to-t from-noite/90 via-noite/10 to-transparent" />
                          <span className="absolute inset-x-0 bottom-0 p-6 font-display letreiro text-4xl font-extrabold text-white">
                            {g.titulo}
                          </span>
                        </>
                      }
                    >
                      <Foto
                        src={capa?.capa.src}
                        alt={capa?.capa.alt ?? g.titulo}
                        categoria={g.categoria}
                        tamanhos="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                        className="transition duration-700 group-hover:scale-[1.05]"
                      />
                    </RevelarImagem>
                  </Link>
                </Revelar>
                <p className="mt-4 text-[0.95rem] text-tinta-suave">{g.texto}</p>
                <ul className="mt-3 divide-y divide-tinta/10 border-t border-tinta/10">
                  {lista.slice(0, 3).map((d) => (
                    <li key={d.slug}>
                      <Link href={`/destinos/${d.slug}/`} className="group flex items-center justify-between gap-3 py-2.5 font-semibold">
                        <span className="group-hover:underline group-hover:underline-offset-4">{d.nome}</span>
                        <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 transition group-hover:translate-x-1" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                          <path d="M5 12h14M13 6l6 6-6 6" />
                        </svg>
                      </Link>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
