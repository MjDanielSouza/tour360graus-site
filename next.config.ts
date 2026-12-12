import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Site 100% estático: `npm run build` gera a pasta /out, pronta para GitHub Pages, Netlify ou Cloudflare Pages.
  output: "export",
  // /destinos/mercado/ → /destinos/mercado/index.html (funciona em qualquer hospedagem estática)
  trailingSlash: true,
  images: {
    // A otimização de imagem do Next precisa de servidor. As fotos já saem do script de importação no tamanho certo.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
