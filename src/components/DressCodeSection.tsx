import { useMemo } from 'react'
import { motion, useReducedMotion } from 'motion/react'
import { TempleMargins } from './TempleMargins'

interface DressDrape {
  day: string
  weekday: string
  colourName: string
  outfit: string
  /** Silk drape gradient */
  silkBg: string
  /** Whether the silk is dark so text should be ivory instead of espresso */
  darkText: boolean
  /** Accent zari / border colour */
  zariHex: string
}

const DRESS_DRAPES: DressDrape[] = [
  {
    day: '24',
    weekday: 'Thu',
    colourName: 'Red',
    outfit: 'Red saree',
    silkBg: 'linear-gradient(155deg, #8e1e2b 0%, #6d121d 55%, #510c14 100%)',
    darkText: false,
    zariHex: '#f0cf7b',
  },
  {
    day: '25',
    weekday: 'Fri',
    colourName: 'Green',
    outfit: 'Green saree',
    silkBg: 'linear-gradient(155deg, #1f5c3d 0%, #14442b 58%, #0d2e1d 100%)',
    darkText: false,
    zariHex: '#ecd084',
  },
  {
    day: '26',
    weekday: 'Sat',
    colourName: 'Rose & Midnight Blue',
    outfit: 'Work saree / Gown',
    silkBg: 'linear-gradient(150deg, #983a5b 0%, #5b2e4d 45%, #162847 100%)',
    darkText: false,
    zariHex: '#f0cf7b',
  },
  {
    day: '27',
    weekday: 'Sun',
    colourName: 'Turmeric Yellow',
    outfit: 'Yellow saree',
    silkBg: 'linear-gradient(155deg, #f3c146 0%, #e09f1f 58%, #c98612 100%)',
    darkText: true,
    zariHex: '#6f470c',
  },
  {
    day: '28',
    weekday: 'Mon',
    colourName: 'Ivory & Gold',
    outfit: 'Wedding silks',
    silkBg: 'linear-gradient(155deg, #fcf6e8 0%, #f1e3c4 58%, #e4cfa3 100%)',
    darkText: true,
    zariHex: '#8d651d',
  },
  {
    day: '29',
    weekday: 'Tue',
    colourName: 'Saffron & Gold',
    outfit: 'Traditional temple wear',
    silkBg: 'linear-gradient(155deg, #d86d1c 0%, #b75011 58%, #933c09 100%)',
    darkText: false,
    zariHex: '#f8dfa0',
  },
  {
    day: '30',
    weekday: 'Wed',
    colourName: 'Pearl & Gold',
    outfit: 'Traditional silks',
    silkBg: 'linear-gradient(155deg, #fbf9f3 0%, #efe9da 58%, #e2d7be 100%)',
    darkText: true,
    zariHex: '#8a6420',
  },
]

function getIndiaDecemberDay(): string | null {
  try {
    const parts = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Asia/Kolkata',
      month: '2-digit',
      day: '2-digit',
    }).formatToParts(new Date())
    const month = parts.find((p) => p.type === 'month')?.value
    const day = parts.find((p) => p.type === 'day')?.value
    if (month === '12' && day) {
      const n = Number(day)
      if (n >= 24 && n <= 30) return String(n)
    }
  } catch {
    // Fallback ignored
  }
  return null
}

/**
 * Carved brass rod with mango-leaf toranam gently swaying above the silk drapes.
 */
function BrassRodWithToranam({ reducedMotion }: { reducedMotion: boolean }) {
  return (
    <div aria-hidden="true" className="relative mx-auto mb-4 w-full max-w-[1160px] select-none">
      {/* Carved Brass Rod */}
      <div className="relative mx-auto flex items-center">
        <span className="h-4 w-4 shrink-0 rounded-full border border-[#735116] bg-[radial-gradient(circle_at_35%_35%,#f6de94,#9e7424)] shadow-sm" />
        <div className="h-2.5 w-full rounded-full border-y border-[#785519]/70 bg-[linear-gradient(180deg,#f5db90_0%,#c6983d_45%,#88621c_85%,#dfb95c_100%)] shadow-[0_4px_12px_rgba(36,26,21,0.18)]" />
        <span className="h-4 w-4 shrink-0 rounded-full border border-[#735116] bg-[radial-gradient(circle_at_35%_35%,#f6de94,#9e7424)] shadow-sm" />
      </div>

      {/* Hanging Mango-Leaf Toranam */}
      <svg
        viewBox="0 0 1160 46"
        className="mx-auto -mt-0.5 h-8 w-[96%] overflow-visible sm:h-10"
        fill="none"
        preserveAspectRatio="none"
      >
        <motion.g
          animate={reducedMotion ? { rotate: 0 } : { rotate: [-0.45, 0.45, -0.45] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          style={{ transformOrigin: '580px 0px' }}
        >
          <path d="M12 3 Q580 18 1148 3" stroke="#9a7228" strokeWidth="1.2" strokeOpacity="0.8" />
          {Array.from({ length: 24 }).map((_, idx) => {
            const x = 32 + idx * 47.5
            const isMarigold = idx % 3 === 1
            return (
              <g key={idx} transform={`translate(${x}, ${idx % 2 === 0 ? 8 : 10})`}>
                <path
                  d="M0 0 C-7 12 -4 26 0 30 C4 26 7 12 0 0 Z"
                  fill="#1e462b"
                  fillOpacity="0.82"
                  stroke="#15351f"
                  strokeWidth="0.7"
                />
                <path d="M0 2 L0 26" stroke="#c9a14e" strokeWidth="0.5" strokeOpacity="0.65" />
                {isMarigold && (
                  <circle
                    cx="0"
                    cy="2"
                    r="5.2"
                    fill="#d99b1c"
                    stroke="#8e6516"
                    strokeWidth="0.7"
                  />
                )}
              </g>
            )
          })}
        </motion.g>
      </svg>
    </div>
  )
}

function SilkDrapeCard({
  drape,
  index,
  isToday,
  reducedMotion,
}: {
  drape: DressDrape
  index: number
  isToday: boolean
  reducedMotion: boolean
}) {
  const primaryText = drape.darkText ? '#241a15' : '#fff9ee'
  const secondaryText = drape.darkText ? '#4b382d' : 'rgba(255, 249, 238, 0.88)'
  const labelText = drape.darkText ? '#6d4c14' : '#f4d98c'

  return (
    <motion.article
      initial={reducedMotion ? false : { opacity: 0, scaleY: 0.78, y: -10 }}
      whileInView={{ opacity: 1, scaleY: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.65,
        delay: reducedMotion ? 0 : index * 0.07,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={{ transformOrigin: 'top center' }}
      className={`group relative flex flex-col ${
        isToday
          ? 'ring-2 ring-[var(--gold-bright)] ring-offset-4 ring-offset-[var(--bg)]'
          : ''
      }`}
    >
      {/* Brass Hanging Loops */}
      <div aria-hidden="true" className="mx-auto flex w-4/5 justify-between px-3">
        <span className="h-3 w-1.5 rounded-t-full border border-[#8a651d] bg-[linear-gradient(90deg,#f2d785,#9a7228)]" />
        <span className="h-3 w-1.5 rounded-t-full border border-[#8a651d] bg-[linear-gradient(90deg,#f2d785,#9a7228)]" />
      </div>

      {/* Silk Drape Body */}
      <div
        style={{ background: drape.silkBg }}
        className="relative flex flex-1 flex-col justify-between overflow-hidden border border-[#9a7228]/55 px-5 pt-5 pb-7 shadow-[0_18px_38px_-18px_rgba(26,20,14,0.38)] sm:min-h-[270px]"
      >
        {/* Woven Silk Crosshatch Texture (CSS gradients, zero external asset) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20 mix-blend-overlay"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, rgba(255,255,255,0.28) 0px, rgba(255,255,255,0.28) 1px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(0,0,0,0.22) 0px, rgba(0,0,0,0.22) 1px, transparent 1px, transparent 4px)',
          }}
        />

        {/* Soft Vertical Silk Pleat Highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background:
              'linear-gradient(90deg, rgba(0,0,0,0.16) 0%, rgba(255,255,255,0.22) 22%, rgba(0,0,0,0.08) 48%, rgba(255,255,255,0.18) 76%, rgba(0,0,0,0.16) 100%)',
          }}
        />

        {/* Soft Zari Shimmer on Hover (transform + opacity only) */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 -left-full w-2/3 -skew-x-12 bg-gradient-to-r from-transparent via-[#fff5cf]/35 to-transparent opacity-0 transition-all duration-700 ease-out group-hover:left-[135%] group-hover:opacity-100"
          />
        )}

        {/* Today's Drape Pill (24–30 Dec IST) */}
        {isToday && (
          <div className="relative z-10 mb-2 flex justify-center">
            <span className="rounded-full border border-[#f5db90]/80 bg-[#1a2e4c] px-3 py-0.5 font-engraved text-[10px] font-semibold tracking-[0.2em] text-[#fff9ee] uppercase shadow-sm">
              Today&apos;s Colour
            </span>
          </div>
        )}

        {/* Date & Weekday */}
        <div className="relative z-10 text-center">
          <p
            style={{ color: labelText }}
            className="font-engraved text-xs font-semibold tracking-[0.26em] uppercase"
          >
            {drape.weekday}
          </p>
          <p
            style={{ color: primaryText }}
            className="mt-0.5 font-display text-4xl font-semibold leading-none sm:text-5xl"
          >
            {drape.day}
          </p>
          <p
            style={{ color: secondaryText }}
            className="mt-1 font-engraved text-[11px] tracking-[0.22em] uppercase"
          >
            December
          </p>
        </div>

        {/* Fine Gold Divider */}
        <div
          aria-hidden="true"
          style={{ backgroundColor: drape.zariHex }}
          className="relative z-10 mx-auto my-3 h-px w-12 opacity-65"
        />

        {/* Colour Name & Outfit */}
        <div className="relative z-10 text-center">
          <h4
            style={{ color: primaryText }}
            className="font-display text-xl font-semibold leading-snug sm:text-[22px]"
          >
            {drape.colourName}
          </h4>
          <p
            style={{ color: secondaryText }}
            className="mt-1.5 text-sm font-medium tracking-wide"
          >
            {drape.outfit}
          </p>
        </div>

        {/* Gold Zari Temple Border at Bottom */}
        <svg
          aria-hidden="true"
          viewBox="0 0 240 24"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 w-full"
          fill="none"
          preserveAspectRatio="none"
        >
          <rect x="0" y="18" width="240" height="6" fill={drape.zariHex} fillOpacity="0.45" />
          <line x1="0" y1="16" x2="240" y2="16" stroke={drape.zariHex} strokeWidth="1" strokeOpacity="0.85" />
          {/* Temple Spire / Gopura Tooth Zari Pattern */}
          {Array.from({ length: 16 }).map((_, idx) => {
            const x = idx * 15
            return (
              <path
                key={idx}
                d={`M${x} 16 L${x + 7.5} 4 L${x + 15} 16 Z`}
                fill={drape.zariHex}
                fillOpacity="0.55"
                stroke={drape.zariHex}
                strokeWidth="0.7"
              />
            )
          })}
        </svg>
      </div>
    </motion.article>
  )
}

export function DressCodeSection() {
  const reducedMotion = useReducedMotion() ?? false
  const todayDay = useMemo(() => getIndiaDecemberDay(), [])

  const firstRow = DRESS_DRAPES.slice(0, 4)
  const secondRow = DRESS_DRAPES.slice(4)

  return (
    <TempleMargins
      variant="timeline"
      showDivider
      dividerStyle="ilkal"
      contentClassName="max-w-[1200px] px-4 py-14 sm:px-8 sm:py-20"
    >
      <div className="mx-auto w-full text-center">
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-engraved text-sm font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
            24 – 30 December 2026
          </p>
          <h3 className="mt-2 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
            Dressed for the Celebrations
          </h3>
          <p className="mt-2 text-sm text-[var(--ink-muted)] sm:text-base">
            A colour for every day, 24-30 December 2026
          </p>
        </motion.div>

        <div className="mt-10">
          <BrassRodWithToranam reducedMotion={reducedMotion} />

          {/* Mobile & Tablet (< 1024px): 1 compact drape per row on phone, 2 columns on tablet */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:hidden">
            {DRESS_DRAPES.map((drape, idx) => (
              <SilkDrapeCard
                key={drape.day}
                drape={drape}
                index={idx}
                isToday={todayDay === drape.day}
                reducedMotion={reducedMotion}
              />
            ))}
          </div>

          {/* Desktop (>= 1024px): Rows of 4 and 3, centred, up to 1200px wide */}
          <div className="hidden space-y-8 lg:block">
            <div className="grid grid-cols-4 gap-6">
              {firstRow.map((drape, idx) => (
                <SilkDrapeCard
                  key={drape.day}
                  drape={drape}
                  index={idx}
                  isToday={todayDay === drape.day}
                  reducedMotion={reducedMotion}
                />
              ))}
            </div>

            <div className="flex justify-center gap-6">
              {secondRow.map((drape, idx) => (
                <div key={drape.day} className="w-[calc((100%-4.5rem)/4)]">
                  <SilkDrapeCard
                    drape={drape}
                    index={idx + 4}
                    isToday={todayDay === drape.day}
                    reducedMotion={reducedMotion}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </TempleMargins>
  )
}
