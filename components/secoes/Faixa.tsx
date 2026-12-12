import { Selo360 } from "../Selo360";

/** Letreiro discreto com os lugares já visitados. Para com prefers-reduced-motion. */
export function Faixa({ itens }: { itens: string[] }) {
  const lista = [...itens, ...itens];
  return (
    <div className="overflow-hidden border-y border-white/10 bg-noite-2 py-4" aria-hidden="true">
      <div className="flex w-max animate-marquee items-center gap-6">
        {lista.map((t, i) => (
          <span key={i} className="flex items-center gap-6 font-display text-lg font-bold text-white/70">
            {t}
            <Selo360 className="h-5 w-5" />
          </span>
        ))}
      </div>
    </div>
  );
}
