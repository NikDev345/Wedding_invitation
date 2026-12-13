import { weddingConfig } from '../config/weddingConfig'

export function InvitationFooter() {
  return (
    <footer className="mx-auto max-w-lg px-4 pt-6 pb-16 text-center">
      <div
        className="mx-auto mb-6 h-px w-36 bg-gradient-to-r from-transparent via-[var(--gold-muted)] to-transparent"
        aria-hidden="true"
      />
      <p className="font-display text-lg italic leading-relaxed text-[var(--ink-muted)]">
        {weddingConfig.closingBlessing}
      </p>
      <p className="mt-4 text-[11px] font-medium tracking-[0.24em] text-[var(--gold)] uppercase">
        {weddingConfig.bride.name} &amp; {weddingConfig.groom.name} · December 2026
      </p>
    </footer>
  )
}
