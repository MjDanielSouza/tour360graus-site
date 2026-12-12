import Image from "next/image";
import { depoimentos, parceiros } from "@/content/prova-social";

/**
 * Parceiros e depoimentos. NÃO renderiza nada enquanto as listas em
 * /content/prova-social.ts estiverem vazias.
 */
export function ProvaSocial() {
  if (parceiros.length === 0 && depoimentos.length === 0) return null;
  return (
    <section aria-labelledby="prova-titulo" className="bg-nevoa py-20 text-tinta sm:py-24">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <h2 id="prova-titulo" className="font-display text-3xl font-extrabold tracking-tight sm:text-5xl">
          Quem já fez parceria
        </h2>

        {parceiros.length > 0 && (
          <ul className="mt-10 flex flex-wrap items-center gap-x-10 gap-y-6">
            {parceiros.map((p) => (
              <li key={p.nome}>
                <a
                  href={p.site ?? (p.instagram ? `https://www.instagram.com/${p.instagram}/` : undefined)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 font-display text-lg font-bold text-tinta/80 hover:text-tinta"
                >
                  {p.logo ? <Image src={p.logo} alt={p.nome} width={140} height={56} className="h-12 w-auto object-contain" /> : <span>{p.nome}</span>}
                  {p.instagram && !p.logo && <span className="text-sm font-semibold text-tinta-suave">@{p.instagram}</span>}
                </a>
              </li>
            ))}
          </ul>
        )}

        {depoimentos.length > 0 && (
          <ul className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {depoimentos.map((d) => (
              <li key={d.autor}>
                <figure className="h-full rounded-[1.75rem] bg-white p-7 shadow-suave">
                  <blockquote className="text-lg leading-relaxed">“{d.texto}”</blockquote>
                  <figcaption className="mt-5">
                    <span className="block font-bold">{d.autor}</span>
                    <span className="text-sm text-tinta-suave">{d.contexto}</span>
                  </figcaption>
                </figure>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
