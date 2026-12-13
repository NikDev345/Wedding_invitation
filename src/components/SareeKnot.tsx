import { motion } from 'motion/react'

export function SareeKnot() {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 1.1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="pointer-events-none absolute inset-x-0 top-1/2 z-0 -translate-y-1/2 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 420"
        className="mx-auto h-auto w-full max-w-[1520px] opacity-60"
        fill="none"
      >
        <defs>
          <linearGradient id="sonuSaree" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#D45889" />
            <stop offset="55%" stopColor="#B83B6E" />
            <stop offset="100%" stopColor="#7C1E45" />
          </linearGradient>
          <linearGradient id="vivekStole" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#DCECE2" />
            <stop offset="55%" stopColor="#C4DDD0" />
            <stop offset="100%" stopColor="#9AB9A8" />
          </linearGradient>
          <linearGradient id="zariGold" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#D8B362" />
            <stop offset="50%" stopColor="#B0842D" />
            <stop offset="100%" stopColor="#E4C67D" />
          </linearGradient>
        </defs>

        {/* Left Flowing Magenta Saree Drape (Sonu) */}
        <path
          d="M-40 95C160 110 340 165 560 205C640 220 700 212 720 205C680 250 560 278 380 270C180 262 40 295 -40 330Z"
          fill="url(#sonuSaree)"
          opacity="0.72"
        />
        <path
          d="M-40 106C160 120 340 175 560 214"
          stroke="url(#zariGold)"
          strokeWidth="3"
          opacity="0.85"
        />
        <path
          d="M-40 318C45 284 185 252 385 260C555 267 668 242 710 208"
          stroke="url(#zariGold)"
          strokeWidth="2.5"
          opacity="0.75"
        />

        {/* Right Flowing Mint-Ivory Stole Drape (Vivek) */}
        <path
          d="M1480 95C1280 110 1100 165 880 205C800 220 740 212 720 205C760 250 880 278 1060 270C1260 262 1400 295 1480 330Z"
          fill="url(#vivekStole)"
          opacity="0.85"
        />
        <path
          d="M1480 106C1280 120 1100 175 880 214"
          stroke="url(#zariGold)"
          strokeWidth="3"
          opacity="0.85"
        />
        <path
          d="M1480 318C1395 284 1255 252 1055 260C885 267 772 242 730 208"
          stroke="url(#zariGold)"
          strokeWidth="2.5"
          opacity="0.75"
        />

        {/* Central Sacred Gathbandhan Knot */}
        <g transform="translate(720 205)">
          <ellipse cx="0" cy="0" rx="52" ry="34" fill="url(#sonuSaree)" opacity="0.85" />
          <ellipse cx="10" cy="4" rx="44" ry="28" fill="url(#vivekStole)" opacity="0.85" />
          <path
            d="M-36 -8C-12 -26 18 -24 38 -4C20 18 -14 22 -36 -8Z"
            fill="url(#zariGold)"
            opacity="0.65"
          />
          <circle cx="0" cy="0" r="18" fill="url(#zariGold)" opacity="0.9" />
        </g>
      </svg>
    </motion.div>
  )
}
