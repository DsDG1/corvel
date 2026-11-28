import projectTurna from '../../assets/project-art/project-turna.webp'
import projectPpt from '../../assets/project-art/project-ppt.webp'
import projectEndless from '../../assets/project-art/project-endless.webp'
import { getAlbumContent, type ProjectIllustrationId } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'

export function ProjectVignette({
  kind,
  className = '',
}: {
  kind: ProjectIllustrationId
  className?: string
}) {
  const { locale } = useLocale()
  const { ui } = getAlbumContent(locale)

  if (kind === 'turna') {
    return (
      <img
        src={projectTurna}
        alt={ui.projects.turnaAlt}
        draggable={false}
        className={`h-full w-full object-contain select-none ${className}`}
      />
    )
  }

  if (kind === 'ppt') {
    return (
      <img
        src={projectPpt}
        alt={ui.projects.pptAlt}
        draggable={false}
        className={`h-full w-full object-contain select-none ${className}`}
      />
    )
  }

  if (kind === 'endless') {
    return (
      <img
        src={projectEndless}
        alt={ui.projects.endlessAlt}
        draggable={false}
        className={`h-full w-full object-contain select-none ${className}`}
      />
    )
  }

  if (kind === 'atelier') {
    return (
      <svg
        viewBox="0 0 360 150"
        fill="none"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        {/* Warm watercolor wash behind the sketchbook */}
        <ellipse cx="185" cy="84" rx="135" ry="48" fill="#e9dec8" opacity="0.55" />
        <ellipse cx="268" cy="52" rx="46" ry="26" fill="#946037" opacity="0.1" />

        {/* Open cotton sketchbook */}
        <g filter="url(#bd-ink-frame)" stroke="#24201c" strokeLinecap="round" strokeLinejoin="round">
          <path
            d="M54 114 C96 102, 138 102, 178 112 L178 44 C138 35, 96 36, 56 46 Z"
            fill="#faf6ee"
            strokeWidth="1.8"
          />
          <path
            d="M178 112 C218 102, 260 102, 302 114 L300 46 C260 36, 218 35, 178 44 Z"
            fill="#f4ede0"
            strokeWidth="1.8"
          />
          {/* Subtle page stack shadow */}
          <path d="M50 119 C96 109, 138 110, 178 118 C218 110, 260 109, 306 119" strokeWidth="1.4" opacity="0.65" />
          {/* Left page sketch lines */}
          <path d="M74 62 H142 M74 74 H156 M74 86 H128" strokeWidth="1.2" opacity="0.45" />
          {/* Tiny drawn crow silhouette on right page */}
          <path
            d="M214 86 C220 71, 232 63, 245 66 C250 61, 256 62, 258 66 L266 68 L258 72 C256 84, 244 92, 224 94 L204 97 Z"
            fill="#24201c"
            opacity="0.86"
          />
          <circle cx="249" cy="68" r="2" fill="#9f2b2b" stroke="none" />
        </g>

        {/* Resting charcoal pencil & drifting feather */}
        <g filter="url(#bd-crayon-accent)">
          <path
            d="M276 126 L332 76 L337 81 L281 131 L270 133 Z"
            fill="#946037"
            fillOpacity="0.82"
            stroke="#24201c"
            strokeWidth="1.5"
          />
          <path d="M104 28 C114 21, 128 16, 142 15 C134 24, 120 30, 104 28 Z" fill="#24201c" opacity="0.72" />
        </g>
      </svg>
    )
  }

  if (kind === 'ombres') {
    return (
      <svg
        viewBox="0 0 300 150"
        fill="none"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        {/* Dusk sky wash */}
        <rect x="8" y="8" width="284" height="134" fill="#e7dec9" opacity="0.48" />
        <circle cx="236" cy="40" r="18" fill="#fbf7ef" stroke="#24201c" strokeWidth="1.5" filter="url(#bd-ink-frame)" />
        <circle cx="242" cy="36" r="15" fill="#ebe2ce" />

        {/* Parisian rooftops & chimneys */}
        <g filter="url(#bd-ink-frame)" stroke="#24201c" strokeLinejoin="round">
          <path
            d="M10 142 L10 92 L58 74 L106 94 L106 142 Z"
            fill="#342f2a"
            fillOpacity="0.86"
            strokeWidth="1.6"
          />
          <path
            d="M96 142 L96 84 L164 62 L218 88 L218 142 Z"
            fill="#24201c"
            fillOpacity="0.92"
            strokeWidth="1.6"
          />
          <path
            d="M204 142 L204 98 L252 80 L292 96 L292 142 Z"
            fill="#3b352f"
            fillOpacity="0.84"
            strokeWidth="1.6"
          />
          {/* Chimneys */}
          <rect x="122" y="42" width="16" height="30" fill="#24201c" strokeWidth="1.4" />
          <rect x="236" y="62" width="13" height="24" fill="#342f2a" strokeWidth="1.3" />
          {/* Warm glowing attic windows */}
          <rect x="148" y="96" width="13" height="17" fill="#d8a866" stroke="#24201c" strokeWidth="1.2" />
          <rect x="168" y="96" width="13" height="17" fill="#c98e4c" stroke="#24201c" strokeWidth="1.2" />
          <rect x="46" y="102" width="11" height="15" fill="#9f2b2b" fillOpacity="0.72" stroke="#24201c" strokeWidth="1.1" />
        </g>

        {/* Tiny perched crow on chimney */}
        <g filter="url(#bd-crayon-accent)">
          <path d="M124 41 C126 33, 134 31, 138 35 L143 36 L138 39 C137 42, 130 43, 124 41 Z" fill="#181614" />
          {/* Drifting chimney smoke */}
          <path
            d="M242 56 C240 46, 252 44, 248 33"
            stroke="#6d655b"
            strokeWidth="1.2"
            strokeDasharray="3 4"
            strokeLinecap="round"
            opacity="0.65"
          />
        </g>
      </svg>
    )
  }

  if (kind === 'resonance') {
    return (
      <svg
        viewBox="0 0 300 150"
        fill="none"
        className={`h-full w-full ${className}`}
        aria-hidden="true"
      >
        {/* Subtle slate & violet ambient wash */}
        <ellipse cx="150" cy="75" rx="124" ry="48" fill="#6c58c9" opacity="0.08" />

        {/* Subtle notebook grid lines */}
        <g stroke="#24201c" strokeOpacity="0.1" strokeWidth="0.9">
          <line x1="20" y1="75" x2="280" y2="75" strokeDasharray="4 4" />
          <line x1="80" y1="22" x2="80" y2="128" />
          <line x1="150" y1="22" x2="150" y2="128" />
          <line x1="220" y1="22" x2="220" y2="128" />
        </g>

        {/* Charcoal + Limiter-Violet sound waves */}
        <g filter="url(#bd-ink-frame)" strokeLinecap="round" fill="none">
          <path
            d="M18 76 C40 76, 48 44, 68 44 C88 44, 96 108, 118 108 C140 108, 146 30, 168 30 C190 30, 200 102, 222 102 C242 102, 250 64, 282 74"
            stroke="#24201c"
            strokeWidth="2.1"
          />
          <path
            d="M18 76 C46 76, 58 92, 82 90 C106 88, 118 52, 144 54 C170 56, 182 96, 208 92 C232 88, 250 68, 282 75"
            stroke="#6c58c9"
            strokeWidth="1.7"
            strokeOpacity="0.72"
          />
        </g>

        {/* Raindrop / pulse dots */}
        <circle cx="168" cy="30" r="4" fill="#6c58c9" opacity="0.82" />
        <circle cx="68" cy="44" r="2.8" fill="#9f2b2b" opacity="0.75" />
        <circle cx="222" cy="102" r="2.8" fill="#24201c" opacity="0.65" />
      </svg>
    )
  }

  // 'herbier'
  return (
    <svg
      viewBox="0 0 360 150"
      fill="none"
      className={`h-full w-full ${className}`}
      aria-hidden="true"
    >
      {/* Pressed herbarium specimen sheet */}
      <ellipse cx="176" cy="78" rx="138" ry="50" fill="#efe2c9" opacity="0.6" />

      <g filter="url(#bd-ink-frame)" stroke="#24201c" strokeLinecap="round" strokeLinejoin="round">
        {/* Specimen branch */}
        <path d="M74 118 C126 98, 192 64, 278 38" strokeWidth="1.9" />
        {/* Pressed leaves */}
        <path
          d="M126 94 C112 72, 120 48, 144 44 C150 64, 144 82, 126 94 Z"
          fill="#946037"
          fillOpacity="0.24"
          strokeWidth="1.5"
        />
        <path
          d="M172 76 C176 52, 196 34, 218 36 C214 58, 198 72, 172 76 Z"
          fill="#946037"
          fillOpacity="0.32"
          strokeWidth="1.5"
        />
        <path
          d="M196 66 C216 74, 238 92, 234 114 C212 108, 198 90, 196 66 Z"
          fill="#24201c"
          fillOpacity="0.12"
          strokeWidth="1.5"
        />
        <path
          d="M236 52 C248 34, 266 24, 286 28 C278 44, 260 54, 236 52 Z"
          fill="#946037"
          fillOpacity="0.22"
          strokeWidth="1.4"
        />
        {/* Paper mounting tape strips */}
        <rect
          x="138"
          y="80"
          width="28"
          height="9"
          transform="rotate(-38 138 80)"
          fill="#faf5ea"
          stroke="#787168"
          strokeWidth="1"
        />
        <rect
          x="212"
          y="50"
          width="26"
          height="9"
          transform="rotate(34 212 50)"
          fill="#faf5ea"
          stroke="#787168"
          strokeWidth="1"
        />
      </g>

      {/* Crimson wax seal in lower-right corner */}
      <g filter="url(#bd-crayon-accent)">
        <circle cx="294" cy="108" r="16" fill="#9f2b2b" fillOpacity="0.86" />
        <circle cx="294" cy="108" r="10.5" stroke="#f4f0e8" strokeWidth="1.2" strokeOpacity="0.72" />
        <path d="M290 108 L294 103 L298 108 L294 113 Z" fill="#f4f0e8" fillOpacity="0.8" />
      </g>
    </svg>
  )
}
