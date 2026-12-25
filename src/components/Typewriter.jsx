import { useEffect, useMemo, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

const split = (text) =>
  Intl.Segmenter
    ? Array.from(new Intl.Segmenter().segment(text), (s) => s.segment)
    : Array.from(text)

// Untyped letters are present but invisible, so the card never jumps in size.
export default function Typewriter({ paragraphs, skip, onDone }) {
  const reduce = useReducedMotion()
  const parts = useMemo(() => paragraphs.map(split), [paragraphs])
  const total = parts.reduce((n, p) => n + p.length, 0)
  const [count, setCount] = useState(0)
  const shown = reduce || skip ? total : count

  useEffect(() => {
    if (shown >= total) {
      onDone?.()
      return
    }
    const flat = parts.flat()
    const pause = '.!,'.includes(flat[shown - 1] ?? '') ? 260 : 32
    const id = setTimeout(() => setCount((c) => c + 1), shown === 0 ? 800 : pause)
    return () => clearTimeout(id)
  }, [shown, total, parts, onDone])

  let used = 0
  return (
    <>
      <div className="sr-only">{paragraphs.map((p) => <p key={p}>{p}</p>)}</div>
      <div aria-hidden="true">
        {parts.map((p, i) => {
          const n = Math.max(0, Math.min(p.length, shown - used))
          const active = shown < total && shown >= used && shown < used + p.length
          used += p.length
          return (
            <p key={i} className={i === 0 ? 'greeting' : ''}>
              {p.slice(0, n).join('')}
              {active && <span className="caret" />}
              <span className="ghost">{p.slice(n).join('')}</span>
            </p>
          )
        })}
      </div>
    </>
  )
}
