import { useEffect, useRef } from 'react'
import { motion } from 'motion/react'

export function FullWidthToranam() {
  return (
    <div
      className="pointer-events-none mx-auto w-full max-w-[1280px] overflow-hidden px-2"
      aria-hidden="true"
    >
      <motion.svg
        viewBox="0 0 1200 72"
        className="h-auto w-full origin-top text-[#9a7228]"
        fill="none"
        animate={{ rotate: [-0.35, 0.35, -0.35] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      >
        {/* Main Zari Cord */}
        <path
          d="M10 10C220 42 420 42 600 18C780 42 980 42 1190 10"
          stroke="currentColor"
          strokeWidth="1.35"
        />
        <path
          d="M30 14C230 46 430 46 600 22C770 46 970 46 1170 14"
          stroke="#c9a14e"
          strokeWidth="0.8"
          strokeDasharray="3 4"
        />

        {/* Fresh Mango Leaves & Marigolds */}
        {Array.from({ length: 19 }).map((_, idx) => {
          const x = 60 + idx * 60
          const t = Math.abs(idx - 9) / 9
          const y = 18 + (1 - Math.abs(t - 0.5) * 1.4) * 14
          return (
            <g key={x} transform={`translate(${x}, ${y})`}>
              {/* Paired Mango Leaves */}
              <path
                d="M0 2C5 12 4 24 0 32C-4 24 -5 12 0 2Z"
                fill="#1e462b"
                fillOpacity="0.82"
                stroke="#9a7228"
                strokeWidth="0.9"
              />
              <path
                d="M-3 4C-10 12 -9 22 -5 28"
                stroke="#2e633f"
                strokeWidth="0.8"
                opacity="0.7"
              />
              {/* Marigold Blossom */}
              <circle cx="0" cy="0" r="4.2" fill="#d99b1c" stroke="#9a7228" strokeWidth="0.7" />
              <circle cx="0" cy="0" r="1.6" fill="#5c101e" />
            </g>
          )
        })}
      </motion.svg>
    </div>
  )
}

export function MandapPillar({ side }: { side: 'left' | 'right' }) {
  const isRight = side === 'right'

  return (
    <div
      className={`pointer-events-none absolute inset-y-0 z-10 hidden select-none lg:flex lg:w-20 lg:flex-col lg:justify-between xl:w-32 ${
        isRight ? 'right-1 xl:right-3' : 'left-1 xl:left-3'
      }`}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 140 660"
        className={`h-full w-full ${isRight ? '-scale-x-100' : ''}`}
        fill="none"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Carved Chalukya Temple Pillar */}
        <g stroke="#9a7228" strokeWidth="1.15">
          {/* Pillar Capital */}
          <path d="M18 12H74L68 32H24L18 12Z" fill="#f2e7d3" fillOpacity="0.55" />
          <path d="M22 32H70V46H22V32Z" fill="#faf5eb" fillOpacity="0.65" />
          {/* Pillar Shaft */}
          <rect x="28" y="46" width="36" height="495" fill="#faf5eb" fillOpacity="0.5" />
          <line x1="36" y1="54" x2="36" y2="532" stroke="#c9a14e" strokeWidth="0.8" />
          <line x1="56" y1="54" x2="56" y2="532" stroke="#c9a14e" strokeWidth="0.8" />
          {/* Stepped Chalukya Medallions */}
          {[110, 220, 330, 440].map((y) => (
            <g key={y} transform={`translate(46, ${y})`}>
              <path d="M0 -14L10 0L0 14L-10 0Z" fill="#5c101e" fillOpacity="0.12" />
              <circle cx="0" cy="0" r="3.2" fill="#c9a14e" />
            </g>
          ))}
          {/* Pillar Base */}
          <path d="M16 541H76L82 562H10L16 541Z" fill="#f2e7d3" fillOpacity="0.65" />
        </g>

        {/* Tied Banana Plant (Leaves & Trunk) */}
        <g>
          <path
            d="M66 556C64 460 66 350 70 250"
            stroke="#1e462b"
            strokeWidth="4.5"
            strokeLinecap="round"
            opacity="0.82"
          />
          {/* Broad Banana Leaves */}
          <path
            d="M70 260C96 228 122 238 130 278C108 282 88 274 70 260Z"
            fill="#1e462b"
            fillOpacity="0.78"
            stroke="#9a7228"
            strokeWidth="0.85"
          />
          <path
            d="M68 286C98 278 124 300 124 340C102 332 82 314 68 286Z"
            fill="#285938"
            fillOpacity="0.76"
            stroke="#9a7228"
            strokeWidth="0.85"
          />
          <path
            d="M68 320C90 326 106 354 102 388C86 372 74 348 68 320Z"
            fill="#1e462b"
            fillOpacity="0.72"
            stroke="#9a7228"
            strokeWidth="0.8"
          />
        </g>

        {/* Hanging Mallige (Jasmine) Strings */}
        <g>
          <line x1="94" y1="22" x2="94" y2="210" stroke="#9a7228" strokeWidth="0.75" />
          <line x1="112" y1="26" x2="112" y2="178" stroke="#9a7228" strokeWidth="0.75" />
          {[42, 66, 90, 114, 138, 162, 186].map((y) => (
            <circle
              key={`j1-${y}`}
              cx="94"
              cy={y}
              r="3.2"
              fill="#faf5eb"
              stroke="#9a7228"
              strokeWidth="0.7"
            />
          ))}
          {[48, 72, 96, 120, 144, 168].map((y) => (
            <circle
              key={`j2-${y}`}
              cx="112"
              cy={y}
              r="2.8"
              fill="#faf5eb"
              stroke="#9a7228"
              strokeWidth="0.7"
            />
          ))}
          {/* Tiny Maroon/Gold Bell Tips */}
          <circle cx="94" cy="212" r="4" fill="#5c101e" stroke="#c9a14e" strokeWidth="0.9" />
          <circle cx="112" cy="180" r="3.5" fill="#d99b1c" stroke="#9a7228" strokeWidth="0.8" />
        </g>

        {/* Base: Purna Kalasha with Coconut & Mango Leaves */}
        <g transform="translate(88, 560)">
          {/* Coconut */}
          <circle cx="18" cy="18" r="8" fill="#5c3d24" stroke="#9a7228" strokeWidth="0.9" />
          {/* Mango Leaves */}
          <path d="M18 18C8 8 4 14 10 22" fill="#1e462b" stroke="#9a7228" strokeWidth="0.75" />
          <path d="M18 18C28 8 32 14 26 22" fill="#1e462b" stroke="#9a7228" strokeWidth="0.75" />
          {/* Brass Kalasha Pot */}
          <path
            d="M8 24H28L25 29C30 33 31 41 26 47C23 50 13 50 10 47C5 41 6 33 11 29L8 24Z"
            fill="#d4a64a"
            fillOpacity="0.45"
            stroke="#9a7228"
            strokeWidth="1.15"
          />
          <line x1="8" y1="52" x2="28" y2="52" stroke="#9a7228" strokeWidth="1.2" />
        </g>

        {/* Base: Brass Deepa with Flickering Flame */}
        <g transform="translate(18, 566)">
          <motion.path
            d="M18 2C21 8 22 12 18 16C14 12 15 8 18 2Z"
            fill="#d99b1c"
            stroke="#fff3c4"
            strokeWidth="0.7"
            animate={{ opacity: [0.78, 1, 0.82, 1], scaleY: [1, 1.1, 0.94, 1] }}
            transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ transformOrigin: '18px 16px' }}
          />
          <path
            d="M7 18H29L24 25H12L7 18Z"
            fill="#c9a14e"
            fillOpacity="0.4"
            stroke="#9a7228"
            strokeWidth="1.15"
          />
          <path d="M18 25V42M10 45H26" stroke="#9a7228" strokeWidth="1.2" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  )
}

export function RangoliBorder() {
  return (
    <div
      className="pointer-events-none mx-auto mt-2 w-full max-w-3xl px-6 opacity-45"
      aria-hidden="true"
    >
      <svg viewBox="0 0 800 28" className="h-auto w-full text-[#9a7228]" fill="none">
        <line x1="20" y1="14" x2="340" y2="14" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 4" />
        <line x1="460" y1="14" x2="780" y2="14" stroke="currentColor" strokeWidth="0.85" strokeDasharray="4 4" />
        <g transform="translate(400, 14)">
          <path d="M-36 0L-24 -7L-12 0L-24 7Z" stroke="currentColor" strokeWidth="1" />
          <path d="M12 0L24 -7L36 0L24 7Z" stroke="currentColor" strokeWidth="1" />
          <path d="M-10 0L0 -10L10 0L0 10Z" stroke="#5c101e" strokeWidth="1.1" />
          <circle cx="0" cy="0" r="2.5" fill="currentColor" />
        </g>
      </svg>
    </div>
  )
}

export function DriftingJasminePetals() {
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
      h = parent ? parent.clientHeight : 680
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    resize()
    window.addEventListener('resize', resize)

    const count = window.innerWidth < 640 ? 4 : 9
    const petals = Array.from({ length: count }, () => ({
      x: Math.random() * w,
      y: Math.random() * h,
      r: 2.2 + Math.random() * 1.6,
      vy: 0.22 + Math.random() * 0.28,
      vx: (Math.random() - 0.5) * 0.22,
      rot: Math.random() * Math.PI * 2,
      vRot: (Math.random() - 0.5) * 0.018,
    }))

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting
      },
      { threshold: 0.05 }
    )
    obs.observe(canvas)

    const draw = () => {
      if (!document.hidden && visible) {
        ctx.clearRect(0, 0, w, h)
        for (const p of petals) {
          p.y += p.vy
          p.x += p.vx + Math.sin(p.y * 0.018) * 0.2
          p.rot += p.vRot
          if (p.y > h + 10) {
            p.y = -10
            p.x = Math.random() * w
          }
          ctx.save()
          ctx.translate(p.x, p.y)
          ctx.rotate(p.rot)
          ctx.beginPath()
          ctx.ellipse(0, 0, p.r, p.r * 0.55, 0, 0, Math.PI * 2)
          ctx.fillStyle = 'rgba(250, 245, 235, 0.72)'
          ctx.strokeStyle = 'rgba(154, 114, 40, 0.25)'
          ctx.lineWidth = 0.6
          ctx.fill()
          ctx.stroke()
          ctx.restore()
        }
      }
      rafId = requestAnimationFrame(draw)
    }

    rafId = requestAnimationFrame(draw)
    return () => {
      cancelAnimationFrame(rafId)
      obs.disconnect()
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
