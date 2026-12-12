import type { Metadata } from "next";
import { site } from "@/content/site";
import { ParaNegocios } from "@/components/secoes/ParaNegocios";
import { ProvaSocial } from "@/components/secoes/ProvaSocial";
import { Faq } from "@/components/secoes/Faq";
import { faq } from "@/content/faq";

export const metadata: Metadata = {
  title: "Para negócios",
  description: "Divulgue seu restaurante, chácara, estância, parque ou evento com Reels, stories e cobertura da Tour 360 Graus.",
  alternates: { canonical: "/para-negocios/" },
};

/** Passos de uma parceria: é uma sequência real, por isso numerada. */
const passos = [
  { titulo: "Você me conta sobre o espaço", texto: "Pelo formulário ou pelo WhatsApp: o que é, onde fica e o que tem de especial." },
  { titulo: "A gente combina o formato", texto: "Reel, stories, cobertura de evento ou um pacote. Eu mando o orçamento." },
  { titulo: "Eu vou até você e gravo", texto: "Vivo a experiência como visitante, com roteiro pensado para o seu público." },
  { titulo: "Você aprova e eu publico", texto: "O vídeo vai para o @tour_360graus e para a página do seu espaço aqui no site." },
];

export default function PaginaNegocios() {
  return (
    <>
      <section className="bg-noite pb-16 pt-36 sm:pt-44">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h1 className="max-w-[16ch] font-display text-[clamp(2.75rem,8vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.03em]">
            Divulgue seu espaço com quem vai até lá
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-claro-suave sm:text-xl">
            O {site.nome} mostra lugares de Curitiba e região para quem está decidindo onde passar o próximo fim de semana.
            A sua parceria vira um vídeo com cara de dica, não de anúncio.
          </p>
        </div>
      </section>

      <section aria-labelledby="como-funciona" className="bg-noite pb-20 sm:pb-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          <h2 id="como-funciona" className="font-display text-3xl font-extrabold sm:text-4xl">Como funciona</h2>
          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {passos.map((p, i) => (
              <li key={p.titulo} className="rounded-[1.75rem] bg-noite-2 p-6 ring-1 ring-white/10">
                <span className="font-display text-5xl font-extrabold text-laranja" aria-hidden="true">{i + 1}</span>
                <h3 className="mt-3 font-display text-xl font-bold">{p.titulo}</h3>
                <p className="mt-2 leading-relaxed text-claro-suave">{p.texto}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <ParaNegocios completo />
      <ProvaSocial />
      <Faq perguntas={faq.filter((p) => /negócio|pagas|parceria/i.test(p.pergunta + p.resposta))} />
    </>
  );
}
