import { useEffect, useRef } from 'react'

interface Mote {
  x: number
  y: number
  r: number
  vy: number
  vx: number
  alpha: number
  phase: number
  isPetal: boolean
  rot: number
  vRot: number
}

export function GoldParticles() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    let rafId = 0
    let width = 0
    let height = 0

    const resize = () => {
      const parent = canvas.parentElement
      width = parent ? parent.clientWidth : window.innerWidth
      height = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = width * dpr
      canvas.height = height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Sparse gold dust motes + delicate drifting petals for luxury atmosphere
    const motes: Mote[] = Array.from({ length: 24 }, (_, i) => {
      const isPetal = i % 5 === 0
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        r: isPetal ? 2.6 + Math.random() * 1.4 : 0.8 + Math.random() * 1.4,
        vy: isPetal ? 0.14 + Math.random() * 0.14 : -(0.07 + Math.random() * 0.14),
        vx: (Math.random() - 0.5) * 0.14,
        alpha: isPetal ? 0.28 + Math.random() * 0.2 : 0.2 + Math.random() * 0.35,
        phase: Math.random() * Math.PI * 2,
        isPetal,
        rot: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.012,
      }
    })

    const draw = (time: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(draw)
        return
      }

      ctx.clearRect(0, 0, width, height)
      for (const m of motes) {
        m.y += m.vy
        m.x += m.vx + Math.sin(time * 0.0007 + m.phase) * 0.1
        m.rot += m.vRot

        if (m.y < -12) {
          m.y = height + 12
          m.x = Math.random() * width
        } else if (m.y > height + 12) {
          m.y = -12
          m.x = Math.random() * width
        }
        if (m.x < -12) m.x = width + 12
        if (m.x > width + 12) m.x = -12

        const shimmer = 0.55 + 0.45 * Math.sin(time * 0.0016 + m.phase)
        const a = (m.alpha * shimmer).toFixed(3)

        if (m.isPetal) {
          ctx.save()
          ctx.translate(m.x, m.y)
          ctx.rotate(m.rot)
          ctx.beginPath()
          ctx.ellipse(0, 0, m.r, m.r * 0.52, 0, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(199, 107, 126, ${a})`
          ctx.fill()
          ctx.restore()
        } else {
          ctx.beginPath()
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2)
          ctx.fillStyle = `rgba(182, 134, 44, ${a})`
          ctx.fill()
        }
      }

      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)

    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-20 h-full w-full"
      aria-hidden="true"
    />
  )
}
