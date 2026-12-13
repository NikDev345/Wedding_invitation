export function GaneshVector() {
  return (
    <svg
      viewBox="0 0 180 180"
      className="mx-auto h-24 w-24 drop-shadow-[0_10px_18px_rgba(124,85,16,0.18)] sm:h-28 sm:w-28"
      fill="none"
      role="img"
      aria-label="Lord Ganesha emblem"
    >
      <defs>
        <radialGradient id="goldSphere" cx="35%" cy="28%" r="72%">
          <stop offset="0%" stopColor="#F6DF9D" />
          <stop offset="48%" stopColor="#CFA144" />
          <stop offset="100%" stopColor="#8B631B" />
        </radialGradient>
        <linearGradient id="goldCrown" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#F8E3A6" />
          <stop offset="55%" stopColor="#C89739" />
          <stop offset="100%" stopColor="#7C5613" />
        </linearGradient>
        <linearGradient id="crimsonSilk" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#A93450" />
          <stop offset="100%" stopColor="#6B1426" />
        </linearGradient>
        <radialGradient id="haloGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#E9C772" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#E9C772" stopOpacity="0.08" />
          <stop offset="100%" stopColor="#E9C772" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft 3D Halo */}
      <circle cx="90" cy="86" r="76" fill="url(#haloGlow)" />
      <circle
        cx="90"
        cy="86"
        r="58"
        stroke="url(#goldCrown)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        opacity="0.65"
      />

      {/* Sculpted Mukut (Crown) */}
      <path
        d="M90 18L95 29H85L90 18Z"
        fill="url(#goldCrown)"
      />
      <path
        d="M72 48C74 35 81 28 90 28C99 28 106 35 108 48H72Z"
        fill="url(#goldCrown)"
      />
      <rect x="68" y="47" width="44" height="6" rx="3" fill="url(#goldSphere)" />
      <circle cx="90" cy="39" r="3" fill="#B83B6E" />

      {/* Left & Right 3D Ears */}
      <path
        d="M66 64C46 58 38 72 42 88C46 102 58 104 68 96Z"
        fill="url(#goldSphere)"
      />
      <path
        d="M62 70C50 67 46 76 48 86C50 94 57 96 64 90Z"
        fill="url(#crimsonSilk)"
        opacity="0.22"
      />
      <path
        d="M114 64C134 58 142 72 138 88C134 102 122 104 112 96Z"
        fill="url(#goldSphere)"
      />
      <path
        d="M118 70C130 67 134 76 132 86C130 94 123 96 116 90Z"
        fill="url(#crimsonSilk)"
        opacity="0.22"
      />

      {/* Head & Forehead */}
      <ellipse cx="90" cy="76" rx="25" ry="24" fill="url(#goldSphere)" />

      {/* Eyes & Sacred Tilak */}
      <path
        d="M77 72C79.5 70 82.5 70 85 72"
        stroke="#4D3312"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M95 72C97.5 70 100.5 70 103 72"
        stroke="#4D3312"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M90 57V65"
        stroke="#9F1F3B"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="90" cy="61" r="1.8" fill="#F8E3A6" />

      {/* Curved 3D Trunk */}
      <path
        d="M84 82C83 96 86 108 94 112C101 115 106 111 105 105C104 101 100 101 99 104"
        stroke="url(#goldCrown)"
        strokeWidth="11"
        strokeLinecap="round"
      />
      <path
        d="M84 82C83 96 86 108 94 112C101 115 106 111 105 105"
        stroke="#F8E3A6"
        strokeWidth="2.2"
        strokeLinecap="round"
        opacity="0.5"
      />

      {/* Sacred Torso & Dhoti */}
      <path
        d="M66 108C66 96 76 90 90 90C104 90 114 96 114 108L118 134H62L66 108Z"
        fill="url(#goldSphere)"
      />
      <path
        d="M63 122C74 128 106 128 117 122L119 136H61L63 122Z"
        fill="url(#crimsonSilk)"
      />

      {/* Blooming 3D Lotus Pedestal */}
      <path
        d="M90 132C82 142 74 148 64 146C74 154 84 156 90 156C96 156 106 154 116 146C106 148 98 142 90 132Z"
        fill="#D97A90"
      />
      <path
        d="M90 136C85 144 80 148 73 148C79 154 85 156 90 156C95 156 101 154 107 148C100 148 95 144 90 136Z"
        fill="#E89CB0"
      />
      <path
        d="M54 142C63 146 72 148 78 152C68 154 58 150 54 142Z"
        fill="#C76B7E"
      />
      <path
        d="M126 142C117 146 108 148 102 152C112 154 122 150 126 142Z"
        fill="#C76B7E"
      />
    </svg>
  )
}
