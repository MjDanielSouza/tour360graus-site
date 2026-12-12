import Link from "next/link";
import { site } from "@/content/site";
import { Logo } from "./Logo";
import { IconeEmail, IconeInstagram, IconeWhatsApp } from "./Icones";
import { LinkWhatsApp } from "./WhatsApp";

export function Footer() {
  const ano = 2026;
  return (
    <footer className="border-t border-white/10 bg-noite">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo />
          <p className="mt-5 text-claro-suave">
            Dicas reais de passeios em Curitiba, na região e pelo mundo. {site.lema}!
          </p>
        </div>

        <nav aria-label="Rodapé">
          <h2 className="font-display text-sm font-bold text-white">Explorar</h2>
          <ul className="mt-4 grid gap-2.5 text-claro-suave">
            <li><Link className="hover:text-white" href="/destinos/">Destinos</Link></li>
            <li><Link className="hover:text-white" href="/roteiros/">Roteiros</Link></li>
            <li><Link className="hover:text-white" href="/materias/">Matérias</Link></li>
            <li><Link className="hover:text-white" href="/para-negocios/">Para negócios</Link></li>
            <li><Link className="hover:text-white" href="/#faq">Perguntas frequentes</Link></li>
          </ul>
        </nav>

        <div>
          <h2 className="font-display text-sm font-bold text-white">Fale com a gente</h2>
          <ul className="mt-4 grid gap-3 text-claro-suave">
            <li>
              <a href={site.instagram.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2.5 hover:text-white">
                <IconeInstagram className="h-5 w-5" />@{site.instagram.usuario}
              </a>
            </li>
            <li>
              <LinkWhatsApp origem="rodape" className="inline-flex items-center gap-2.5 hover:text-white">
                <IconeWhatsApp className="h-5 w-5" />
                WhatsApp
              </LinkWhatsApp>
            </li>
            {site.email && (
              <li>
                <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2.5 hover:text-white">
                  <IconeEmail className="h-5 w-5" />
                  {site.email}
                </a>
              </li>
            )}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-5 py-6 text-sm text-claro-suave sm:px-8">
          © {ano} {site.nome}. {site.cidadeBase}.
        </p>
      </div>
    </footer>
  );
}
