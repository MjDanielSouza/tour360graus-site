import Link from "next/link";
import type { Destino } from "@/content/types";
import { rotuloCategoria } from "@/lib/rotulos";
import { Foto } from "./Foto";
import { IconePin } from "./Icones";

export function CardDestino({ destino, prioridade = false }: { destino: Destino; prioridade?: boolean }) {
  return (
    <Link
      href={`/destinos/${destino.slug}/`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-[1.75rem] bg-noite-2 shadow-suave transition duration-300 hover:-translate-y-1 hover:shadow-elevada"
    >
      <Foto
        src={destino.capa.src}
        alt={destino.capa.alt}
        categoria={destino.categorias[0]}
        prioridade={prioridade}
        className="transition duration-700 group-hover:scale-[1.04]"
      />
      <span className="absolute inset-0 bg-gradient-to-t from-noite via-noite/30 to-transparent" />

      <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-noite/55 py-1.5 pl-2 pr-3.5 text-sm font-semibold text-white backdrop-blur-sm">
        <IconePin className="h-4.5 w-4.5 text-white" style={{ ["--pin-miolo" as string]: "rgb(11 18 32 / .55)" }} />
        {destino.cidade}
      </span>
      {destino.periodo && (
        <span className="absolute right-4 top-4 rounded-full bg-amarelo px-3 py-1 text-xs font-bold text-tinta">Por tempo limitado</span>
      )}

      <span className="absolute inset-x-0 bottom-0 grid gap-2 p-5 sm:p-6">
        <span className="font-display text-2xl font-extrabold leading-[1.05] tracking-tight text-white">{destino.nome}</span>
        <span className="text-[0.95rem] leading-snug text-white/85">{destino.chamada}</span>
        <span className="mt-1 flex flex-wrap gap-1.5">
          {destino.categorias.map((c) => (
            <span key={c} className="rounded-full border border-white/25 px-2.5 py-0.5 text-xs font-semibold text-white/90">
              {rotuloCategoria[c]}
            </span>
          ))}
        </span>
      </span>
    </Link>
  );
}
