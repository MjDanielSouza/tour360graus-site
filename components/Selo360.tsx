/**
 * Selo 360: anel com 36 marcas (uma a cada 10°) e 4 marcas cardeais em laranja.
 * É a assinatura visual da marca (ver 00_CLIENTE/VISUAL.md).
 */
export function Selo360({
  className = "",
  girando = false,
  claro = true,
  rotulo,
}: {
  className?: string;
  girando?: boolean;
  claro?: boolean;
  rotulo?: string;
}) {
  const cor = claro ? "#ffffff" : "#0B1220";
  const marcas = Array.from({ length: 36 }, (_, i) => i);
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden={rotulo ? undefined : true} role={rotulo ? "img" : undefined} aria-label={rotulo}>
      <g className={girando ? "origin-center animate-girar motion-reduce:animate-none" : undefined} style={{ transformBox: "fill-box" }}>
        <circle cx="100" cy="100" r="92" fill="none" stroke={cor} strokeOpacity="0.25" strokeWidth="1.5" />
        {marcas.map((i) => {
          const cardeal = i % 9 === 0;
          return (
            <line
              key={i}
              x1="100"
              y1={cardeal ? 4 : 10}
              x2="100"
              y2={cardeal ? 26 : 20}
              stroke={cardeal ? "#F26B1D" : cor}
              strokeOpacity={cardeal ? 1 : 0.6}
              strokeWidth={cardeal ? 5 : 2}
              strokeLinecap="round"
              transform={`rotate(${i * 10} 100 100)`}
            />
          );
        })}
      </g>
    </svg>
  );
}
