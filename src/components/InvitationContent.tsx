import { useState } from 'react'
import { CalendarPlus, Flame, MapPin } from 'lucide-react'
import { motion } from 'motion/react'
import { weddingConfig } from '../config/weddingConfig'

function OrnamentalDivider({ wide = false }: { wide?: boolean }) {
  return (
    <div
      data-gsap="text-stagger"
      className={`mx-auto my-4 flex items-center justify-center gap-3 text-[var(--gold)] ${
        wide ? 'w-48 sm:w-56' : 'w-32 sm:w-36'
      }`}
      aria-hidden="true"
    >
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-muted)] to-transparent" />
      <svg width="12" height="12" viewBox="0 0 16 16" fill="currentColor">
        <path d="M8 1C9.5 4.2 11.8 6.5 15 8C11.8 9.5 9.5 11.8 8 15C6.5 11.8 4.2 9.5 1 8C4.2 6.5 6.5 4.2 8 1Z" />
      </svg>
      <span className="h-px flex-1 bg-gradient-to-r from-transparent via-[var(--gold-muted)] to-transparent" />
    </div>
  )
}

function downloadCalendarInvite() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Sonu & Vivek Wedding//EN',
    'BEGIN:VEVENT',
    'DTSTART:20261214T024500Z',
    'DTEND:20261214T063000Z',
    `SUMMARY:${weddingConfig.bride.name} & ${weddingConfig.groom.name} — Wedding Muhurtham`,
    `LOCATION:${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
    `DESCRIPTION:${weddingConfig.inviteLine}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'sonu-vivek-wedding.ics'
  link.click()
  URL.revokeObjectURL(url)
}

export function InvitationContent() {
  const [diyaLit, setDiyaLit] = useState(false)

  return (
    <div className="relative z-30 mx-auto flex w-full flex-col items-center px-[16%] pt-24 pb-44 text-center sm:px-[22%] sm:pt-28 sm:pb-52">
      {/* 1. Shri Ganeshaya Namah */}
      <p
        data-gsap="mantra"
        className="text-xs font-medium tracking-[0.22em] text-[var(--gold)]"
      >
        {weddingConfig.blessingInvocation}
      </p>

      {/* 2. With the blessings of the Almighty */}
      <p
        data-gsap="text-stagger"
        className="mt-2.5 font-display text-base italic tracking-wide text-[var(--ink-muted)] sm:text-lg"
      >
        {weddingConfig.almightyLine}
      </p>

      <OrnamentalDivider />

      {/* 3. Together with their families */}
      <p
        data-gsap="text-stagger"
        className="font-engraved text-[11px] font-medium tracking-[0.24em] text-[var(--ink-muted)] uppercase sm:text-xs"
      >
        {weddingConfig.familiesLine}
      </p>

      {/* 4, 5, 6. Sonu & Vivek centerpiece with antique-gold foil richness */}
      <div data-gsap="names-hero" className="my-7 sm:my-9">
        <h1 className="font-display text-5xl leading-[1.06] font-semibold tracking-[0.02em] sm:text-7xl">
          <span className="block bg-gradient-to-b from-[#3b271e] via-[#543728] to-[#876224] bg-clip-text text-transparent">
            {weddingConfig.bride.name}
          </span>
          <span className="my-2 block font-display text-3xl font-normal italic text-[var(--gold)] sm:my-2.5 sm:text-4xl">
            &amp;
          </span>
          <span className="block bg-gradient-to-b from-[#3b271e] via-[#543728] to-[#876224] bg-clip-text text-transparent">
            {weddingConfig.groom.name}
          </span>
        </h1>
      </div>

      {/* 7. Parents' names and family details */}
      <p
        data-gsap="text-stagger"
        className="max-w-sm text-xs leading-relaxed text-[var(--ink-muted)] sm:text-[13px]"
      >
        {weddingConfig.bride.parents}
        <br />
        {weddingConfig.groom.parents}
      </p>

      <OrnamentalDivider wide />

      {/* 8. Wedding invitation sentence */}
      <p
        data-gsap="text-stagger"
        className="font-display text-lg italic tracking-wide text-[var(--ink)] sm:text-xl"
      >
        {weddingConfig.inviteLine}
      </p>

      {/* 9, 10, 11. Dedicated Bottom Information Section */}
      <div
        data-gsap="bottom-details"
        className="mt-6 flex flex-col items-center gap-2 border-t border-[var(--gold-muted)]/35 pt-5"
      >
        {/* 9. Prominent Wedding Date */}
        <p className="font-display text-2xl font-semibold tracking-wide text-[var(--forest)] sm:text-3xl">
          {weddingConfig.dateDisplay}
        </p>

        {/* 10. Muhurat / Auspicious Timing immediately underneath */}
        <p className="tabular-nums font-engraved text-[11px] font-medium tracking-[0.2em] text-[var(--gold)] uppercase sm:text-xs">
          {weddingConfig.timeDisplay}
        </p>

        {/* 11. Venue with separate location icon and aligned address */}
        <a
          href={weddingConfig.venue.mapsUrl}
          target="_blank"
          rel="noreferrer"
          className="mt-3 inline-flex max-w-xs items-start gap-2 text-left text-xs leading-relaxed text-[var(--ink-muted)] transition-colors hover:text-[var(--forest)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] sm:max-w-sm sm:items-center sm:text-center"
        >
          <MapPin
            className="mt-0.5 h-4 w-4 shrink-0 text-[var(--lotus)] sm:mt-0"
            aria-hidden="true"
          />
          <span>
            <strong className="font-medium text-[var(--ink)]">
              {weddingConfig.venue.name}
            </strong>
            <span className="block">{weddingConfig.venue.address}</span>
          </span>
        </a>

        {/* Subtle Luxury Actions: Save the Date + Light a Blessing Diya */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={downloadCalendarInvite}
            className="inline-flex items-center gap-1.5 border border-[var(--gold-muted)]/60 bg-[#fffcf6]/75 px-3.5 py-1.5 font-engraved text-[10px] font-medium tracking-[0.16em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)] focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
          >
            <CalendarPlus className="h-3.5 w-3.5 text-[var(--gold)]" aria-hidden="true" />
            <span>Save the Date</span>
          </button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setDiyaLit((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 border px-3.5 py-1.5 font-engraved text-[10px] font-medium tracking-[0.16em] uppercase transition-colors focus-visible:outline-2 focus-visible:outline-[var(--gold)] ${
              diyaLit
                ? 'border-[var(--gold)] bg-[var(--forest)] text-[var(--ivory)]'
                : 'border-[var(--gold-muted)]/60 bg-[#fffcf6]/75 text-[var(--ink)] hover:border-[var(--gold)]'
            }`}
          >
            <Flame
              className={`h-3.5 w-3.5 ${diyaLit ? 'text-[#f4c668]' : 'text-[var(--gold)]'}`}
              aria-hidden="true"
            />
            <span>{diyaLit ? 'Diya Lit with Blessings' : 'Light a Diya'}</span>
          </motion.button>
        </div>
      </div>
    </div>
  )
}
