import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import Button from '../components/Button.jsx'
import GiftBox from '../components/GiftBox.jsx'
import Confetti from '../components/Confetti.jsx'

export default function Welcome({ next }) {
  const [opening, setOpening] = useState(false)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!opening) return
    const id = setTimeout(next, reduce ? 300 : 1800)
    return () => clearTimeout(id)
  }, [opening]) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <section className="stack">
      <div className="floaty f1" aria-hidden="true">🎄</div>
      <div className="floaty f2" aria-hidden="true">🍬</div>
      <div className="floaty f3" aria-hidden="true">⭐</div>
      <div className="floaty f4" aria-hidden="true">🔔</div>
      <h1 className="hand hello">Hiii Terry! 🎄</h1>
      <p className="lead">I figured I couldn't let Christmas pass without getting you a gift and well... I came up with this. 😂🎁</p>
      <div className="gift-area">
        <GiftBox opening={opening} onOpen={() => setOpening(true)} />
        {opening && <Confetti delay={0.45} spread={170} />}
      </div>
      <Button onClick={() => setOpening(true)} disabled={opening}>
        Open the Gift 🎁
      </Button>
      {opening && !reduce && (
        <motion.div className="flash" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.15, duration: 0.6 }} />
      )}
    </section>
  )
}
