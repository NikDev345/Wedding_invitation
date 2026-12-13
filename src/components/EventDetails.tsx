import { useState } from 'react'
import { motion } from 'motion/react'
import { weddingConfig } from '../config/weddingConfig'
import DepthCarousel from './DepthCarousel'
import { KasutiDivider } from './SouthIndianMotifs'
import {
  DriftingJasminePetals,
  FullWidthToranam,
  RangoliBorder,
} from './MandapDecorations'
import { TempleMargins } from './TempleMargins'
import { DressCodeSection } from './DressCodeSection'

export function EventDetails() {
  const [, setActiveIndex] = useState(0)

  const carouselItems = weddingConfig.scheduleDays.map((day) => ({
    image: day.cardImage,
    alt: `${day.dayNumber} ${day.monthYear} (${day.weekday})`,
    day,
  }))

  return (
    <section
      id="schedule"
      aria-label="Wedding celebrations and dress code"
      className="w-full text-center"
    >
      <TempleMargins
        variant="celebrations"
        showDivider
        dividerStyle="kasuti"
        contentClassName="max-w-[1160px] px-4 pt-14 pb-8 sm:px-8 sm:pt-20"
      >
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="font-engraved text-sm font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
            Sacred Celebrations · 24 – 30 December 2026
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
            Seven Days of Blessings &amp; Festivities
          </h2>
          <p className="mt-2 text-sm text-[var(--ink-muted)]">
            Drag, swipe, or use the arrows to explore each archway card
          </p>
          <KasutiDivider />
        </motion.div>

        {/* Wedding Mandap Entrance: Toranam + Balanced 3D Carousel + Rangoli */}
        <div className="relative mt-6 w-full overflow-hidden py-4">
          <FullWidthToranam />

          <div className="relative mx-auto h-[620px] w-full sm:h-[670px]">
            <DriftingJasminePetals />

            <DepthCarousel
              items={carouselItems}
              cardWidth={340}
              cardHeight={580}
              radius={14}
              tint="#e8decb"
              depth={175}
              spread={185}
              tilt={14}
              tiltDirection="right"
              perspective={1500}
              visibleCards={2}
              falloff={0.14}
              blur={1.5}
              duration={700}
              ease="power3.out"
              autoplay={false}
              loop
              showControls
              showIndicators
              onChange={(idx) => setActiveIndex(idx)}
            />
          </div>

          <RangoliBorder />
        </div>
      </TempleMargins>

      {/* Seven Hanging Silk Drapes Dress-Code Section */}
      <DressCodeSection />
    </section>
  )
}
