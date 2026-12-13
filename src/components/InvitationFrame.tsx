import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { AnimatePresence, motion } from 'motion/react'
import { Volume2, VolumeX } from 'lucide-react'
import { weddingConfig } from '../config/weddingConfig'
import { TemplePillars } from './TemplePillars'
import { BananaLeaves } from './BananaLeaves'
import { HangingBrassLamp } from './HangingBrassLamp'
import { JasmineGarland } from './JasmineGarland'
import { TempleGopuram } from './TempleGopuram'
import { LotusDecoration } from './LotusDecoration'
import { GoldParticles } from './GoldParticles'
import { InvitationContent } from './InvitationContent'

export function InvitationFrame() {
  const frameRef = useRef<HTMLDivElement>(null)
  const audioCtxRef = useRef<AudioContext | null>(null)
  const [doorsOpen, setDoorsOpen] = useState(false)
  const [manualCover, setManualCover] = useState(false)
  const [musicOn, setMusicOn] = useState(false)

  // Cinematic auto-opening on initial load
  useEffect(() => {
    if (manualCover) return
    const timer = window.setTimeout(() => {
      setDoorsOpen(true)
    }, 420)
    return () => window.clearTimeout(timer)
  }, [manualCover])

  // Choreographed GSAP entrance + cinematic zoom-in + subtle cursor parallax
  useEffect(() => {
    if (!doorsOpen) return
    const root = frameRef.current
    if (!root) return

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reducedMotion) return

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Cinematic zoom-in settle on the invitation canvas
      tl.fromTo(
        root,
        { scale: 0.92, opacity: 0.8 },
        { scale: 1, opacity: 1, duration: 1.45, ease: 'power3.out' }
      )

      // 1. Banana leaves glide in softly
      tl.fromTo(
        '[data-gsap="leaf-left"]',
        { opacity: 0, x: -20, y: -14, rotation: -3 },
        { opacity: 1, x: 0, y: 0, rotation: 0, duration: 1.15, ease: 'power2.out' },
        '-=1.1'
      )
      tl.fromTo(
        '[data-gsap="leaf-right"]',
        { opacity: 0, x: 20, y: -14, rotation: 3 },
        { opacity: 1, x: 0, y: 0, rotation: 0, duration: 1.15, ease: 'power2.out' },
        '<'
      )

      // 2. Symmetrical hanging brass lamps swing gently into place
      tl.fromTo(
        '[data-gsap="brass-lamp-left"], [data-gsap="brass-lamp-right"]',
        { opacity: 0, y: -18, rotation: -4 },
        { opacity: 1, y: 0, rotation: 0, duration: 1.35, stagger: 0.1, ease: 'power2.out' },
        '-=0.85'
      )

      // 3. Ganesh mantra fades in
      tl.fromTo(
        '[data-gsap="mantra"]',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.85 },
        '-=0.95'
      )

      // 4. Couple names appear with staggered elegance
      tl.fromTo(
        '[data-gsap="names-hero"]',
        { opacity: 0, scale: 0.95, y: 14 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1, ease: 'power3.out' },
        '-=0.65'
      )

      // 5. Temple pillars, gopuram, jasmine garland & lotus flowers reveal gradually
      tl.fromTo(
        '[data-gsap="pillar-left"], [data-gsap="pillar-right"]',
        { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.3 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.9, duration: 1.25, stagger: 0.1 },
        '-=0.95'
      )
      tl.fromTo(
        '[data-gsap="jasmine-garland"]',
        { opacity: 0, y: -12 },
        { opacity: 1, y: 0, duration: 1.0 },
        '-=0.9'
      )
      tl.fromTo(
        '[data-gsap="gopuram"]',
        { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.3 },
        { clipPath: 'inset(0% 0% 0% 0%)', opacity: 0.85, duration: 1.25 },
        '-=0.95'
      )
      tl.fromTo(
        '[data-gsap="lotus-left"], [data-gsap="lotus-right"]',
        { opacity: 0, scale: 0.86, y: 16 },
        { opacity: 1, scale: 1, y: 0, duration: 1.1, stagger: 0.12, ease: 'power2.out' },
        '-=0.85'
      )

      // 6. Supporting text, date, muhurat & venue appear smoothly
      tl.fromTo(
        '[data-gsap="text-stagger"], [data-gsap="bottom-details"]',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.85, stagger: 0.08 },
        '-=0.85'
      )

      // Subtle continuous organic motion
      gsap.to('[data-gsap="leaf-left"]', {
        rotation: 1.1,
        duration: 6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('[data-gsap="leaf-right"]', {
        rotation: -1.1,
        duration: 6.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('[data-gsap="brass-lamp-left"]', {
        rotation: 1.4,
        duration: 5.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('[data-gsap="brass-lamp-right"]', {
        rotation: -1.4,
        duration: 5.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      })
      gsap.to('[data-gsap="lotus-left"], [data-gsap="lotus-right"]', {
        y: -3,
        duration: 5,
        repeat: -1,
        yoyo: true,
        stagger: 0.6,
        ease: 'sine.inOut',
      })
    }, root)

    const onVisibility = () => {
      if (document.hidden) {
        gsap.globalTimeline.pause()
      } else {
        gsap.globalTimeline.resume()
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      document.removeEventListener('visibilitychange', onVisibility)
      ctx.revert()
    }
  }, [doorsOpen])

  const handleReplay = () => {
    setDoorsOpen(false)
    setManualCover(true)
  }

  const handleOpenFromCover = () => {
    setManualCover(false)
    setDoorsOpen(true)
  }

  const toggleMusic = () => {
    if (!musicOn) {
      const AudioCtx =
        window.AudioContext ||
        (window as unknown as { webkitAudioContext: typeof AudioContext })
          .webkitAudioContext
      if (!audioCtxRef.current && AudioCtx) {
        const ctx = new AudioCtx()
        const master = ctx.createGain()
        master.gain.value = 0.032
        master.connect(ctx.destination)

        ;[146.83, 220.0, 293.66].forEach((freq) => {
          const osc = ctx.createOscillator()
          osc.type = 'sine'
          osc.frequency.value = freq
          osc.connect(master)
          osc.start()
        })
        audioCtxRef.current = ctx
      } else if (audioCtxRef.current?.state === 'suspended') {
        audioCtxRef.current.resume()
      }
      setMusicOn(true)
    } else {
      audioCtxRef.current?.suspend()
      setMusicOn(false)
    }
  }

  return (
    <div className="relative mx-auto w-full max-w-[880px] px-3 pt-5 pb-10 sm:px-6 sm:pt-8">
      {/* Subtle Top Controls */}
      <div className="mb-3 flex items-center justify-end gap-4 px-1">
        <button
          type="button"
          onClick={handleReplay}
          className="font-engraved text-[11px] font-medium tracking-[0.18em] text-[var(--gold)] uppercase transition-colors hover:text-[var(--forest)] focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
        >
          Replay Opening
        </button>
        <button
          type="button"
          onClick={toggleMusic}
          aria-label={musicOn ? 'Mute ambient music' : 'Play ambient music'}
          className="inline-flex items-center gap-1.5 border border-[var(--gold-muted)]/50 bg-[#fffcf6]/80 px-3 py-1 text-[11px] font-medium text-[var(--ink-muted)] transition-colors hover:border-[var(--forest)] hover:text-[var(--forest)] focus-visible:outline-2 focus-visible:outline-[var(--gold)]"
        >
          {musicOn ? (
            <Volume2 className="h-3.5 w-3.5" />
          ) : (
            <VolumeX className="h-3.5 w-3.5" />
          )}
          <span>{musicOn ? 'Mute' : 'Music'}</span>
        </button>
      </div>

      {/* Main Illustrated Invitation Card */}
      <div
        className="relative overflow-hidden border border-[var(--gold-muted)]/45 shadow-[0_24px_70px_-25px_rgba(52,36,29,0.22)]"
        style={{ perspective: '1600px' }}
      >
        {/* Inner Engraved Hairline Frame */}
        <div
          className="pointer-events-none absolute inset-2.5 z-30 border border-[var(--gold-muted)]/35 sm:inset-3.5"
          aria-hidden="true"
        />

        {/* Cinematic 3D Hinged Silk Doors */}
        <AnimatePresence>
          {!doorsOpen && (
            <motion.div
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-0 z-40 grid grid-cols-2"
              style={{ transformStyle: 'preserve-3d' }}
            >
              <motion.div
                initial={{ rotateY: 0, x: 0 }}
                exit={{ rotateY: -78, x: '-96%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="parchment-canvas origin-left border-r border-[var(--gold-muted)]/50"
              />
              <motion.div
                initial={{ rotateY: 0, x: 0 }}
                exit={{ rotateY: 78, x: '96%' }}
                transition={{ duration: 1.15, ease: [0.22, 1, 0.36, 1] }}
                className="parchment-canvas origin-right border-l border-[var(--gold-muted)]/50"
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
                <p className="text-xs font-medium tracking-[0.22em] text-[var(--gold)]">
                  {weddingConfig.blessingInvocation}
                </p>
                <div className="mt-5 flex h-24 w-24 items-center justify-center rounded-full border border-[var(--gold-muted)]/60 bg-[#fffcf6]/85 shadow-sm">
                  <span className="font-display text-2xl font-semibold tracking-wider text-[var(--forest)]">
                    S &amp; V
                  </span>
                </div>
                <p className="mt-4 font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                  {weddingConfig.bride.name} &amp; {weddingConfig.groom.name}
                </p>
                {manualCover && (
                  <button
                    type="button"
                    onClick={handleOpenFromCover}
                    className="mt-6 border border-[var(--forest)] bg-[var(--forest)] px-7 py-2.5 font-engraved text-xs font-medium tracking-[0.2em] text-[var(--ivory)] uppercase transition-colors hover:bg-[#1a3723]"
                  >
                    Open Invitation
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Inner Invitation Canvas */}
        <div
          ref={frameRef}
          className="parchment-canvas relative w-full overflow-hidden"
        >
          <GoldParticles />
          <TemplePillars />
          <BananaLeaves />
          <HangingBrassLamp />
          <JasmineGarland />
          <TempleGopuram />
          <LotusDecoration />
          <InvitationContent />
        </div>
      </div>
    </div>
  )
}
