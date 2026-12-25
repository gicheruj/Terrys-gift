import { useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button.jsx'
import Confetti from '../components/Confetti.jsx'

function Village() {
  return (
    <svg className="village" viewBox="0 0 360 170" aria-hidden="true">
      <motion.g initial={{ x: -90, y: 4, opacity: 0 }} animate={{ x: 460, y: 26, opacity: [0, 1, 1, 0] }}
        transition={{ duration: 6, delay: 1, repeat: Infinity, repeatDelay: 4, ease: 'linear' }}>
        <text fontSize="22" transform="scale(-1,1)" textAnchor="middle" y="24">🛷</text>
        <path d="M-12 18h-50" stroke="#ffe4a3" strokeWidth="2" strokeDasharray="2 7" />
      </motion.g>
      <path d="M0 116Q90 78 190 112T360 96V170H0Z" fill="#b9cfc9" />
      {[[30,112],[118,104],[250,108],[330,100]].map(([x, y]) => (
        <path key={x} d={`M${x} ${y - 46}l-17 30h8l-13 22h44l-13-22h8z`} fill="#1d5c40" />
      ))}
      {[[60, '#a8343a'], [155, '#8a5a33'], [276, '#a8343a']].map(([x, c]) => (
        <g key={x}>
          <rect x={x} y="108" width="40" height="30" fill={c} />
          <path d={`M${x - 7} 111L${x + 20} 86L${x + 47} 111Z`} fill="#f6eedc" />
          <rect className="bulb" x={x + 7} y="117" width="10" height="10" fill="#ffd98a" />
          <rect className="bulb" x={x + 25} y="117" width="10" height="10" fill="#ffd98a" style={{ animationDelay: '-1.3s' }} />
        </g>
      ))}
      <path d="M0 140Q100 122 200 144T360 134V170H0Z" fill="#f2f5ee" />
    </svg>
  )
}

export default function Finale({ replay }) {
  const [burst, setBurst] = useState(0)
  return (
    <section className="stack finale">
      <motion.button type="button" className="big-star" aria-label="Tap for more sparkle" onClick={() => setBurst((b) => b + 1)}
        initial={{ scale: 0, rotate: -180 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', delay: 0.4, duration: 1.4 }}>
        ★
        <Confetti key={burst} count={70} delay={burst ? 0 : 1} />
      </motion.button>
      <h1 className="title big">Merry Christmas, once again! 🎄✨</h1>
      <p className="hand closing">Hope your day is as lovely as you are.</p>
      <Village />
      <Button onClick={replay}>Replay from the start ↺</Button>
    </section>
  )
}
