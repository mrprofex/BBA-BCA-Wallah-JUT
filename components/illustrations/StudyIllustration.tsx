export function StudyIllustration({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 560 440"
      className={className}
      role="img"
      aria-label="Illustration of books, notes and study materials"
    >
      <defs>
        <linearGradient id="goldGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e7bf55" />
          <stop offset="100%" stopColor="#b57a12" />
        </linearGradient>
        <linearGradient id="creamGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fffdf8" />
          <stop offset="100%" stopColor="#f6f1e6" />
        </linearGradient>
        <filter id="softShadow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow
            dx="0"
            dy="18"
            stdDeviation="18"
            floodColor="#4f3413"
            floodOpacity="0.18"
          />
        </filter>
      </defs>

      {/* backdrop blobs */}
      <circle cx="300" cy="210" r="180" fill="#f6e9c3" opacity="0.55" />
      <circle cx="430" cy="120" r="70" fill="#efd68f" opacity="0.5" />

      {/* back note sheet */}
      <g filter="url(#softShadow)">
        <rect
          x="150"
          y="70"
          width="230"
          height="300"
          rx="18"
          fill="url(#creamGrad)"
          stroke="#e6dfd2"
          transform="rotate(-6 265 220)"
        />
        <g transform="rotate(-6 265 220)" stroke="#d3c9b7" strokeWidth="6" strokeLinecap="round">
          <line x1="185" y1="120" x2="330" y2="120" />
          <line x1="185" y1="150" x2="345" y2="150" />
          <line x1="185" y1="180" x2="315" y2="180" />
          <line x1="185" y1="210" x2="340" y2="210" />
        </g>
      </g>

      {/* book stack */}
      <g filter="url(#softShadow)">
        <rect x="110" y="300" width="300" height="46" rx="10" fill="#1e1b17" />
        <rect x="128" y="262" width="270" height="44" rx="10" fill="url(#goldGrad)" />
        <rect x="118" y="224" width="250" height="44" rx="10" fill="#fbf8f1" stroke="#e6dfd2" />
        <rect x="140" y="188" width="230" height="42" rx="10" fill="#1e1b17" opacity="0.9" />
      </g>

      {/* graduation cap */}
      <g filter="url(#softShadow)">
        <path d="M250 120 L340 90 L430 120 L340 152 Z" fill="#1e1b17" />
        <path d="M300 138 L300 168 Q340 190 380 168 L380 138" fill="#322d26" />
        <line x1="430" y1="120" x2="430" y2="170" stroke="#dfae2b" strokeWidth="6" strokeLinecap="round" />
        <circle cx="430" cy="176" r="8" fill="#dfae2b" />
      </g>

      {/* floating chips */}
      <g filter="url(#softShadow)">
        <rect x="70" y="150" width="132" height="52" rx="14" fill="#ffffff" stroke="#e6dfd2" />
        <circle cx="96" cy="176" r="10" fill="#f6e9c3" />
        <text x="116" y="181" fontSize="15" fontWeight="700" fill="#322d26" fontFamily="Poppins, sans-serif">
          Syllabus
        </text>

        <rect x="360" y="250" width="150" height="52" rx="14" fill="#ffffff" stroke="#e6dfd2" />
        <circle cx="386" cy="276" r="10" fill="#f6e9c3" />
        <text x="406" y="281" fontSize="15" fontWeight="700" fill="#322d26" fontFamily="Poppins, sans-serif">
          PYQs
        </text>
      </g>

      {/* sparkles */}
      <g stroke="#dfae2b" strokeWidth="4" strokeLinecap="round">
        <line x1="120" y1="90" x2="120" y2="110" />
        <line x1="110" y1="100" x2="130" y2="100" />
        <line x1="470" y1="330" x2="470" y2="350" />
        <line x1="460" y1="340" x2="480" y2="340" />
      </g>
    </svg>
  );
}