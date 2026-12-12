import { site, textosHome } from "@/content/site";
import { Foto } from "../Foto";
import { IconeInstagram } from "../Icones";
import { Revelar } from "../Movimento";
import { Selo360 } from "../Selo360";

export function QuemSomos({ foto }: { foto?: string }) {
  const s = textosHome.sobre;
  return (
    <section id="sobre" aria-labelledby="sobre-titulo" className="relative overflow-hidden bg-noite py-20 sm:py-28">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="relative mx-auto w-full max-w-md">
          <Selo360 girando className="absolute -inset-[12%] -z-0 opacity-40" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] shadow-elevada">
            <Foto src={foto} alt={`${site.criadora.nome}, apresentadora do Tour 360 Graus`} categoria="historia" tamanhos="(min-width: 1024px) 40vw, 90vw" />
          </div>
        </div>

        <Revelar>
          <h2 id="sobre-titulo" className="font-display text-4xl font-extrabold tracking-tight sm:text-6xl">
            {s.titulo}
          </h2>
          <div className="mt-6 grid max-w-[38rem] gap-4 text-lg leading-relaxed text-claro-suave">
            {s.paragrafos.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-10 rounded-[1.75rem] bg-noite-2 p-6 ring-1 ring-white/10 sm:p-7">
            <h3 className="font-display text-xl font-bold text-amarelo">Por que 360 graus</h3>
            <p className="mt-2 leading-relaxed text-white/90">{s.proposta360}</p>
          </div>

          <h3 className="mt-10 font-display text-xl font-bold">Nos bastidores</h3>
          <ul className="mt-4 grid gap-3">
            {s.bastidores.map((b) => (
              <li key={b} className="flex gap-3 leading-relaxed text-claro-suave">
                <span aria-hidden="true" className="mt-2.5 h-1.5 w-4 shrink-0 rounded-full bg-laranja" />
                {b}
              </li>
            ))}
          </ul>

          <a
            href={site.criadora.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center gap-2 font-bold text-white underline decoration-white/30 underline-offset-4 hover:decoration-amarelo"
          >
            <IconeInstagram className="h-5 w-5" />
            Me acompanhe também no meu perfil pessoal
          </a>
        </Revelar>
      </div>
    </section>
  );
}
