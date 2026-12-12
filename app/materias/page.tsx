import type { Metadata } from "next";
import Link from "next/link";
import { fotoMateria, materias } from "@/content/materias";
import { Foto } from "@/components/Foto";
import { IconePin } from "@/components/Icones";
import { CtaFinal } from "@/components/secoes/CtaFinal";

export const metadata: Metadata = {
  title: "Matérias",
  description: "Roteiros em fotos: Witmarsum em um dia, o que fazer em São Paulo e restaurantes para conhecer em Curitiba.",
  alternates: { canonical: "/materias/" },
};

export default function PaginaMaterias() {
  return (
    <>
      <section className="bg-noite pb-14 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="font-display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">Matérias</h1>
          <p className="mt-5 max-w-2xl text-lg text-claro-suave sm:text-xl">
            Lugares que eu visitei, contados em fotos, parada por parada.
          </p>
        </div>
      </section>
      <section aria-label="Lista de matérias" className="bg-noite pb-24">
        <ul className="mx-auto grid max-w-7xl gap-6 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3">
          {materias.map((m) => (
            <li key={m.slug}>
              <Link href={`/materias/${m.slug}/`} className="group block overflow-hidden rounded-[1.75rem] bg-white/5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ouro">
                <div className="relative aspect-[4/5] overflow-hidden">
                  <Foto
                    src={fotoMateria(m.slug, m.capa)}
                    alt={m.blocos[0]?.alt ?? m.titulo}
                    className="transition duration-700 group-hover:scale-105"
                    tamanhos="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/30 to-transparent" />
                  <div className="absolute inset-x-0 bottom-0 p-6">
                    <p className="flex items-center gap-1.5 text-sm font-semibold text-white/85">
                      <IconePin className="h-4 w-4 text-laranja" /> {m.local}
                    </p>
                    <h2 className="font-display letreiro mt-2 text-4xl font-extrabold text-white sm:text-5xl">{m.titulo}</h2>
                    <p className="mt-3 text-claro-suave">{m.chamada}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <CtaFinal />
    </>
  );
}
