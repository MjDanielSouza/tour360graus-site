import Link from "next/link";
import { beneficiosParceria, formatosParceria } from "@/content/site";
import { Revelar } from "../Movimento";
import { FormNegocio } from "./FormNegocio";

function IconeFormato({ tipo }: { tipo: string }) {
  const comum = { width: 28, height: 28, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (tipo === "reel")
    return (
      <svg {...comum}>
        <rect x="6" y="2" width="12" height="20" rx="3" />
        <path d="m10.5 9.5 4 2.5-4 2.5v-5Z" fill="currentColor" />
      </svg>
    );
  if (tipo === "stories")
    return (
      <svg {...comum}>
        <circle cx="12" cy="12" r="9" strokeDasharray="4 2.5" />
        <circle cx="12" cy="12" r="5" />
      </svg>
    );
  return (
    <svg {...comum}>
      <path d="M4 20h16M6 20V9l6-5 6 5v11M10 20v-5h4v5" />
    </svg>
  );
}

/** Seção "trabalhe comigo" (versão da home ou da página dedicada). */
export function ParaNegocios({ completo = false }: { completo?: boolean }) {
  return (
    <section id="negocios" aria-labelledby="negocios-titulo" className="bg-white py-20 text-tinta sm:py-28">
      <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
        <div>
          <Revelar>
            <h2 id="negocios-titulo" className="font-display text-4xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl">
              Seu espaço merece ser <span className="pincelada">visitado</span>
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-tinta-suave">
              Restaurante, chácara, estância, parque ou evento: eu vou até você, vivo a experiência e conto do jeito que faz a pessoa querer ir.
              Para quem assiste, é uma dica. Para você, é gente nova chegando.
            </p>
          </Revelar>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2">
            {beneficiosParceria.map((b) => (
              <li key={b.titulo}>
                <h3 className="font-display text-lg font-bold">{b.titulo}</h3>
                <p className="mt-1.5 leading-relaxed text-tinta-suave">{b.texto}</p>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl font-bold">Formatos</h3>
          <ul className="mt-5 grid gap-3">
            {formatosParceria.map((f) => (
              <li key={f.titulo} className="flex gap-4 rounded-2xl border border-tinta/10 p-5">
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-laranja/12 text-laranja-escuro">
                  <IconeFormato tipo={f.icone} />
                </span>
                <span>
                  <span className="block font-display text-lg font-bold">{f.titulo}</span>
                  <span className="mt-1 block leading-relaxed text-tinta-suave">{f.texto}</span>
                </span>
              </li>
            ))}
          </ul>
          {!completo && (
            <p className="mt-4">
              <Link href="/para-negocios/" className="font-bold text-laranja-escuro underline underline-offset-4 hover:text-tinta">
                Como funciona a parceria
              </Link>
            </p>
          )}
        </div>

        <div className="lg:col-span-2" id="contato-negocio">
          <h3 className="mb-5 font-display text-2xl font-extrabold">Vamos conversar sobre o seu espaço</h3>
          <FormNegocio />
        </div>
      </div>
    </section>
  );
}
