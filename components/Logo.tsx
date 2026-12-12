import Image from "next/image";
import { site } from "@/content/site";

/**
 * MARCA v2 (aprovada em 2026-12-11) — ícone de vidro "Noite": bússola de 36 marcas, globo de vidro e pin 3D.
 * Versão para fundo claro, PNGs e logo horizontal: /public/marca. Regerar: npm run gerar-marca
 */
export function MarcaSvg({ className = "" }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/marca/tour360-simbolo.svg" alt="" aria-hidden="true" className={className} />;
}

export function Logo({ compacto = false }: { compacto?: boolean }) {
  if (site.logo) {
    return <Image src={site.logo} alt={site.nome} width={160} height={48} className="h-10 w-auto" priority />;
  }
  return (
    <span className="flex items-center gap-2.5">
      <MarcaSvg className="h-11 w-11 shrink-0 drop-shadow-[0_6px_14px_rgba(0,0,0,.35)]" />
      {!compacto && (
        <span className="font-display text-[1.7rem] font-extrabold uppercase leading-none tracking-[0.01em] letreiro">
          <span className="sr-only">Tour 360 Graus</span>
          <span aria-hidden="true">
            Tour 360<span className="text-laranja">°</span>
          </span>
        </span>
      )}
    </span>
  );
}
