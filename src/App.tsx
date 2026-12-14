import { useState } from 'react'
import { MotionConfig } from 'motion/react'
import { Calendar, CalendarPlus, Clock, MapPin } from 'lucide-react'
import { EntryDoorOverlay } from './components/EntryDoorOverlay'
import { HeroSection } from './components/HeroSection'
import { StorySection } from './components/StorySection'
import { WeddingCountdown } from './components/WeddingCountdown'
import { EventDetails } from './components/EventDetails'
import { WeddingGallery } from './components/WeddingGallery'
import { RSVPSection } from './components/RSVPSection'
import { InvitationFooter } from './components/InvitationFooter'
import { KasutiDivider } from './components/SouthIndianMotifs'
import { TempleMargins } from './components/TempleMargins'
import { weddingConfig } from './config/weddingConfig'

function downloadCalendarInvite() {
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Vivek & Akshata Wedding//EN',
    'BEGIN:VEVENT',
    'DTSTART:20261228T025000Z',
    'DTEND:20261228T073000Z',
    `SUMMARY:${weddingConfig.groom.name} & ${weddingConfig.bride.name} — Wedding Muhurtham`,
    `LOCATION:${weddingConfig.venue.name}, ${weddingConfig.venue.address}`,
    `DESCRIPTION:${weddingConfig.inviteLine}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n')

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = 'vivek-akshata-wedding.ics'
  link.click()
  URL.revokeObjectURL(url)
}

export function App() {
  const [doorOpen, setDoorOpen] = useState(false)

  return (
    <MotionConfig reducedMotion="user">
      <EntryDoorOverlay
        isOpen={doorOpen}
        onOpen={() => setDoorOpen(true)}
      />
      <div className="pale-canvas min-h-screen text-[var(--ink)]">
        <HeroSection />

        <main>
          <StorySection />
          <WeddingCountdown />
          <WeddingGallery />
          <EventDetails />

          {/* When & Where — Pinned to Shri Charantimath Kalyan Mantap, Bagalkot */}
          <TempleMargins
            variant="venue"
            showDivider
            dividerStyle="kasuti"
            contentClassName="max-w-[1160px] px-5 py-14 sm:px-8 sm:py-20"
          >
            <section
              id="when-where"
              aria-label="When and Where"
              className="text-center"
            >
            <p className="font-engraved text-sm font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
              Save The Date
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold italic text-[var(--ink)] sm:text-5xl">
              When &amp; Where
            </h2>
            <KasutiDivider />

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
              <div className="border border-[var(--gold-line)] bg-[var(--surface)] p-6">
                <Calendar className="mx-auto h-5 w-5 text-[var(--royal)]" />
                <p className="mt-3 font-engraved text-sm font-medium tracking-[0.16em] text-[var(--gold)] uppercase">
                  Date
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                  28 December 2026
                </p>
                <p className="text-sm text-[var(--ink-muted)]">Monday</p>
              </div>

              <div className="border border-[var(--gold-line)] bg-[var(--surface)] p-6">
                <Clock className="mx-auto h-5 w-5 text-[var(--royal)]" />
                <p className="mt-3 font-engraved text-sm font-medium tracking-[0.16em] text-[var(--gold)] uppercase">
                  Muhurat
                </p>
                <p className="tabular-nums mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                  8:20 AM &amp; 12:24 PM
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  Devara &amp; Akkikalu Ceremony
                </p>
              </div>

              <div className="border border-[var(--gold-line)] bg-[var(--surface)] p-6">
                <MapPin className="mx-auto h-5 w-5 text-[var(--royal)]" />
                <p className="mt-3 font-engraved text-sm font-medium tracking-[0.16em] text-[var(--gold)] uppercase">
                  Venue
                </p>
                <p className="mt-1 font-display text-2xl font-semibold text-[var(--ink)]">
                  {weddingConfig.venue.name}
                </p>
                <p className="text-sm text-[var(--ink-muted)]">
                  {weddingConfig.venue.address}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <a
                href={weddingConfig.venue.mapsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 bg-[var(--royal)] px-6 py-2.5 font-engraved text-sm font-medium tracking-[0.16em] text-[#fff9ee] uppercase transition-colors hover:bg-[var(--royal-deep)]"
              >
                <MapPin className="h-4 w-4" />
                <span>Open in Maps</span>
              </a>

              <button
                type="button"
                onClick={downloadCalendarInvite}
                className="inline-flex cursor-pointer items-center gap-2 border border-[var(--gold-line)] bg-[var(--surface)] px-6 py-2.5 font-engraved text-sm font-medium tracking-[0.16em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--royal)] hover:text-[var(--royal)]"
              >
                <CalendarPlus className="h-4 w-4 text-[var(--gold)]" />
                <span>Add to Calendar</span>
              </button>
            </div>

            <a
              href={weddingConfig.venue.mapsUrl}
              target="_blank"
              rel="noreferrer"
              aria-label="Open Shri Charantimath Kalyan Mantap, Bagalkot in Google Maps"
              className="group relative mt-7 block overflow-hidden border border-[var(--gold-line)] bg-[var(--surface)] p-2 transition-colors hover:border-[var(--royal)] focus-visible:outline-2 focus-visible:outline-[var(--royal)]"
            >
              <iframe
                title="Shri Charantimath Kalyan Mantap, Bagalkot Map"
                src="https://www.google.com/maps?q=Shri+Charantimath+Kalyan+Mantap,APMC+Yard,Navanagar,Bagalkot,Karnataka,587103&output=embed"
                className="pointer-events-none h-64 w-full border-0 sm:h-72"
                loading="lazy"
                tabIndex={-1}
                referrerPolicy="no-referrer-when-downgrade"
              />
              <span className="pointer-events-none absolute right-4 bottom-4 inline-flex items-center gap-1.5 border border-[#e5c374]/70 bg-[#101e34]/90 px-3.5 py-1.5 font-engraved text-xs font-medium tracking-[0.14em] text-[#fff9ee] uppercase shadow-md backdrop-blur-sm transition-transform group-hover:scale-[1.03]">
                <MapPin className="h-3.5 w-3.5 text-[#e5c374]" />
                <span>Tap to Open Map</span>
              </span>
            </a>
            </section>
          </TempleMargins>

          <div id="rsvp">
            <RSVPSection />
          </div>
        </main>

        <InvitationFooter />
        <div className="pb-10 text-center">
          <button
            type="button"
            onClick={() => {
              window.scrollTo({ top: 0, behavior: 'smooth' })
              setDoorOpen(false)
            }}
            className="cursor-pointer font-engraved text-sm font-medium tracking-[0.18em] text-[var(--gold)] uppercase underline-offset-4 hover:text-[var(--royal)] hover:underline"
          >
            Replay Welcome Door
          </button>
        </div>
      </div>
    </MotionConfig>
  )
}

export default App
