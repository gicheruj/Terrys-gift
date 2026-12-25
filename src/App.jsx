import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import Snow from './components/Snow.jsx'
import Lights from './components/Lights.jsx'
import Sparkles from './components/Sparkles.jsx'
import useAudio from './components/useAudio.js'
import Welcome from './screens/Welcome.jsx'
import Letter from './screens/Letter.jsx'
import Music from './screens/Music.jsx'
// import Surprises from './screens/Surprises.jsx'
import Finale from './screens/Finale.jsx'
import { songs } from './content.js'

const SCREENS = [Welcome, Letter, Music, Finale]

export default function App() {
  const [step, setStep] = useState(0)
  const audio = useAudio(songs)
  const main = useRef(null)
  const Screen = SCREENS[step]

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [step])

  const next = () => setStep((s) => Math.min(s + 1, SCREENS.length - 1))
  const replay = () => {
    audio.reset()
    setStep(0)
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className={`app scene-${step}`}>
        <div className="backdrop" aria-hidden="true" />
        <Sparkles />
        <Snow />
        <Lights />
        <AnimatePresence mode="wait">
          <motion.main
            key={step}
            ref={main}
            className="screen"
            tabIndex={-1}
            initial={{ opacity: 0, scale: 0.96, clipPath: 'circle(0% at 50% 55%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'circle(150% at 50% 55%)' }}
            exit={{ opacity: 0, scale: 1.03 }}
            transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1], opacity: { duration: 0.4 } }}
            onAnimationComplete={(target) => {
              if (target.opacity === 1 && step > 0) main.current?.focus({ preventScroll: true })
            }}
          >
            <Screen next={next} replay={replay} audio={audio} />
          </motion.main>
        </AnimatePresence>
        {audio.playing && step !== 2 && (
          <button className="now-playing" onClick={audio.toggle} aria-label="Pause music">
            <span aria-hidden="true">❚❚</span>
          </button>
        )}
      </div>
    </MotionConfig>
  )
}
