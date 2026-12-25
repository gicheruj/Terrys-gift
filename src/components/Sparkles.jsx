// Slow-floating stars, sparkles and (optionally) small hearts.
export default function Sparkles({ count = 16, hearts = false, className = '' }) {
  const glyphs = hearts ? ['✦', '♥︎', '✧', '★', '✦', '♥︎'] : ['✦', '✧', '·', '✦']
  return (
    <div className={`sparkles ${className}`} aria-hidden="true">
      {Array.from({ length: count }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 61.8 + (hearts ? 9 : 3)) % 96}%`,
            top: `${(i * 37.7 + 11) % 92}%`,
            fontSize: `${9 + ((i * 7) % 12)}px`,
            animationDuration: `${4 + (i % 5)}s`,
            animationDelay: `${-i * 0.7}s`,
          }}
        >
          {glyphs[i % glyphs.length]}
        </span>
      ))}
    </div>
  )
}
