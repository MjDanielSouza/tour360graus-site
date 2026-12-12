import Link from "next/link";
import { Selo360 } from "@/components/Selo360";

export default function NaoEncontrada() {
  return (
    <section className="relative isolate grid min-h-[80svh] place-items-center overflow-hidden px-5 pt-24 text-center">
      <Selo360 girando className="absolute left-1/2 top-1/2 -z-10 w-[min(90vw,40rem)] -translate-x-1/2 -translate-y-1/2 opacity-20" />
      <div>
        <h1 className="font-display text-5xl font-extrabold sm:text-7xl">Esse caminho não existe</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-claro-suave">O endereço pode ter mudado. Volte para o início e escolha outro destino.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-amarelo px-7 py-3.5 font-bold text-tinta">
          Voltar para o início
        </Link>
      </div>
    </section>
  );
}
