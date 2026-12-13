import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { weddingConfig } from '../config/weddingConfig'
import { SectionPatternDivider, TempleMargins } from './TempleMargins'

interface TimeLeft {
  days: number
  hours: number
  minutes: number
  seconds: number
  arrived: boolean
}

function getTimeLeft(): TimeLeft {
  const rawDiff = new Date(weddingConfig.isoDateTime).getTime() - Date.now()
  if (rawDiff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, arrived: true }
  }
  return {
    days: Math.floor(rawDiff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((rawDiff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((rawDiff / (1000 * 60)) % 60),
    seconds: Math.floor((rawDiff / 1000) % 60),
    arrived: false,
  }
}

export function WeddingCountdown() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(getTimeLeft)

  useEffect(() => {
    const id = window.setInterval(() => setTimeLeft(getTimeLeft()), 1000)
    return () => window.clearInterval(id)
  }, [])

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Minutes', value: timeLeft.minutes },
    { label: 'Seconds', value: timeLeft.seconds },
  ]

  return (
    <>
      <SectionPatternDivider style="kasuti" className="py-2" />
      <section
        aria-label="Countdown to the Muhurtham"
        className="relative overflow-hidden border-y border-[#c9a14e]/45 bg-[linear-gradient(180deg,#1a2e4c_0%,#0f1c30_100%)] text-center text-[#faf5eb]"
      >
        <TempleMargins
          variant="countdown"
          dark
          contentClassName="max-w-[1160px] px-4 py-14 sm:px-8 sm:py-16"
        >
          <div
            className="pointer-events-none absolute inset-x-0 top-2 h-px bg-gradient-to-r from-transparent via-[#e5c374]/50 to-transparent"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-2 h-px bg-gradient-to-r from-transparent via-[#e5c374]/50 to-transparent"
            aria-hidden="true"
          />

      <p className="font-engraved text-sm font-medium tracking-[0.26em] text-[#e5c374] uppercase">
        Kalyana Muhurtham
      </p>

      {timeLeft.arrived ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="mx-auto mt-4 max-w-xl border border-[#e5c374]/50 bg-[#0c1728]/70 px-6 py-8"
        >
          <h2 className="font-display text-4xl font-semibold italic text-[#fff9ee] sm:text-5xl">
            Shubh Vivaha Day Has Arrived!
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#f2e7d3]">
            May Vivek &amp; Akshata be blessed with eternal joy and harmony
            today and always.
          </p>
        </motion.div>
      ) : (
        <>
          <h2 className="mt-2 font-display text-3xl font-semibold italic sm:text-5xl">
            Counting Down to the Sacred Vows
          </h2>
          <p className="mt-1.5 text-sm tracking-[0.18em] text-[#f2e7d3]/85 uppercase">
            28 December 2026 · 8:20 AM &amp; 12:24 PM · Bagalkot
          </p>

          <div className="mx-auto mt-8 grid max-w-2xl grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-5">
            {units.map((unit) => {
              const formatted = String(unit.value).padStart(2, '0')
              return (
                <div
                  key={unit.label}
                  className="border border-[#e5c374]/40 bg-[#0c1728]/55 px-2 py-4"
                >
                  <div className="relative h-10 overflow-hidden sm:h-12">
                    <AnimatePresence mode="popLayout" initial={false}>
                      <motion.div
                        key={formatted}
                        initial={{ y: 12, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -12, opacity: 0 }}
                        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                        className="tabular-nums font-display text-3xl font-semibold text-[#fff9ee] sm:text-5xl"
                      >
                        {formatted}
                      </motion.div>
                    </AnimatePresence>
                  </div>
                  <div className="mt-1 font-engraved text-xs font-medium tracking-[0.18em] text-[#e5c374] uppercase">
                    {unit.label}
                  </div>
                </div>
              )
            })}
          </div>
        </>
      )}
        </TempleMargins>
      </section>
    </>
  )
}
