const COLORS = ['#ffd98a', '#ff7a6b', '#a9e6b0', '#fff3d6']
const SWAGS = 3
const BULBS = 15

export default function Lights() {
  return (
    <div className="lights" aria-hidden="true">
      <svg viewBox="0 0 300 40" preserveAspectRatio="none">
        <path d="M0 4 Q50 44 100 4 Q150 44 200 4 Q250 44 300 4" />
      </svg>
      {Array.from({ length: BULBS }, (_, i) => {
        const x = (i + 0.5) / BULBS
        const t = (x * SWAGS) % 1
        const y = 4 + 80 * t * (1 - t)
        return (
          <span
            key={i}
            style={{
              left: `${x * 100}%`,
              top: y,
              '--c': COLORS[i % COLORS.length],
              animationDelay: `${(i % 5) * -0.55}s`,
            }}
          />
        )
      })}
    </div>
  )
}
