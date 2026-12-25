import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Button from '../components/Button.jsx'
import Tree from '../components/Tree.jsx'
import Sparkles from '../components/Sparkles.jsx'
import Confetti from '../components/Confetti.jsx'
import { secret } from '../content.js'

export default function Surprises({ next }) {
  const [open, setOpen] = useState(false)
  const dialog = useRef(null)

  useEffect(() => {
    if (open) dialog.current.showModal()
  }, [open])

  return (
    <section className="stack">
      <Sparkles hearts count={14} />
      <h1 className="title">Little Christmas surprises</h1>
      <Tree />
      <Button onClick={() => setOpen(true)}>One more thing...</Button>
      <AnimatePresence>
        {open && (
          <dialog ref={dialog} className="reveal" aria-label="One more thing" onCancel={(e) => { e.preventDefault(); setOpen(false) }}>
            <motion.div className="note" initial={{ scale: 0.2, rotate: -12, opacity: 0 }} animate={{ scale: 1, rotate: 0, opacity: 1 }}
              transition={{ type: 'spring', bounce: 0.4, duration: 1 }}>
              <span className="rays" aria-hidden="true" />
              <motion.p className="hand" initial={{ opacity: 0, filter: 'blur(8px)' }} animate={{ opacity: 1, filter: 'blur(0px)' }}
                transition={{ delay: 0.5, duration: 1.1 }}>
                {secret}
              </motion.p>
              <Button className="red" onClick={next}>Your final wish 🌟</Button>
              <button type="button" className="link dark" onClick={() => setOpen(false)}>Back to the tree</button>
            </motion.div>
            <Confetti spread={220} delay={0.25} />
          </dialog>
        )}
      </AnimatePresence>
    </section>
  )
}
