import { motion } from 'motion/react'
import { weddingConfig } from '../config/weddingConfig'
import { KasutiDivider, PurnaKalashaSVG } from './SouthIndianMotifs'
import { TempleMargins } from './TempleMargins'

export function StorySection() {
  return (
    <TempleMargins
      variant="invitation"
      showDivider
      dividerStyle="ilkal"
      contentClassName="max-w-[1160px] px-4 py-14 sm:px-8 sm:py-20"
    >
      <section id="story" aria-label="Sacred wedding invitation">
      <div className="relative grid grid-cols-1 items-center gap-10 border border-[var(--gold-line)] bg-[var(--surface)] p-6 shadow-[0_24px_60px_-28px_rgba(26,46,76,0.18)] sm:p-12 md:grid-cols-12 md:gap-14">
        {/* Badami / Pattadakal Style Stepped Temple Frame */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto w-full max-w-md md:col-span-5"
        >
          <div className="border-2 border-[var(--gold-line)] bg-[var(--bg)] p-2">
            <div className="border border-[var(--gold-line)]/60 p-1.5">
              <img
                src="/images/gallery/photo-02.jpg"
                alt="Vivek and Akshata standing beside carved South Indian temple pillars"
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-top"
              />
            </div>
          </div>
        </motion.div>

        {/* Traditional Patrika Copy (All body text >= 14px) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="text-center md:col-span-7 md:text-left"
        >
          <div className="mb-2 flex items-center justify-center gap-3 md:justify-start">
            <PurnaKalashaSVG />
            <p className="font-engraved text-sm font-medium tracking-[0.2em] text-[var(--gold)]">
              {weddingConfig.blessingInvocation}
            </p>
          </div>

          <p className="mt-2 font-display text-2xl italic text-[var(--bronze)] sm:text-3xl">
            {weddingConfig.almightyLine}
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            With the blessings of our ancestors and elders, our families
            cordially invite you to grace the sacred Kalyana Mahotsava as{' '}
            <strong className="font-semibold text-[var(--ink)]">
              {weddingConfig.groom.name}
            </strong>{' '}
            and{' '}
            <strong className="font-semibold text-[var(--ink)]">
              {weddingConfig.bride.name}
            </strong>{' '}
            unite in lifelong harmony.
          </p>

          <h2 className="mt-5 font-display text-4xl font-semibold text-[var(--royal)] sm:text-5xl">
            {weddingConfig.groom.name}{' '}
            <span className="font-normal italic text-[var(--gold)]">&amp;</span>{' '}
            {weddingConfig.bride.name}
          </h2>

          <KasutiDivider className="md:mx-0" />

          <div className="space-y-1.5 border-l-2 border-[var(--royal)]/45 pl-4 text-left text-sm leading-relaxed text-[var(--ink-muted)]">
            <p>{weddingConfig.groom.parents}</p>
            <p>{weddingConfig.bride.parents}</p>
          </div>
        </motion.div>
      </div>
      </section>
    </TempleMargins>
  )
}
