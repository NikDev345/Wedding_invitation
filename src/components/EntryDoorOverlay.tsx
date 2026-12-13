import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { motion } from 'motion/react'

interface EntryDoorOverlayProps {
  isOpen: boolean
  onOpen: () => void
}

export function EntryDoorOverlay({ isOpen, onOpen }: EntryDoorOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [isOpening, setIsOpening] = useState(false)

  useEffect(() => {
    if (!isOpen) {
      setIsOpening(false)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  // Gentle, symmetrical pendulum sway on both lamps
  useEffect(() => {
    if (isOpen || isOpening || !containerRef.current) return
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-door-lamp="left"]',
        { rotation: -0.9 },
        {
          rotation: 0.9,
          duration: 5.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      )
      gsap.fromTo(
        '[data-door-lamp="right"]',
        { rotation: 0.9 },
        {
          rotation: -0.9,
          duration: 5.2,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        }
      )
    }, containerRef)

    return () => ctx.revert()
  }, [isOpen, isOpening])

  const handleTriggerOpen = () => {
    if (isOpening || isOpen) return
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
    setIsOpening(true)
    window.setTimeout(() => {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
      onOpen()
    }, 4200)
  }

  if (isOpen) return null

  return (
    <div
      ref={containerRef}
      className="pointer-events-auto fixed inset-0 z-50 h-[100svh] w-screen overflow-hidden bg-transparent"
      role="dialog"
      aria-modal="true"
      aria-label="Tirupati Temple Wedding Gate"
    >
      {/* Skip Button */}
      <button
        type="button"
        onClick={() => {
          window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
          onOpen()
        }}
        className="absolute top-4 right-4 z-40 cursor-pointer border border-[#e5c374]/60 bg-[#101e34]/80 px-4 py-1.5 font-engraved text-xs font-medium tracking-[0.18em] text-[#faf5eb] uppercase backdrop-blur-sm transition-colors hover:bg-[#1a2e4c] focus-visible:outline-2 focus-visible:outline-[#e5c374] sm:top-6 sm:right-6"
      >
        Skip
      </button>
      {/* 3D Carved Tirupati Temple Double Doors (Transparent behind so Couple Photo reveals directly!) */}
      <div
        className="relative z-10 h-full w-full"
        style={{ perspective: '1600px' }}
      >
        <button
          type="button"
          onClick={handleTriggerOpen}
          aria-label="Open Tirupati temple doors to view Vivek and Akshata's wedding"
          className="relative grid h-full w-full cursor-pointer grid-cols-2 focus-visible:outline-2 focus-visible:outline-[#f3d88c]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Left Carved Door Half */}
          <motion.div
            initial={{ rotateY: 0, x: 0, opacity: 1 }}
            animate={
              isOpening
                ? { rotateY: -94, x: '-22%', opacity: 0 }
                : { rotateY: 0, x: 0, opacity: 1 }
            }
            transition={{ duration: 4.2, ease: [0.25, 0.9, 0.3, 1] }}
            className="relative h-full w-full origin-left overflow-hidden border-r border-black/40 shadow-[10px_0_35px_rgba(0,0,0,0.65)]"
          >
            <img
              src="/images/door-left.jpg"
              alt=""
              className="h-full w-full object-cover object-right select-none"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50"
              aria-hidden="true"
            />
          </motion.div>

          {/* Right Carved Door Half */}
          <motion.div
            initial={{ rotateY: 0, x: 0, opacity: 1 }}
            animate={
              isOpening
                ? { rotateY: 94, x: '22%', opacity: 0 }
                : { rotateY: 0, x: 0, opacity: 1 }
            }
            transition={{ duration: 4.2, ease: [0.25, 0.9, 0.3, 1] }}
            className="relative h-full w-full origin-right overflow-hidden border-l border-black/40 shadow-[-10px_0_35px_rgba(0,0,0,0.65)]"
          >
            <img
              src="/images/door-right.jpg"
              alt=""
              className="h-full w-full object-cover object-left select-none"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/40 via-black/25 to-black/50"
              aria-hidden="true"
            />
          </motion.div>
        </button>
      </div>

      {/* Symmetrical Swinging Brass Lamps (Outer wrapper rotates cleanly; inner img flips) */}
      <motion.div
        animate={isOpening ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        data-door-lamp="left"
        className="pointer-events-none absolute top-0 left-[6%] z-20 w-16 origin-top sm:left-[12%] sm:w-24"
        aria-hidden="true"
      >
        <img
          src="/images/lamp.png"
          alt=""
          className="h-auto w-full drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] select-none"
        />
      </motion.div>

      <motion.div
        animate={isOpening ? { opacity: 0, y: -20 } : { opacity: 1, y: 0 }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
        data-door-lamp="right"
        className="pointer-events-none absolute top-0 right-[6%] z-20 w-16 origin-top sm:right-[12%] sm:w-24"
        aria-hidden="true"
      >
        <img
          src="/images/lamp.png"
          alt=""
          className="h-auto w-full -scale-x-100 drop-shadow-[0_10px_20px_rgba(0,0,0,0.65)] select-none"
        />
      </motion.div>

      {/* Centered Ganpati Ji + Sacred Text + Welcome CTA */}
      <motion.div
        animate={
          isOpening
            ? { opacity: 0, scale: 0.94 }
            : { opacity: 1, scale: 1 }
        }
        transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute inset-0 z-30 flex flex-col items-center justify-center px-4 text-center"
      >
        <div className="flex flex-col items-center rounded-2xl bg-[radial-gradient(ellipse_at_center,rgba(22,10,5,0.62)_0%,rgba(22,10,5,0.35)_58%,transparent_100%)] px-8 py-7 sm:px-14 sm:py-10">
          <img
            src="/images/ganpati.png"
            alt="Lord Ganesha"
            className="h-24 w-24 object-contain drop-shadow-[0_6px_22px_rgba(245,222,152,0.55)] sm:h-32 sm:w-32"
          />

          <p className="mt-3 font-display text-xs font-semibold tracking-[0.26em] text-[#f5df9c] uppercase drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)] sm:text-sm">
            ॥ Shree Ganeshay Namah ॥
          </p>

          <p className="mt-1.5 text-xl font-bold tracking-wide text-[#fff6df] drop-shadow-[0_2px_10px_rgba(0,0,0,0.95)] sm:text-3xl">
            शुभविवाह · सस्नेह निमंत्रण
          </p>

          <p className="mt-4 font-display text-3xl font-semibold tracking-wide text-[#fff6df] drop-shadow-[0_3px_12px_rgba(0,0,0,0.95)] sm:text-5xl">
            Welcome · Vivek <span className="italic text-[#f0ce78]">&amp;</span> Akshata
          </p>

          <button
            type="button"
            onClick={handleTriggerOpen}
            className="pointer-events-auto mt-6 cursor-pointer border border-[#f0ce78]/85 bg-[linear-gradient(135deg,#d6a340,#966a1d)] px-8 py-3 font-engraved text-xs font-semibold tracking-[0.24em] text-[#1e0e06] uppercase shadow-[0_10px_30px_rgba(0,0,0,0.7)] transition-transform hover:scale-[1.04] active:scale-[0.98]"
          >
            Tap Door to Enter
          </button>
        </div>
      </motion.div>
    </div>
  )
}
