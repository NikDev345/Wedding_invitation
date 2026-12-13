import { type ReactNode, useEffect, useId, useRef, useState } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'

export type TempleMarginVariant =
  | 'invitation'
  | 'countdown'
  | 'gallery'
  | 'celebrations'
  | 'timeline'
  | 'venue'
  | 'blessings'

interface TempleMarginsProps {
  variant: TempleMarginVariant
  children: ReactNode
  accentColor?: string
  dark?: boolean
  showDivider?: boolean
  dividerStyle?: 'ilkal' | 'kasuti'
  contentClassName?: string
  className?: string
}

/**
 * Thin Ilkal-border or Kasuti-pattern horizontal divider between sections.
 */
export function SectionPatternDivider({
  style = 'kasuti',
  dark = false,
  className = '',
}: {
  style?: 'ilkal' | 'kasuti'
  dark?: boolean
  className?: string
}) {
  const stroke = dark ? '#c9a14e' : '#9a7228'
  const accent = dark ? '#e5c478' : '#1a2e4c'

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none mx-auto flex w-full max-w-[1160px] items-center justify-center px-4 py-2 ${className}`}
    >
      {style === 'ilkal' ? (
        <svg
          viewBox="0 0 800 18"
          className="h-[14px] w-full max-w-4xl opacity-65"
          fill="none"
          preserveAspectRatio="none"
        >
          <line x1="0" y1="3" x2="800" y2="3" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.65" />
          <line x1="0" y1="15" x2="800" y2="15" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.65" />
          {/* Traditional Ilkal Teni (rice-grain) zigzag band */}
          {Array.from({ length: 40 }).map((_, idx) => {
            const x = idx * 20
            return (
              <path
                key={idx}
                d={`M${x} 9 L${x + 10} 4.5 L${x + 20} 9 L${x + 10} 13.5 Z`}
                stroke={idx % 2 === 0 ? stroke : accent}
                strokeWidth="0.85"
                strokeOpacity="0.7"
                fill={idx % 4 === 0 ? stroke : 'none'}
                fillOpacity="0.18"
              />
            )
          })}
        </svg>
      ) : (
        <svg viewBox="0 0 600 22" className="h-[18px] w-full max-w-3xl opacity-70" fill="none">
          <line x1="0" y1="11" x2="236" y2="11" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.5" />
          <line x1="364" y1="11" x2="600" y2="11" stroke={stroke} strokeWidth="0.9" strokeOpacity="0.5" />
          {/* Central Kasuti Gopura / Lotus motif */}
          <g transform="translate(248, 1)">
            <path
              d="M52 2 L60 10 L52 18 L44 10 Z M36 6 L42 10 L36 14 L30 10 Z M68 6 L74 10 L68 14 L62 10 Z"
              stroke={stroke}
              strokeWidth="1"
            />
            <circle cx="52" cy="10" r="2.2" fill={accent} fillOpacity="0.75" />
            <path d="M12 10 L26 10 M78 10 L92 10" stroke={stroke} strokeWidth="0.9" strokeDasharray="2 3" />
          </g>
        </svg>
      )}
    </div>
  )
}

/**
 * Slim carved Chalukya-style stone pillar entwined with mango leaves & jasmine.
 */
function ChalukyaPillarSVG({
  side,
  dark,
  active,
  reducedMotion,
}: {
  side: 'left' | 'right'
  dark: boolean
  active: boolean
  reducedMotion: boolean
}) {
  const uid = useId().replace(/:/g, '')
  const gold = dark ? '#d4af5a' : '#9a7228'
  const goldSoft = dark ? '#e8cc84' : '#c9a14e'
  const leaf = dark ? '#2d6a42' : '#1e462b'
  const jasmine = '#fffdf8'

  return (
    <svg
      viewBox="0 0 96 640"
      className="h-full w-full overflow-visible"
      fill="none"
      style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }}
    >
      <defs>
        <linearGradient id={`pillar-shaft-${uid}`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor={gold} stopOpacity="0.06" />
          <stop offset="50%" stopColor={goldSoft} stopOpacity="0.18" />
          <stop offset="100%" stopColor={gold} stopOpacity="0.05" />
        </linearGradient>
      </defs>

      {/* Stepped Chalukya Capital (Top) */}
      <g stroke={gold} strokeWidth="1.05" strokeOpacity="0.75">
        <path d="M18 14 H70 L64 26 H24 Z" fill={`url(#pillar-shaft-${uid})`} />
        <path d="M22 26 H66 L60 36 H28 Z" />
        <path d="M26 36 Q44 46 62 36" />
        <circle cx="44" cy="20" r="2.2" fill={goldSoft} fillOpacity="0.65" />
      </g>

      {/* Slim Carved Shaft */}
      <rect
        x="31"
        y="40"
        width="26"
        height="552"
        fill={`url(#pillar-shaft-${uid})`}
        stroke={gold}
        strokeWidth="0.9"
        strokeOpacity="0.5"
      />
      <line x1="38" y1="42" x2="38" y2="590" stroke={gold} strokeWidth="0.6" strokeOpacity="0.35" />
      <line x1="50" y1="42" x2="50" y2="590" stroke={gold} strokeWidth="0.6" strokeOpacity="0.35" />

      {/* Carved Chalukya Medallions along shaft */}
      {[120, 260, 400, 520].map((y) => (
        <g key={y} transform={`translate(44, ${y})`} stroke={gold} strokeWidth="0.9" strokeOpacity="0.65">
          <rect x="-11" y="-11" width="22" height="22" rx="2" />
          <path d="M0 -8 L7 0 L0 8 L-7 0 Z" />
          <circle cx="0" cy="0" r="2" fill={goldSoft} fillOpacity="0.7" />
        </g>
      ))}

      {/* Entwined Mango Leaves & Jasmine Vine */}
      <motion.g
        animate={
          active && !reducedMotion
            ? { rotate: [-0.8, 0.8, -0.8] }
            : { rotate: 0 }
        }
        transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
        style={{ transformOrigin: '44px 60px' }}
      >
        <path
          d="M28 52 Q64 130 28 210 Q64 290 28 370 Q64 450 28 530 Q52 565 36 588"
          stroke={leaf}
          strokeWidth="1.2"
          strokeOpacity="0.65"
          fill="none"
        />
        {[85, 165, 245, 325, 405, 485, 555].map((y, idx) => {
          const onRight = idx % 2 === 0
          const x = onRight ? 50 : 32
          const rot = onRight ? 28 : -32
          return (
            <g key={y} transform={`translate(${x}, ${y}) rotate(${rot})`}>
              <path
                d="M0 0 C7 -6 16 -4 20 2 C14 7 6 6 0 0 Z"
                fill={leaf}
                fillOpacity="0.32"
                stroke={leaf}
                strokeWidth="0.9"
                strokeOpacity="0.7"
              />
              {/* Jasmine bud cluster */}
              <circle cx="-2" cy="4" r="2.1" fill={jasmine} stroke={gold} strokeWidth="0.65" />
              <circle cx="2" cy="6" r="1.8" fill={jasmine} stroke={gold} strokeWidth="0.65" />
            </g>
          )
        })}
      </motion.g>

      {/* Stepped Chalukya Base (Bottom) */}
      <g stroke={gold} strokeWidth="1.05" strokeOpacity="0.75">
        <path d="M24 592 H64 L68 606 H20 Z" fill={`url(#pillar-shaft-${uid})`} />
        <path d="M16 606 H72 L76 624 H12 Z" fill={`url(#pillar-shaft-${uid})`} />
      </g>
    </svg>
  )
}

/**
 * Section-specific South Indian ornament rendered beside the pillar.
 */
function SectionOrnamentSVG({
  variant,
  side,
  dark,
  accentColor,
  active,
  reducedMotion,
}: {
  variant: TempleMarginVariant
  side: 'left' | 'right'
  dark: boolean
  accentColor?: string
  active: boolean
  reducedMotion: boolean
}) {
  const gold = dark ? '#dfb966' : '#9a7228'
  const goldBright = dark ? '#f3d88c' : '#c9a14e'
  const leaf = dark ? '#2d6a42' : '#1e462b'
  const flame = '#f3a833'
  const lotus = accentColor || '#d4828f'

  if (variant === 'invitation' || variant === 'celebrations') {
    // Banana plants + Purna Kalasha
    return (
      <svg
        viewBox="0 0 90 220"
        className="w-full overflow-visible"
        fill="none"
        style={{ transform: side === 'right' ? 'scaleX(-1)' : undefined }}
      >
        {/* Banana plant leaves */}
        <motion.g
          animate={active && !reducedMotion ? { rotate: [-1.4, 1.2, -1.4] } : { rotate: 0 }}
          transition={{ duration: 5.8, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '45px 150px' }}
        >
          <path d="M45 155 L45 80" stroke={leaf} strokeWidth="2.2" strokeOpacity="0.75" />
          <path
            d="M45 96 C22 72 8 44 16 24 C28 38 40 62 45 96 Z"
            fill={leaf}
            fillOpacity="0.28"
            stroke={leaf}
            strokeWidth="1"
          />
          <path
            d="M45 90 C68 64 82 38 74 18 C62 34 50 58 45 90 Z"
            fill={leaf}
            fillOpacity="0.24"
            stroke={leaf}
            strokeWidth="1"
          />
          <path
            d="M45 112 C20 100 6 82 10 64 C22 76 34 92 45 112 Z"
            fill={leaf}
            fillOpacity="0.22"
            stroke={leaf}
            strokeWidth="0.9"
          />
        </motion.g>
        {/* Purna Kalasha at base */}
        <g transform="translate(23, 152)" stroke={gold} strokeWidth="1.1">
          <path d="M8 52 H36 L33 58 H11 Z" fill={goldBright} fillOpacity="0.22" />
          <path
            d="M12 52 C4 40 5 26 14 20 H30 C39 26 40 40 32 52 Z"
            fill={goldBright}
            fillOpacity="0.16"
          />
          {/* Mango leaves & coconut */}
          <path d="M16 20 C10 10 4 8 2 14 C8 16 12 18 16 20 Z" fill={leaf} fillOpacity="0.4" stroke={leaf} />
          <path d="M28 20 C34 10 40 8 42 14 C36 16 32 18 28 20 Z" fill={leaf} fillOpacity="0.4" stroke={leaf} />
          <ellipse cx="22" cy="14" rx="6.5" ry="7.5" fill="#7a532e" fillOpacity="0.35" stroke={gold} />
        </g>
      </svg>
    )
  }

  if (variant === 'countdown') {
    // Tall brass deepas glowing against dark background
    return (
      <svg viewBox="0 0 80 220" className="w-full overflow-visible" fill="none">
        <g stroke={goldBright} strokeWidth="1.1">
          <path d="M22 204 H58 L54 212 H26 Z" fill={goldBright} fillOpacity="0.2" />
          <line x1="40" y1="68" x2="40" y2="204" strokeWidth="2.2" />
          <path d="M24 128 H56 L48 136 H32 Z" fill={goldBright} fillOpacity="0.18" />
          <path d="M18 76 C26 90 54 90 62 76 Z" fill={goldBright} fillOpacity="0.25" />
          <path d="M35 68 L40 58 L45 68 Z" fill={goldBright} fillOpacity="0.45" />
        </g>
        {/* Flickering deepa flame (transform + opacity only) */}
        <motion.g
          animate={
            active && !reducedMotion
              ? { scale: [1, 1.09, 0.96, 1.05, 1], opacity: [0.85, 1, 0.78, 0.98, 0.85] }
              : { scale: 1, opacity: 0.9 }
          }
          transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '40px 52px' }}
        >
          <circle cx="40" cy="48" r="16" fill={flame} fillOpacity="0.16" />
          <path d="M40 34 C46 42 46 54 40 58 C34 54 34 42 40 34 Z" fill={flame} />
          <path d="M40 41 C43 46 43 53 40 55 C37 53 37 46 40 41 Z" fill="#fff7d6" />
        </motion.g>
      </svg>
    )
  }

  if (variant === 'gallery') {
    // Temple bells (swing once on entering view) and marigold strings
    return (
      <svg viewBox="0 0 80 210" className="w-full overflow-visible" fill="none">
        {/* Marigold string */}
        <line x1="22" y1="0" x2="22" y2="120" stroke={gold} strokeWidth="0.9" strokeOpacity="0.6" />
        {[24, 48, 72, 96].map((y) => (
          <circle
            key={y}
            cx="22"
            cy={y}
            r="6.5"
            fill="#d99b1c"
            fillOpacity="0.32"
            stroke={gold}
            strokeWidth="0.9"
          />
        ))}
        {/* Hanging Temple Bell that swings once on entering view */}
        <motion.g
          initial={reducedMotion ? false : { rotate: side === 'left' ? -10 : 10 }}
          whileInView={{ rotate: [side === 'left' ? -10 : 10, side === 'left' ? 7 : -7, -3, 1.5, 0] }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 2.4, ease: 'easeOut' }}
          style={{ transformOrigin: '54px 0px' }}
        >
          <line x1="54" y1="0" x2="54" y2="48" stroke={gold} strokeWidth="1.1" />
          <path
            d="M42 78 C42 58 66 58 66 78 L72 90 H36 Z"
            fill={goldBright}
            fillOpacity="0.22"
            stroke={gold}
            strokeWidth="1.1"
          />
          <circle cx="54" cy="93" r="3.2" fill={gold} />
        </motion.g>
      </svg>
    )
  }

  if (variant === 'venue') {
    // Temple Gopuram silhouette
    return (
      <svg viewBox="0 0 90 180" className="w-full overflow-visible" fill="none">
        <g stroke={gold} strokeWidth="1" strokeOpacity="0.72" fill={goldBright} fillOpacity="0.08">
          <path d="M42 12 L45 4 L48 12" />
          <rect x="33" y="14" width="24" height="14" rx="2" />
          <path d="M27 32 H63 L59 54 H31 Z" />
          <path d="M21 56 H69 L64 82 H26 Z" />
          <path d="M15 84 H75 L69 116 H21 Z" />
          <path d="M10 118 H80 V168 H56 V134 C56 124 34 124 34 134 V168 H10 Z" />
        </g>
      </svg>
    )
  }

  if (variant === 'blessings') {
    // Lotus pond, lamps & falling petals
    return (
      <svg viewBox="0 0 90 210" className="w-full overflow-visible" fill="none">
        {/* Drifting petals */}
        {!reducedMotion && active && (
          <>
            <motion.ellipse
              cx="26"
              cy="30"
              rx="4"
              ry="2.2"
              fill={lotus}
              fillOpacity="0.55"
              animate={{ y: [0, 75], x: [0, 10, -4], opacity: [0, 0.85, 0] }}
              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
            />
            <motion.ellipse
              cx="60"
              cy="18"
              rx="3.5"
              ry="2"
              fill={goldBright}
              fillOpacity="0.55"
              animate={{ y: [0, 88], x: [0, -8, 4], opacity: [0, 0.8, 0] }}
              transition={{ duration: 7.2, delay: 1.8, repeat: Infinity, ease: 'easeInOut' }}
            />
          </>
        )}
        {/* Small oil lamp */}
        <g transform="translate(26, 118)" stroke={gold} strokeWidth="1">
          <path d="M6 26 H32 L26 34 H12 Z" fill={goldBright} fillOpacity="0.22" />
          <motion.path
            d="M19 10 C23 16 23 23 19 25 C15 23 15 16 19 10 Z"
            fill={flame}
            animate={active && !reducedMotion ? { scale: [1, 1.08, 0.96, 1], opacity: [0.8, 1, 0.8] } : undefined}
            transition={{ duration: 2.2, repeat: Infinity }}
            style={{ transformOrigin: '19px 22px' }}
          />
        </g>
        {/* Lotus Pond */}
        <g transform="translate(8, 162)">
          <ellipse cx="37" cy="28" rx="34" ry="8" stroke={gold} strokeWidth="0.9" strokeOpacity="0.5" />
          <path
            d="M37 6 C43 14 43 22 37 26 C31 22 31 14 37 6 Z"
            fill={lotus}
            fillOpacity="0.35"
            stroke={gold}
            strokeWidth="0.9"
          />
          <path
            d="M37 26 C27 22 22 14 25 10 C31 12 35 18 37 26 Z"
            fill={lotus}
            fillOpacity="0.25"
            stroke={gold}
            strokeWidth="0.85"
          />
          <path
            d="M37 26 C47 22 52 14 49 10 C43 12 39 18 37 26 Z"
            fill={lotus}
            fillOpacity="0.25"
            stroke={gold}
            strokeWidth="0.85"
          />
        </g>
      </svg>
    )
  }

  // Default / celebrations / timeline: Lotus + Jasmine + Small Diya
  return (
    <svg viewBox="0 0 84 180" className="w-full overflow-visible" fill="none">
      <g transform="translate(18, 110)" stroke={gold} strokeWidth="1">
        <path
          d="M24 0 C30 8 30 16 24 20 C18 16 18 8 24 0 Z"
          fill={lotus}
          fillOpacity="0.32"
        />
        <path
          d="M24 20 C14 16 10 8 13 4 C19 6 22 12 24 20 Z"
          fill={lotus}
          fillOpacity="0.22"
        />
        <path
          d="M24 20 C34 16 38 8 35 4 C29 6 26 12 24 20 Z"
          fill={lotus}
          fillOpacity="0.22"
        />
        {/* Small Diya */}
        <path d="M12 38 H36 L30 45 H18 Z" fill={goldBright} fillOpacity="0.24" />
        <path d="M24 26 C27 31 27 36 24 38 C21 36 21 31 24 26 Z" fill={flame} />
      </g>
    </svg>
  )
}

/**
 * Top Toranam strip shown on mobile/tablet (< 1024px) and celebrations.
 */
function CompactTopToranam({ dark }: { dark: boolean }) {
  const gold = dark ? '#d4af5a' : '#9a7228'
  const leaf = dark ? '#2d6a42' : '#1e462b'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none mx-auto flex w-full max-w-md items-center justify-center px-6 pt-2 lg:hidden"
    >
      <svg viewBox="0 0 360 28" className="h-6 w-full opacity-75" fill="none">
        <path d="M8 6 Q180 18 352 6" stroke={gold} strokeWidth="1" />
        {[36, 76, 116, 156, 204, 244, 284, 324].map((x) => (
          <path
            key={x}
            d={`M${x} 9 C${x - 6} 18 ${x - 2} 25 ${x} 26 C${x + 2} 25 ${x + 6} 18 ${x} 9 Z`}
            fill={leaf}
            fillOpacity="0.32"
            stroke={leaf}
            strokeWidth="0.8"
          />
        ))}
        <circle cx="180" cy="14" r="4.5" fill="#d99b1c" fillOpacity="0.65" stroke={gold} strokeWidth="0.8" />
      </svg>
    </div>
  )
}

/**
 * TempleMargins — Reusable "walk through a temple towards the muhurtham" side-decoration wrapper.
 * - >= 1280px (xl): Full carved Chalukya pillars + entwined mango leaves/jasmine + section ornament sized to real margin width.
 * - 1024px–1279px (lg): Narrow edge vines.
 * - < 1024px (mobile/tablet): Top toranam and small corner flowers only.
 */
export function TempleMargins({
  variant,
  children,
  accentColor,
  dark = false,
  showDivider = false,
  dividerStyle = 'kasuti',
  contentClassName = 'max-w-[1160px]',
  className = '',
}: TempleMarginsProps) {
  const sectionRef = useRef<HTMLDivElement>(null)
  const [inView, setInView] = useState(false)
  const reducedMotion = useReducedMotion() ?? false

  useEffect(() => {
    const el = sectionRef.current
    if (!el || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { rootMargin: '120px 0px' }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })
  const pillarY = useTransform(scrollYProgress, [0, 1], reducedMotion ? [0, 0] : [18, -18])

  const gold = dark ? '#d4af5a' : '#9a7228'
  const leaf = dark ? '#2d6a42' : '#1e462b'

  return (
    <div ref={sectionRef} className={`relative w-full overflow-x-clip ${className}`}>
      {showDivider && <SectionPatternDivider style={dividerStyle} dark={dark} />}

      {/* Mobile & Tablet (< 1024px): Top Toranam + Subtle Corner Flowers */}
      <CompactTopToranam dark={dark} />
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="pointer-events-none absolute left-2 top-2 h-7 w-7 opacity-55 lg:hidden"
        fill="none"
      >
        <path d="M6 34 C10 18 18 10 34 6" stroke={gold} strokeWidth="0.9" />
        <circle cx="14" cy="14" r="3.2" fill="#d99b1c" fillOpacity="0.45" stroke={gold} strokeWidth="0.7" />
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 44 44"
        className="pointer-events-none absolute right-2 top-2 h-7 w-7 opacity-55 lg:hidden"
        fill="none"
        style={{ transform: 'scaleX(-1)' }}
      >
        <path d="M6 34 C10 18 18 10 34 6" stroke={gold} strokeWidth="0.9" />
        <circle cx="14" cy="14" r="3.2" fill="#d99b1c" fillOpacity="0.45" stroke={gold} strokeWidth="0.7" />
      </svg>

      {/* Tablet/Small Laptop (1024px–1279px): Narrow Edge Vines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 left-1 hidden w-7 lg:block xl:hidden"
      >
        <svg viewBox="0 0 32 400" className="h-full w-full opacity-60" fill="none" preserveAspectRatio="none">
          <path d="M14 0 Q24 100 12 200 Q24 300 14 400" stroke={leaf} strokeWidth="1.2" />
          {[60, 140, 220, 300, 360].map((y) => (
            <circle key={y} cx="16" cy={y} r="2.5" fill="#fffdf8" stroke={gold} strokeWidth="0.7" />
          ))}
        </svg>
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-6 right-1 hidden w-7 lg:block xl:hidden"
      >
        <svg
          viewBox="0 0 32 400"
          className="h-full w-full opacity-60"
          fill="none"
          preserveAspectRatio="none"
          style={{ transform: 'scaleX(-1)' }}
        >
          <path d="M14 0 Q24 100 12 200 Q24 300 14 400" stroke={leaf} strokeWidth="1.2" />
          {[60, 140, 220, 300, 360].map((y) => (
            <circle key={y} cx="16" cy={y} r="2.5" fill="#fffdf8" stroke={gold} strokeWidth="0.7" />
          ))}
        </svg>
      </div>

      {/* Desktop (>= 1280px): Full Chalukya Pillars + Section Ornaments sized to real margin width */}
      <motion.div
        aria-hidden="true"
        style={{ y: pillarY }}
        className="pointer-events-none absolute inset-y-4 left-2 hidden w-[clamp(64px,calc((100vw-1160px)/2-14px),172px)] flex-col items-center justify-between xl:flex"
      >
        <div className="h-[68%] w-full max-w-[96px]">
          <ChalukyaPillarSVG side="left" dark={dark} active={inView} reducedMotion={reducedMotion} />
        </div>
        <div className="w-full max-w-[90px] shrink-0">
          <SectionOrnamentSVG
            variant={variant}
            side="left"
            dark={dark}
            accentColor={accentColor}
            active={inView}
            reducedMotion={reducedMotion}
          />
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        style={{ y: pillarY }}
        className="pointer-events-none absolute inset-y-4 right-2 hidden w-[clamp(64px,calc((100vw-1160px)/2-14px),172px)] flex-col items-center justify-between xl:flex"
      >
        <div className="h-[68%] w-full max-w-[96px]">
          <ChalukyaPillarSVG side="right" dark={dark} active={inView} reducedMotion={reducedMotion} />
        </div>
        <div className="w-full max-w-[90px] shrink-0">
          <SectionOrnamentSVG
            variant={variant}
            side="right"
            dark={dark}
            accentColor={accentColor}
            active={inView}
            reducedMotion={reducedMotion}
          />
        </div>
      </motion.div>

      {/* Main Content Container */}
      <div className={`relative z-10 mx-auto w-full ${contentClassName}`}>{children}</div>
    </div>
  )
}
