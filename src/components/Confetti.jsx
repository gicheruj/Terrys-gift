import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'

const COLORS = ['#e2c27a', '#c9434a', '#f6eedc', '#7fbf8e']
const rand = (min, max) => min + Math.random() * (max - min)

// A one-off burst from the middle of its positioned parent.
export default function Confetti({ count = 50, spread = 190, delay = 0 }) {
  const reduce = useReducedMotion()
  const [bits] = useState(() =>
    Array.from({ length: count }, (_, i) => {
      const angle = (i / count) * Math.PI * 2 + rand(-0.2, 0.2)
      const dist = rand(spread * 0.35, spread)
      return {
        x: Math.cos(angle) * dist,
        y: Math.sin(angle) * dist,
        spin: rand(-360, 360),
        time: rand(1.6, 2.8),
        color: COLORS[i % COLORS.length],
        round: i % 3 === 0,
      }
    }),
  )
  if (reduce) return null
  return (
    <div className="confetti" aria-hidden="true">
      {bits.map((b, i) => (
        <motion.i
          key={i}
          style={{ background: b.color, borderRadius: b.round ? '50%' : 2 }}
          initial={{ x: 0, y: 0, opacity: 0 }}
          animate={{ x: [0, b.x, b.x * 1.1], y: [0, b.y, b.y + 140], rotate: b.spin, opacity: [0, 1, 0] }}
          transition={{ duration: b.time, delay, ease: 'easeOut', times: [0, 0.45, 1] }}
        />
      ))}
    </div>
  )
}
