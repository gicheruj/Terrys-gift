import { useEffect, useRef } from 'react'

export default function Snow() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)')
    let flakes = []
    let w = 0
    let h = 0
    let frame = 0
    let last = 0

    const make = () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 0.8 + Math.random() ** 2 * 2.6,
      phase: Math.random() * Math.PI * 2,
    })

    const draw = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05) || 0
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        f.y += (14 + f.r * 14) * dt
        f.x += Math.sin(now / 1400 + f.phase) * 12 * dt
        if (f.y > h + 4) Object.assign(f, make(), { y: -4 })
        ctx.globalAlpha = 0.25 + f.r / 5
        ctx.beginPath()
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
        ctx.fillStyle = '#fffaf0'
        ctx.fill()
      }
      if (!still.matches) frame = requestAnimationFrame(draw)
    }

    const start = () => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(draw)
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      flakes = Array.from({ length: Math.min(Math.round(w / 6), 140) }, make)
      start()
    }

    resize()
    window.addEventListener('resize', resize)
    still.addEventListener('change', start)
    return () => {
      cancelAnimationFrame(frame)
      window.removeEventListener('resize', resize)
      still.removeEventListener('change', start)
    }
  }, [])

  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
