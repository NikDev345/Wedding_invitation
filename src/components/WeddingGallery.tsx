import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { weddingConfig, type GalleryPhoto } from '../config/weddingConfig'
import { KasutiDivider } from './SouthIndianMotifs'
import { TempleMargins } from './TempleMargins'

const CATEGORIES = [
  'Temple Portraits',
  'Sacred Rituals',
  'Family & Joy',
  'All Moments',
] as const

type CategoryFilter = (typeof CATEGORIES)[number]

export function WeddingGallery() {
  const [filter, setFilter] = useState<CategoryFilter>('Temple Portraits')
  const [selected, setSelected] = useState<GalleryPhoto | null>(null)

  const photos =
    filter === 'All Moments'
      ? weddingConfig.galleryPhotos
      : weddingConfig.galleryPhotos.filter((p) => p.category === filter)

  const selectedIdx = selected
    ? photos.findIndex((p) => p.id === selected.id)
    : -1

  useEffect(() => {
    if (!selected) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null)
      if (e.key === 'ArrowRight' && photos.length > 1) {
        setSelected(photos[(selectedIdx + 1) % photos.length])
      }
      if (e.key === 'ArrowLeft' && photos.length > 1) {
        setSelected(photos[(selectedIdx - 1 + photos.length) % photos.length])
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [selected, selectedIdx, photos])

  return (
    <TempleMargins
      variant="gallery"
      showDivider
      dividerStyle="ilkal"
      contentClassName="max-w-[1160px] px-4 py-14 sm:px-8 sm:py-20"
    >
      <section
        id="gallery"
        aria-label="South Indian temple and wedding photography gallery"
        className="text-center"
      >
      <p className="font-engraved text-sm font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
        Smruti · Cherished Chapters
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
        Temple &amp; Family Portraits
      </h2>
      <KasutiDivider />

      {/* Zari-Bordered Chapter Tabs */}
      <div
        role="tablist"
        aria-label="Filter gallery by chapter"
        className="mt-6 flex flex-wrap justify-center gap-2 border-b border-[var(--gold-line)]/60 pb-3"
      >
        {CATEGORIES.map((cat) => {
          const active = filter === cat
          return (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setFilter(cat)}
              className={`relative cursor-pointer px-4 py-2 font-engraved text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
                active
                  ? 'text-[var(--royal)]'
                  : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
              }`}
            >
              {cat}
              {active && (
                <motion.span
                  layoutId="south-indian-gallery-tab"
                  className="absolute right-2 -bottom-3 left-2 h-0.5 bg-[var(--royal)]"
                  transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </div>

      {/* Clean Gold-Framed Editorial Grid (No overlapping ornaments, >=14px text) */}
      <div className="mt-9 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((photo, idx) => (
          <motion.figure
            key={photo.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.1 }}
            transition={{
              duration: 0.6,
              delay: (idx % 3) * 0.06,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="group border border-[var(--gold-line)] bg-[var(--surface)] p-2.5 shadow-[0_18px_45px_-28px_rgba(26,46,76,0.18)]"
          >
            <button
              type="button"
              onClick={() => setSelected(photo)}
              aria-label={`View photograph: ${photo.alt}`}
              className="block w-full cursor-pointer overflow-hidden border border-[var(--gold-line)]/45 text-left focus-visible:outline-2 focus-visible:outline-[var(--royal)]"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="aspect-[3/4] w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03]"
              />
            </button>
            <figcaption className="px-2 pt-3 pb-1 font-display text-base italic text-[var(--ink-muted)]">
              {photo.caption}
            </figcaption>
          </motion.figure>
        ))}
      </div>

      {/* Lightbox Viewer */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/88 p-4 backdrop-blur-sm"
            onClick={() => setSelected(null)}
            role="dialog"
            aria-modal="true"
            aria-label={selected.alt}
          >
            <button
              type="button"
              aria-label="Close photo"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 cursor-pointer rounded-full border border-white/25 bg-black/50 p-2 text-white hover:bg-black/80"
            >
              <X className="h-5 w-5" />
            </button>

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="Previous photo"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelected(
                      photos[(selectedIdx - 1 + photos.length) % photos.length]
                    )
                  }}
                  className="absolute left-3 cursor-pointer rounded-full border border-white/25 bg-black/50 p-2.5 text-white hover:bg-black/80 sm:left-6"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  aria-label="Next photo"
                  onClick={(e) => {
                    e.stopPropagation()
                    setSelected(photos[(selectedIdx + 1) % photos.length])
                  }}
                  className="absolute right-3 cursor-pointer rounded-full border border-white/25 bg-black/50 p-2.5 text-white hover:bg-black/80 sm:right-6"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </>
            )}

            <div
              className="max-h-[88vh] max-w-4xl text-center"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selected.src}
                alt={selected.alt}
                className="mx-auto max-h-[78vh] w-auto border border-[#c9a14e]/50 object-contain"
              />
              <p className="mt-3 font-display text-lg italic text-[#faf5eb]">
                {selected.caption}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      </section>
    </TempleMargins>
  )
}
