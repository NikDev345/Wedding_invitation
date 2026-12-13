import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { AnimatePresence, motion } from 'motion/react'
import { Heart, Send } from 'lucide-react'
import { weddingConfig } from '../config/weddingConfig'
import { TempleMargins } from './TempleMargins'

const blessingSchema = z.object({
  senderName: z.string().trim().min(2, 'Please enter your name'),
  message: z
    .string()
    .trim()
    .min(4, 'Please write a short blessing or message')
    .max(320, 'Please keep your message under 320 characters'),
})

type BlessingFormData = z.infer<typeof blessingSchema>

interface SavedBlessing {
  id: string
  senderName: string
  message: string
  createdAt: string
}

const STORAGE_KEY = 'akshata-vivek-blessings-v1'

export function RSVPSection() {
  const [blessings, setBlessings] = useState<SavedBlessing[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? (JSON.parse(raw) as SavedBlessing[]) : []
    } catch {
      return []
    }
  })
  const [justSent, setJustSent] = useState(false)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(blessings))
    } catch {
      // Ignore storage quota errors
    }
  }, [blessings])

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<BlessingFormData>({
    resolver: zodResolver(blessingSchema),
    defaultValues: { senderName: '', message: '' },
  })

  const onSubmit = (data: BlessingFormData) => {
    const entry: SavedBlessing = {
      id: `${Date.now()}`,
      senderName: data.senderName,
      message: data.message,
      createdAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
      }),
    }
    setBlessings((prev) => [entry, ...prev])
    setJustSent(true)
    reset()
    window.setTimeout(() => setJustSent(false), 3500)
  }

  return (
    <TempleMargins
      variant="blessings"
      showDivider
      dividerStyle="ilkal"
      contentClassName="max-w-[1160px] px-4 py-14 sm:px-8 sm:py-20"
    >
      <section
        aria-label="Send a wedding blessing"
        className="mx-auto max-w-2xl text-center"
      >
      <p className="font-engraved text-[11px] font-medium tracking-[0.26em] text-[var(--gold)] uppercase">
        With Love &amp; Warmth
      </p>
      <h2 className="mt-2 font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
        Send a Blessing to {weddingConfig.bride.name} &amp;{' '}
        {weddingConfig.groom.name}
      </h2>
      <p className="mt-2 text-sm text-[var(--ink-muted)]">
        Share a heartfelt wish or memory for the couple as they begin their new
        journey together.
      </p>

      <form
        onSubmit={handleSubmit(onSubmit)}
        noValidate
        className="mt-7 space-y-4 border border-[var(--gold-line)] bg-[var(--surface)] p-6 text-left shadow-[0_18px_45px_-28px_rgba(42,31,27,0.2)] sm:p-7"
      >
        <div>
          <label
            htmlFor="blessing-sender"
            className="block font-engraved text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase"
          >
            Your Name
          </label>
          <input
            id="blessing-sender"
            type="text"
            placeholder="e.g. Rajesh & Family"
            {...register('senderName')}
            className="mt-1.5 w-full border border-[var(--gold-line)] bg-[var(--bg)]/55 px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--forest)] focus:outline-none"
          />
          {errors.senderName && (
            <p className="mt-1 text-xs text-[var(--teak)]">
              {errors.senderName.message}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="blessing-message"
            className="block font-engraved text-[11px] font-medium tracking-[0.18em] text-[var(--ink-muted)] uppercase"
          >
            Your Message
          </label>
          <textarea
            id="blessing-message"
            rows={4}
            placeholder="Write a beautiful wish for Akshata & Vivek..."
            {...register('message')}
            className="mt-1.5 w-full resize-none border border-[var(--gold-line)] bg-[var(--bg)]/55 px-3.5 py-2.5 text-sm leading-relaxed text-[var(--ink)] placeholder:text-[var(--ink-muted)]/60 focus:border-[var(--forest)] focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1 text-xs text-[var(--teak)]">
              {errors.message.message}
            </p>
          )}
        </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 bg-[var(--royal)] py-3 font-engraved text-sm font-medium tracking-[0.18em] text-[#faf6ee] uppercase transition-colors hover:bg-[var(--royal-deep)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gold)]"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Send Blessing</span>
          </button>

        <AnimatePresence>
          {justSent && (
            <motion.p
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              className="flex items-center justify-center gap-1.5 pt-1 text-center font-display text-base italic text-[var(--forest)]"
            >
              <Heart className="h-4 w-4 fill-[var(--gold)] text-[var(--gold)]" />
              <span>Your blessing has been shared with warmth!</span>
            </motion.p>
          )}
        </AnimatePresence>
      </form>

      {blessings.length > 0 && (
        <div className="mt-8 space-y-3 text-left">
          <p className="text-center font-engraved text-[10px] font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
            Wishes Shared ({blessings.length})
          </p>
          <AnimatePresence initial={false}>
            {blessings.map((item) => (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="border border-[var(--gold-line)]/70 bg-[var(--surface)]/85 px-5 py-4"
              >
                <p className="font-display text-lg italic leading-relaxed text-[var(--ink)]">
                  &ldquo;{item.message}&rdquo;
                </p>
                <p className="mt-2 text-xs font-medium tracking-wide text-[var(--gold)]">
                  — {item.senderName} · {item.createdAt}
                </p>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>
      )}
      </section>
    </TempleMargins>
  )
}
