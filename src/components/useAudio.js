import { useCallback, useEffect, useRef, useState } from 'react'

// One shared <audio> object for the whole playlist.
// It never starts by itself: the first play always comes from a tap on play.
export default function useAudio(tracks) {
  const ref = useRef(null)
  const current = useRef(0)
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [error, setError] = useState(false)

  const play = useCallback(() => {
    setError(false)
    // AbortError only means the song was changed before it could start
    ref.current.play().catch((e) => {
      if (e.name === 'AbortError') return
      setPlaying(false)
      setError(true)
    })
  }, [])

  const load = useCallback((i, andPlay) => {
    const next = (i + tracks.length) % tracks.length
    current.current = next
    setIndex(next)
    setTime(0)
    setDuration(0)
    setError(false)
    setPlaying(andPlay)
    ref.current.src = tracks[next].url
    if (andPlay) play()
  }, [tracks, play])

  useEffect(() => {
    const el = new Audio()
    el.preload = 'metadata'
    const on = {
      play: () => setPlaying(true),
      pause: () => setPlaying(!el.paused),
      timeupdate: () => setTime(el.currentTime),
      durationchange: () => setDuration(Number.isFinite(el.duration) ? el.duration : 0),
      error: () => {
        setPlaying(false)
        setError(true)
      },
      // carry on to the next song, and stop after the last one
      ended: () => current.current < tracks.length - 1 && load(current.current + 1, true),
    }
    Object.entries(on).forEach(([name, fn]) => el.addEventListener(name, fn))
    el.src = tracks[current.current].url
    ref.current = el
    return () => {
      Object.entries(on).forEach(([name, fn]) => el.removeEventListener(name, fn))
      el.pause()
    }
  }, [tracks, load])

  const toggle = useCallback(() => {
    if (ref.current.paused) play()
    else ref.current.pause()
  }, [play])

  const seek = useCallback((t) => {
    ref.current.currentTime = t
    setTime(t)
  }, [])

  // Previous / next keep playing if a song was playing, and stay paused if not
  const skip = useCallback((step) => load(current.current + step, !ref.current.paused), [load])

  const reset = useCallback(() => {
    ref.current.pause()
    load(0, false)
  }, [load])

  return { index, playing, time, duration, error, toggle, seek, skip, reset }
}
