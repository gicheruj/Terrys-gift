import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ornaments } from '../content.js'

const LIGHTS = [[138,82],[164,110],[126,122],[176,135],[146,140],[105,173],[143,185],[196,196],[120,200],[171,210],[82,252],[125,262],[190,240],[143,228],[232,278],[68,282],[185,285],[105,288],[145,292]]
const PALETTES = [['#ffe4a3'], ['#ff7a6b', '#8fe39c', '#8fd0ff', '#ffd36b']]

const onKey = (fn) => (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault()
    fn()
  }
}

export default function Tree() {
  const [palette, setPalette] = useState(0)
  const [tap, setTap] = useState(null) // { i, n }
  const [found, setFound] = useState(() => new Set())
  const colors = PALETTES[palette]

  const touch = (i) => {
    setTap((t) => ({ i, n: (t?.n ?? 0) + 1 }))
    setFound((f) => new Set(f).add(i))
  }
  const flip = () => setPalette((p) => 1 - p)

  return (
    <div className="tree-wrap">
      <svg className="tree" viewBox="0 0 300 360" role="group" aria-label="Christmas tree with tappable decorations">
        <ellipse cx="150" cy="345" rx="120" ry="10" fill="#f6eedc" opacity=".12" />
        <rect x="135" y="295" width="30" height="45" rx="3" fill="#6b4329" />
        <path d="M150 140 262 302Q206 322 150 306Q94 322 38 302Z" fill="#1d5c40" />
        <path d="M150 90 237 226Q193 244 150 230Q107 244 63 226Z" fill="#24704c" />
        <path d="M150 42 209 147Q180 161 150 150Q120 161 91 147Z" fill="#2d8459" />
        <g fill="none" stroke="#e2c27a" strokeWidth="2" opacity=".7">
          <path d="M112 126Q155 154 190 118" />
          <path d="M84 205Q150 243 216 196" />
          <path d="M55 285Q150 330 245 284" />
        </g>
        {LIGHTS.map(([x, y], i) => (
          <circle key={i} className="bulb" cx={x} cy={y} r="3.5" fill={colors[i % colors.length]}
            style={{ color: colors[i % colors.length], animationDelay: `${-(i % 7) * 0.4}s` }} />
        ))}
        {ornaments.map((o, i) => (
          <g key={i} className="hit" role="button" tabIndex={0} aria-label={`Bauble ${i + 1}`}
            onClick={() => touch(i)} onKeyDown={onKey(() => touch(i))}>
            <circle cx={o.x} cy={o.y} r="21" fill="transparent" />
            <g key={tap?.i === i ? tap.n : 'idle'} className={tap?.i === i ? 'swing' : ''}
              style={{ transformOrigin: `${o.x}px ${o.y - 17}px` }}>
              <rect x={o.x - 4} y={o.y - 17} width="8" height="7" fill="#b8943f" />
              <circle cx={o.x} cy={o.y} r="12" fill={o.color} />
              <circle cx={o.x - 4} cy={o.y - 4} r="3.5" fill="#fff" opacity=".65" />
              {found.has(i) && <circle cx={o.x} cy={o.y} r="16" fill="none" stroke="#fff3d6" strokeWidth="1.5" />}
            </g>
            {tap?.i === i && (
              <g key={tap.n} pointerEvents="none">
                {[-22, 0, 22].map((dx, k) => (
                  <motion.text key={k} x={o.x} y={o.y} textAnchor="middle" fill={k === 1 ? '#ff8d85' : '#ffe4a3'} fontSize="17"
                    initial={{ opacity: 1, x: 0, y: 0 }} animate={{ opacity: 0, x: dx, y: -42 - k * 6 }} transition={{ duration: 1.1 }}>
                    {k === 1 ? '♥︎' : '✦'}
                  </motion.text>
                ))}
              </g>
            )}
          </g>
        ))}
        <g className="hit star" role="button" tabIndex={0} aria-label="Star: change the light colours" aria-pressed={palette === 1}
          onClick={flip} onKeyDown={onKey(flip)}>
          <circle cx="150" cy="36" r="26" fill="transparent" />
          <motion.path d="M150 12 157 28 174 30 161 41 165 58 150 49 135 58 139 41 126 30 143 28Z" fill="#f4d37f"
            animate={{ rotate: palette * 72 }} style={{ originX: 0.5, originY: 0.55 }} />
        </g>
        <g>
          <rect x="62" y="311" width="42" height="33" rx="3" fill="#a8343a" /><rect x="79" y="311" width="8" height="33" fill="#e2c27a" />
          <rect x="192" y="318" width="50" height="26" rx="3" fill="#e9dcc0" /><rect x="213" y="318" width="8" height="26" fill="#a8343a" />
        </g>
      </svg>
      <div className="wish" aria-live="polite">
        <AnimatePresence mode="wait">
          <motion.p key={tap?.i ?? 'hint'} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
            {tap ? ornaments[tap.i].wish : 'Tap the baubles. Try the star, too.'}
          </motion.p>
        </AnimatePresence>
        <small>{found.size} of {ornaments.length} wishes found</small>
      </div>
    </div>
  )
}
