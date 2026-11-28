/**
 * Hand-inked BD margin doodles, perches, stamp motifs & postmarks for Planche I (À propos)
 */

export function PerchWindowBackdrop({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 260 156"
      fill="none"
      className={`pointer-events-none select-none ${className}`}
      aria-hidden="true"
    >
      {/* Soft warm afternoon light wash through the window */}
      <path
        d="M150 18 C150 8, 224 8, 224 18 L224 114 L150 114 Z"
        fill="#faf6ee"
        fillOpacity="0.62"
      />
      <path
        d="M150 114 L86 146 L224 146 L224 114 Z"
        fill="#faf6ee"
        fillOpacity="0.32"
      />

      {/* Hand-inked arched attic window */}
      <g
        className="bd-svg-ink-filter"
        stroke="#24201c"
        strokeOpacity="0.28"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M150 114 V44 C150 22, 166 12, 187 12 C208 12, 224 22, 224 44 V114" strokeWidth="1.5" />
        <line x1="187" y1="13" x2="187" y2="114" strokeWidth="1.15" />
        <line x1="150" y1="64" x2="224" y2="64" strokeWidth="1.15" />
        {/* Tiny distant crescent & two stars outside */}
        <path
          d="M206 32 C200 34, 198 41, 203 46 C206 49, 211 49, 214 46 C209 46, 205 42, 206 32 Z"
          fill="#d8a866"
          fillOpacity="0.52"
          stroke="#946037"
          strokeWidth="1.1"
          strokeOpacity="0.55"
        />
        <circle cx="167" cy="34" r="1.4" fill="#946037" fillOpacity="0.45" stroke="none" />
        <circle cx="176" cy="46" r="1.1" fill="#24201c" fillOpacity="0.32" stroke="none" />
        {/* Subtle slanting rain / wind pencil hatch */}
        <path
          d="M161 78 L156 88 M174 82 L169 92 M205 76 L200 86 M215 86 L210 96"
          strokeWidth="0.95"
          strokeOpacity="0.22"
        />
      </g>

      {/* Hand-drawn windowsill / perch ledge where Corvel stands */}
      <g className="bd-svg-ink-filter" stroke="#24201c" strokeLinecap="round">
        <path d="M10 140 Q130 137 248 140" strokeWidth="1.6" strokeOpacity="0.46" />
        <path d="M22 145 Q128 143 236 145" strokeWidth="0.9" strokeOpacity="0.2" />
      </g>

      {/* Tiny charcoal potted sprig on the right end of the sill */}
      <g className="bd-svg-crayon-filter" stroke="#24201c" strokeLinecap="round" strokeLinejoin="round">
        <path
          d="M214 139 L217 125 H231 L234 139 Z"
          fill="#946037"
          fillOpacity="0.32"
          strokeWidth="1.25"
          strokeOpacity="0.55"
        />
        <path d="M224 125 C223 116, 218 111, 213 108" strokeWidth="1.2" strokeOpacity="0.5" />
        <path d="M224 125 C226 115, 232 110, 236 106" strokeWidth="1.2" strokeOpacity="0.5" />
        <path
          d="M213 108 C218 106, 222 110, 221 116 C216 115, 213 112, 213 108 Z"
          fill="#946037"
          fillOpacity="0.24"
          strokeWidth="1.1"
          strokeOpacity="0.5"
        />
        <path
          d="M236 106 C231 105, 227 109, 228 115 C233 114, 236 111, 236 106 Z"
          fill="#946037"
          fillOpacity="0.24"
          strokeWidth="1.1"
          strokeOpacity="0.5"
        />
      </g>
    </svg>
  )
}

export function CrayonPaletteMarks({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 116 14"
      fill="none"
      className={`h-3.5 w-auto overflow-visible ${className}`}
      aria-hidden="true"
    >
      <g filter="url(#bd-crayon-accent)" strokeLinecap="round">
        <path d="M3 8 Q12 5 22 8" stroke="#1e1b18" strokeWidth="4.2" strokeOpacity="0.82" />
        <path d="M32 7 Q42 10 52 7" stroke="#946037" strokeWidth="4.2" strokeOpacity="0.82" />
        <path d="M62 8 Q72 5 82 8" stroke="#9f2b2b" strokeWidth="4.2" strokeOpacity="0.82" />
        <path d="M92 7 Q102 10 112 7" stroke="#6c58c9" strokeWidth="4.2" strokeOpacity="0.78" />
      </g>
    </svg>
  )
}

export function PostmarkStamp({
  label = 'CARNET',
  className = '',
}: {
  label?: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 132 46"
      fill="none"
      className={`pointer-events-none select-none overflow-visible ${className}`}
      aria-hidden="true"
    >
      <g filter="url(#bd-crayon-accent)" stroke="#787168" strokeOpacity="0.55">
        {/* Circular postmark */}
        <circle cx="23" cy="23" r="18" strokeWidth="1.3" />
        <circle cx="23" cy="23" r="13.5" strokeWidth="0.9" strokeDasharray="2.5 2" />
        <line x1="9" y1="20" x2="37" y2="20" strokeWidth="0.85" />
        <line x1="9" y1="26" x2="37" y2="26" strokeWidth="0.85" />
        <text
          x="23"
          y="25"
          textAnchor="middle"
          fill="#787168"
          fillOpacity="0.7"
          stroke="none"
          fontSize="5.4"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.08em"
        >
          {label.slice(0, 6)}
        </text>

        {/* Wavy French postal cancellation lines */}
        <path d="M47 13 Q57 9 67 13 T87 13 T107 13 T126 13" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M49 20 Q59 16 69 20 T89 20 T109 20 T128 20" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M47 27 Q57 23 67 27 T87 27 T107 27 T126 27" strokeWidth="1.15" strokeLinecap="round" />
        <path d="M49 34 Q59 30 69 34 T89 34 T109 34 T128 34" strokeWidth="1.15" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export function StampSketchMotif({
  id,
  className = 'h-7 w-7',
}: {
  id: string
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g className="bd-svg-ink-filter">
        {id === 'github' && (
          <>
            {/* Ink bottle + quill nib */}
            <path d="M11 16 H25 L27 28 C27 29.5, 25.8 30.5, 24 30.5 H12 C10.2 30.5, 9 29.5, 9 28 Z" fill="currentColor" fillOpacity="0.1" />
            <rect x="14" y="11.5" width="8" height="4.5" rx="1" />
            <path d="M18 11.5 C21 7, 25 5, 28 5 C26 8, 23.5 10.5, 20.5 11.5" />
            <line x1="13" y1="22" x2="23" y2="22" strokeOpacity="0.45" />
          </>
        )}
        {id === 'x' && (
          <>
            {/* Paper airplane / note bird */}
            <path d="M6 17.5 L29 8.5 L21.5 27.5 L16.5 21 Z" fill="currentColor" fillOpacity="0.1" />
            <path d="M29 8.5 L16.5 21 V26.5 L20 23" />
          </>
        )}
        {id === 'bilibili' && (
          <>
            {/* Tiny hand-drawn film / sketchbook TV frame */}
            <path d="M13 7.5 L17 11.5 M23 7.5 L19 11.5" />
            <rect x="6.5" y="11.5" width="23" height="16.5" rx="3" fill="currentColor" fillOpacity="0.09" />
            <path d="M15.5 17 L22 20 L15.5 23 Z" fill="currentColor" fillOpacity="0.35" />
          </>
        )}
        {id === 'email' && (
          <>
            {/* Wax-sealed letter envelope */}
            <rect x="5.5" y="10" width="25" height="17" rx="1.5" fill="currentColor" fillOpacity="0.08" />
            <path d="M6.5 11 L18 19.5 L29.5 11" />
            <circle cx="18" cy="19.5" r="2.6" fill="#9f2b2b" stroke="#9f2b2b" />
          </>
        )}
        {id !== 'github' && id !== 'x' && id !== 'bilibili' && id !== 'email' && (
          <>
            {/* Fallback: tiny hand-drawn quill / star */}
            <path d="M8 28 C12 20, 18 12, 28 7 C26 16, 20 23, 12 27 Z" fill="currentColor" fillOpacity="0.12" />
            <path d="M7 29 L26 9" />
          </>
        )}
      </g>
    </svg>
  )
}
