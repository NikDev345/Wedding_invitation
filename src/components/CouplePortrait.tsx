import { useState } from 'react'

export function CouplePortrait() {
  const [isColored, setIsColored] = useState(false)

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={isColored}
      aria-label="Portrait of Sonu and Vivek. Hover or tap to reveal in color."
      onMouseEnter={() => setIsColored(true)}
      onMouseLeave={() => setIsColored(false)}
      onClick={() => setIsColored((prev) => !prev)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          setIsColored((prev) => !prev)
        }
      }}
      className="relative mx-auto w-full max-w-[1360px] cursor-pointer overflow-hidden border border-[var(--gold-line)] bg-[var(--surface)] p-2 shadow-[0_28px_80px_-28px_rgba(42,31,27,0.2)] transition-shadow duration-700 hover:shadow-[0_32px_90px_-24px_rgba(184,59,110,0.24)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--gold)] sm:p-3.5"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-soft)]">
        <img
          src="/images/couple-bw.jpg"
          alt="Sonu and Vivek in monochrome"
          className={`h-full w-full object-cover object-center transition-transform duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isColored ? 'scale-[1.03]' : 'scale-100'
          }`}
        />
        <img
          src="/images/couple-color.jpg"
          alt="Sonu and Vivek in full color"
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-[900ms] ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isColored ? 'scale-[1.03] opacity-100' : 'scale-100 opacity-0'
          }`}
        />
      </div>
    </div>
  )
}
