import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

export function ToranamSVG() {
  return (
    <motion.svg
      viewBox="0 0 600 54"
      className="mx-auto h-auto w-full max-w-lg text-[#d4a64a]"
      fill="none"
      aria-hidden="true"
      animate={{ rotate: [-0.6, 0.6, -0.6] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Mango-leaf & Marigold Garland Line */}
      <path
        d="M12 10C140 34 220 34 300 16C380 34 460 34 588 10"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      {[60, 120, 180, 240, 300, 360, 420, 480, 540].map((x, idx) => {
        const y = idx === 4 ? 17 : idx % 2 === 0 ? 24 : 26
        return (
          <g key={x} transform={`translate(${x}, ${y})`}>
            {/* Mango leaf */}
            <path
              d="M0 0C5 8 5 18 0 24C-5 18 -5 8 0 0Z"
              stroke="currentColor"
              strokeWidth="1.2"
              fill="#1e462b"
              fillOpacity="0.35"
            />
            {/* Marigold dot */}
            <circle cx="0" cy="-2" r="3" fill="#d99b1c" />
          </g>
        )
      })}
    </motion.svg>
  )
}

export function KasutiDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`mx-auto my-5 flex w-full max-w-xs items-center justify-center gap-3 text-[var(--gold)] ${className}`}
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 240 24"
        className="h-6 w-60"
        fill="none"
      >
        {/* Ilkal / Kasuti Geometric Stitch Border */}
        <motion.path
          d="M8 12H86M154 12H232"
          stroke="currentColor"
          strokeWidth="1.1"
          initial={{ pathLength: 0, opacity: 0.4 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />
        <motion.path
          d="M94 12L104 4L114 12L104 20Z M126 12L136 4L146 12L136 20Z M112 12L120 3L128 12L120 21Z"
          stroke="currentColor"
          strokeWidth="1.25"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 1.0, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
        />
        <circle cx="120" cy="12" r="2.2" fill="#1a2e4c" />
      </motion.svg>
    </div>
  )
}

export function BrassDeepaSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 64"
      className={`h-11 w-9 text-[#c9a14e] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      {/* Flickering Flame */}
      <motion.path
        d="M24 6C27 12 28 16 24 20C20 16 21 12 24 6Z"
        fill="#e5a922"
        stroke="#fff3c4"
        strokeWidth="0.8"
        animate={{ scaleY: [1, 1.12, 0.95, 1.08, 1], opacity: [0.88, 1, 0.82, 1, 0.88] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '24px 20px' }}
      />
      {/* Brass Oil Lamp Bowl & Stand */}
      <path
        d="M12 24H36L31 32H17L12 24Z"
        stroke="currentColor"
        strokeWidth="1.4"
      />
      <path
        d="M24 32V50M16 54H32M19 50H29"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  )
}

export function PurnaKalashaSVG({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 54"
      className={`h-10 w-9 text-[var(--gold)] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M24 6C21 11 20 14 24 17C28 14 27 11 24 6Z"
        stroke="currentColor"
        strokeWidth="1.3"
      />
      <path
        d="M15 19C18 16 21 16 24 18C27 16 30 16 33 19"
        stroke="#1e462b"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
      <path
        d="M17 21H31L29 25C33 28 34 34 31 39C29 42 26.5 44 24 44C21.5 44 19 42 17 39C14 34 15 28 19 25L17 21Z"
        stroke="currentColor"
        strokeWidth="1.35"
      />
      <path d="M16 47H32" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" />
    </svg>
  )
}

export function FallingPetalsCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let rafId = 0
    let w = 0
    let h = 0
    let visible = true

    const resize = () => {
      const parent = canvas.parentElement
      w = parent ? parent.clientWidth : window.innerWidth
      h = parent ? parent.clientHeight : window.innerHeight
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    // Fewer particles on phones (< 640px)
    const count = window.innerWidth < 640 ? 6 : 14
    const petals = Array.from({ length: count }, (_, i) => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2.5 + Math.random() * 2,
      vy: 0.25 + Math.random() * 0.35,
      vx: (Math.random() - 0.5) * 0.25,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.02,
      isMarigold: i % 2 === 0,
    }))

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    observer.observe(canvas)

    const tick = () => {
      if (!document.hidden && visible) {
        ctx.clearRect(0, 0, w, h)
        for (const p of petals) {
          p.y += p.vy
          p.x += p.vx + Math.sin(p.y * 0.015) * 0.22
          p.rot += p.vRot
          if (p.y > h + 12) {
            p.y = -12
            p.x = Math.random() * w
          }
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
          ctx.fillStyle = p.isMarigold
            ? 'rgba(217, 155, 28, 0.42)'
            : 'rgba(250, 245, 235, 0.48)'
          ctx.fill()
          ctx.restore()
        }
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(rafId)
      observer.disconnect()
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none absolute inset-0 z-10 h-full w-full"
      aria-hidden="true"
    />
  )
}
