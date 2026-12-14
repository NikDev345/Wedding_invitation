import { useEffect, useState } from 'react'
import { motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import {
  BrassDeepaSVG,
  FallingPetalsCanvas,
  ToranamSVG,
} from './SouthIndianMotifs'

const NAV_ITEMS = [
  { label: 'Welcome', href: '#welcome', id: 'welcome' },
  { label: 'Invitation', href: '#story', id: 'story' },
  { label: 'Schedule', href: '#schedule', id: 'schedule' },
  { label: 'Gallery', href: '#gallery', id: 'gallery' },
  { label: 'Venue', href: '#when-where', id: 'when-where' },
  { label: 'Blessings', href: '#rsvp', id: 'rsvp' },
]

export function HeroSection() {
  const [activeNav, setActiveNav] = useState('welcome')
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    ) as HTMLElement[]
    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id)
          }
        }
      },
      { rootMargin: '-35% 0px -50% 0px', threshold: 0.05 }
    )

    sections.forEach((sec) => observer.observe(sec))
    return () => observer.disconnect()
  }, [])

  return (
    <section
      id="welcome"
      className="relative flex h-[100svh] min-h-[620px] w-full flex-col justify-between overflow-hidden bg-[#101e34]"
    >
      {/* Mobile Vertical Portrait (Focal point tuned so both faces stay clear) */}
      <img
        src="/images/couple-mobile.jpg"
        alt="Vivek and Akshata"
        className="absolute inset-0 h-full w-full object-cover object-[44%_22%] sm:hidden"
      />

      {/* Desktop Widescreen Portrait */}
      <img
        src="/images/couple-color.jpg"
        alt="Vivek and Akshata"
        className="absolute inset-0 hidden h-full w-full object-cover object-center sm:block"
      />

      {/* Subtle Falling Jasmine & Marigold Petals */}
      <FallingPetalsCanvas />

      {/* Top Scrim ONLY behind Navbar & Bottom Scrim ONLY behind Title (Faces remain untouched) */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-[#101e34]/70 to-transparent"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-[44%] bg-gradient-to-t from-[#101e34]/92 via-[#101e34]/55 to-transparent"
        aria-hidden="true"
      />

      {/* Sticky Top Navbar with Soft Blurred Backdrop on Scroll */}
      <header
        className={`fixed inset-x-0 top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[#e5c374]/30 bg-[#101e34]/88 shadow-md backdrop-blur-md'
            : 'bg-transparent'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3.5 sm:justify-center sm:px-8 sm:py-4">
          <a
            href="#welcome"
            className="font-display text-xl font-semibold text-[#f5df9c] sm:hidden"
          >
            V <span className="italic">&amp;</span> A
          </a>

          <nav aria-label="Primary navigation" className="hidden sm:block">
            <ul className="flex flex-wrap items-center justify-center gap-7 font-engraved text-sm font-medium tracking-[0.14em] text-[#faf5eb] uppercase">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      className={`pb-1.5 transition-colors hover:text-[#e5c374] ${
                        isActive
                          ? 'border-b-2 border-[#e5c374] text-[#f5df9c]'
                          : 'text-[#faf5eb]/90'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-1 text-[#f5df9c] sm:hidden"
          >
            {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Menu Drawer */}
        {mobileOpen && (
          <div className="border-t border-[#e5c374]/25 bg-[#101e34]/95 px-5 py-4 backdrop-blur-md sm:hidden">
            <ul className="flex flex-col gap-2.5 text-center font-engraved text-sm tracking-[0.16em] text-[#faf5eb] uppercase">
              {NAV_ITEMS.map((item) => {
                const isActive = activeNav === item.id
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className={`block py-1.5 ${
                        isActive ? 'text-[#e5c374]' : 'text-[#faf5eb]/90'
                      }`}
                    >
                      {item.label}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        )}
      </header>

      {/* Swaying Mango-Leaf Toranam at Top */}
      <div className="pointer-events-none relative z-20 px-6 pt-16 sm:pt-20">
        <ToranamSVG />
      </div>

      {/* Bottom Sacred Title with Flickering Brass Deepas */}
      <div className="relative z-20 mt-auto px-4 pb-7 text-center sm:pb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto flex max-w-2xl flex-col items-center"
        >
          <div className="mb-1.5 flex items-center justify-center gap-4 sm:gap-7">
            <BrassDeepaSVG className="hidden sm:block" />
            <img
              src="/images/ganpati.png"
              alt="Lord Ganesha"
              className="h-16 w-16 object-contain drop-shadow-[0_6px_18px_rgba(0,0,0,0.75)] sm:h-20 sm:w-20"
            />
            <BrassDeepaSVG className="hidden sm:block" />
          </div>

          <p className="text-sm font-medium tracking-[0.2em] text-[#f2d68a]">
            ॥ श्री गणेशाय नमः ॥
          </p>

          <h1
            className="mt-2 text-4xl leading-[1.04] font-semibold tracking-tight text-[#fff9ee] drop-shadow-[0_4px_20px_rgba(0,0,0,0.75)] sm:text-7xl"
            style={{ fontFamily: "'Cormorant Garamond', Georgia, serif" }}
          >
            <span>Vivek</span>
            <span className="mx-2.5 text-2xl font-normal italic text-[#e5c374] sm:mx-3.5 sm:text-5xl">
              &amp;
            </span>
            <span>Akshata</span>
          </h1>

          <p className="mt-3 font-engraved text-sm font-medium tracking-[0.22em] text-[#f7ebd2] uppercase">
            28 December 2026 · Bagalkot, Karnataka
          </p>
          <p className="mt-1.5 font-display text-base italic tracking-wide text-[#f2d68a] drop-shadow-[0_2px_8px_rgba(0,0,0,0.85)] sm:text-lg">
            Welcome from Rangarej &amp; Bakale Family
          </p>
        </motion.div>
      </div>
    </section>
  )
}
