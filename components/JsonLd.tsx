/** Dados estruturados (schema.org) para o Google. */
export function JsonLd({ dados }: { dados: object }) {
  return (
    <script
      type="application/ld+json"
      // JSON gerado no build a partir de /content; o replace evita fechar a tag script por acidente.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(dados).replace(/</g, "\\u003c") }}
    />
  );
}
