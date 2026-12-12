import type { MetadataRoute } from "next";
import { destinos } from "@/content/destinos";
import { materias } from "@/content/materias";
import { site } from "@/content/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const agora = new Date();
  const fixas = ["", "/destinos/", "/roteiros/", "/materias/", "/para-negocios/"].map((p) => ({
    url: `${site.url}${p || "/"}`,
    lastModified: agora,
    priority: p === "" ? 1 : 0.8,
  }));
  return [
    ...fixas,
    ...destinos.map((d) => ({ url: `${site.url}/destinos/${d.slug}/`, lastModified: agora, priority: 0.7 })),
    ...materias.map((m) => ({ url: `${site.url}/materias/${m.slug}/`, lastModified: agora, priority: 0.7 })),
  ];
}
