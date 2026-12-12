import Image from "next/image";
import type { Categoria } from "@/content/types";
import { gradienteCategoria } from "@/lib/rotulos";
import { IconeCategoria } from "./Icones";
import { Selo360 } from "./Selo360";

/**
 * Foto com placeholder.
 * Com `src`: next/image preenchendo o contêiner (o pai precisa ter tamanho e `relative`).
 * Sem `src`: gradiente da categoria + ícone + selo 360, com o texto alternativo para leitores de tela.
 * Para trocar pela foto real: salve o arquivo em /public/images/... com o nome indicado em /content.
 */
export function Foto({
  src,
  alt,
  categoria = "aventura",
  prioridade = false,
  tamanhos = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw",
  className = "",
}: {
  src?: string;
  alt: string;
  categoria?: Categoria;
  prioridade?: boolean;
  tamanhos?: string;
  className?: string;
}) {
  if (src) {
    return (
      <Image
        src={src}
        alt={alt}
        fill
        sizes={tamanhos}
        priority={prioridade}
        className={`object-cover ${className}`}
      />
    );
  }
  return (
    <div
      role="img"
      aria-label={alt}
      className={`absolute inset-0 overflow-hidden bg-gradient-to-br ${gradienteCategoria[categoria]} ${className}`}
    >
      <Selo360 className="absolute -right-1/4 -top-1/4 w-[90%] opacity-30" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_20%,rgb(255_255_255/0.18),transparent_60%)]" />
      <IconeCategoria categoria={categoria} className="absolute left-1/2 top-[42%] h-14 w-14 -translate-x-1/2 -translate-y-1/2 text-white/70" strokeWidth={1.5} />
    </div>
  );
}
