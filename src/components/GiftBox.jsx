import { motion } from 'framer-motion'

export default function GiftBox({ opening, onOpen }) {
  return (
    <button type="button" className={`gift ${opening ? 'is-open' : ''}`} onClick={onOpen} aria-label="Gift box: tap to open">
      <span className="gift-glow" />
      <svg viewBox="0 0 240 240" aria-hidden="true">
        <ellipse cx="120" cy="218" rx="92" ry="11" fill="#04140e" opacity=".55" />
        <rect x="45" y="112" width="150" height="104" rx="6" fill="#a8343a" />
        <rect x="45" y="112" width="150" height="16" fill="#7f2229" />
        <rect x="106" y="112" width="28" height="104" fill="#e2c27a" />
        {[[68, 150], [85, 190], [160, 145], [175, 185], [70, 208], [152, 205]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" fill="#f6eedc" opacity=".55" />
        ))}
        <motion.g
          animate={opening ? { y: -86, x: 26, rotate: 24, opacity: [1, 1, 0.9] } : { y: 0, x: 0, rotate: 0 }}
          transition={{ duration: 0.8, delay: opening ? 0.35 : 0, ease: [0.3, 1.5, 0.6, 1] }}
        >
          <rect x="34" y="84" width="172" height="34" rx="6" fill="#c0454a" />
          <rect x="106" y="84" width="28" height="34" fill="#f0d692" />
          <g fill="#e2c27a" stroke="#b8943f" strokeWidth="2">
            <path d="M120 84C96 38 56 46 66 68c6 14 30 18 54 16Z" />
            <path d="M120 84c24-46 64-38 54-16-6 14-30 18-54 16Z" />
            <rect x="108" y="72" width="24" height="18" rx="7" />
          </g>
        </motion.g>
      </svg>
    </button>
  )
}
