import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { fotoMateria, getMateria, materias } from "@/content/materias";
import { getDestino } from "@/content/destinos";
import { site } from "@/content/site";
import { Foto } from "@/components/Foto";
import { IconePin } from "@/components/Icones";
import { RevelarImagem } from "@/components/Movimento2";
import { CtaFinal } from "@/components/secoes/CtaFinal";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return materias.map((m) => ({ slug: m.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const m = getMateria(slug);
  if (!m) return {};
  return {
    title: m.titulo,
    description: m.chamada,
    alternates: { canonical: `/materias/${m.slug}/` },
    openGraph: {
      title: `${m.titulo} | ${site.nome}`,
      description: m.chamada,
      url: `/materias/${m.slug}/`,
      images: [{ url: fotoMateria(m.slug, m.capa), alt: m.titulo }],
    },
  };
}

export default async function PaginaMateria({ params }: Props) {
  const { slug } = await params;
  const m = getMateria(slug);
  if (!m) notFound();
  const outras = materias.filter((o) => o.slug !== m.slug);

  return (
    <>
      <section className="relative isolate flex min-h-[86svh] items-end overflow-hidden bg-noite">
        <div className="absolute inset-0 -z-10">
          <Foto src={fotoMateria(m.slug, m.capa)} alt={m.titulo} prioridade tamanhos="100vw" />
          <div className="absolute inset-0 bg-gradient-to-t from-noite via-noite/45 to-noite/25" />
        </div>
        <div className="mx-auto w-full max-w-7xl px-5 pb-16 pt-32 sm:px-8">
          <nav aria-label="Trilha" className="mb-6 text-sm text-white/80">
            <Link href="/" className="hover:text-white">Início</Link>
            <span aria-hidden="true"> / </span>
            <Link href="/materias/" className="hover:text-white">Matérias</Link>
          </nav>
          <p className="flex items-center gap-1.5 font-semibold text-white/90">
            <IconePin className="h-4 w-4 text-laranja" /> {m.local}
          </p>
          <h1 className="font-display mt-3 max-w-4xl text-[clamp(3.2rem,10vw,8rem)] font-extrabold">{m.titulo}</h1>
          <p className="mt-5 max-w-2xl text-lg text-claro-suave sm:text-xl">{m.chamada}</p>
        </div>
      </section>

      <article className="bg-noite pb-24">
        <div className="mx-auto max-w-2xl space-y-5 px-5 pt-8 text-lg leading-relaxed text-claro-suave sm:px-8 sm:text-xl">
          {m.abertura.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <ol className="mx-auto mt-16 max-w-6xl space-y-20 px-5 sm:mt-24 sm:space-y-28 sm:px-8">
          {m.blocos.map((b, i) => {
            const destino = b.destino ? getDestino(b.destino) : undefined;
            const direita = i % 2 === 1;
            return (
              <li key={b.foto} className="grid items-center gap-8 md:grid-cols-2 md:gap-14">
                <div className={direita ? "md:order-2" : ""}>
                  <RevelarImagem className="aspect-[4/5]">
                    <Foto src={fotoMateria(m.slug, b.foto)} alt={b.alt} tamanhos="(min-width: 768px) 45vw, 100vw" />
                  </RevelarImagem>
                </div>
                <div>
                  {b.numero ? (
                    <p className="font-serifa text-6xl italic text-ouro" aria-label={`Parada ${b.numero}`}>
                      {b.numero}
                    </p>
                  ) : null}
                  <h2 className="font-display mt-2 text-5xl font-extrabold sm:text-6xl">{b.titulo}</h2>
                  <p className="mt-5 text-lg leading-relaxed text-claro-suave">{b.texto}</p>
                  {destino ? (
                    <Link
                      href={`/destinos/${destino.slug}/`}
                      className="mt-6 inline-flex rounded-full bg-white/10 px-5 py-2.5 font-semibold transition hover:bg-white/20"
                    >
                      Endereço e dicas de {destino.nome}
                    </Link>
                  ) : null}
                </div>
              </li>
            );
          })}
        </ol>

        <p className="font-serifa mx-auto mt-24 max-w-3xl px-5 text-center text-3xl italic leading-snug text-ouro sm:text-4xl">{m.fecho}</p>

        {outras.length ? (
          <nav aria-label="Outras matérias" className="mx-auto mt-24 max-w-7xl px-5 sm:px-8">
            <h2 className="font-display text-4xl font-extrabold sm:text-5xl">Outras matérias</h2>
            <ul className="mt-8 grid gap-6 sm:grid-cols-2">
              {outras.map((o) => (
                <li key={o.slug}>
                  <Link href={`/materias/${o.slug}/`} className="group relative block aspect-[16/10] overflow-hidden rounded-[1.75rem]">
                    <Foto src={fotoMateria(o.slug, o.capa)} alt={o.titulo} className="transition duration-700 group-hover:scale-105" tamanhos="(min-width: 640px) 50vw, 100vw" />
                    <div className="absolute inset-0 bg-gradient-to-t from-noite/90 to-transparent" />
                    <p className="font-display letreiro absolute bottom-5 left-6 text-4xl font-extrabold text-white">{o.titulo}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ) : null}
      </article>
      <CtaFinal />
    </>
  );
}
