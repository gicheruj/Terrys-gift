import { useCallback, useState } from 'react'
import { motion } from 'framer-motion'
import Button from '../components/Button.jsx'
import Typewriter from '../components/Typewriter.jsx'
import { letter, signature } from '../content.js'

export default function Letter({ next }) {
  const [done, setDone] = useState(false)
  const [skip, setSkip] = useState(false)
  const finish = useCallback(() => setDone(true), [])

  return (
    <section className="stack">
      <motion.article className="paper" initial={{ rotateX: -70, y: 60 }} animate={{ rotateX: 0, y: 0 }}
        transition={{ delay: 0.25, duration: 0.9, ease: 'easeOut' }}>
        <svg className="holly" viewBox="0 0 80 50" aria-hidden="true">
          <path d="M40 30C30 8 14 6 3 14c9 2 7 9 12 12s9-1 12 5 8 3 13-1Z" fill="#24704c" />
          <path d="M40 30C50 8 66 6 77 14c-9 2-7 9-12 12s-9-1-12 5-8 3-13-1Z" fill="#1d5c40" />
          <g fill="#a8343a"><circle cx="35" cy="31" r="6" /><circle cx="46" cy="31" r="6" /><circle cx="40" cy="40" r="6" /></g>
        </svg>
        <Typewriter paragraphs={letter} skip={skip} onDone={finish} />
        {signature && <p className={`hand sign ${done ? '' : 'ghost'}`}>{signature}</p>}
        <div className="paper-stars" aria-hidden="true">✦ ✧ ✦</div>
      </motion.article>
      {done ? (
        <Button onClick={next} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
          Some Christmas music 🎶
        </Button>
      ) : (
        <button type="button" className="link" onClick={() => setSkip(true)}>Show the whole letter</button>
      )}
    </section>
  )
}
