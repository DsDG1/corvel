import { motion, useReducedMotion } from 'motion/react'

type FloatingIconId =
  | 'dictionary'
  | 'slide-ui'
  | 'turkish-tea'
  | 'thesis-page'
  | 'cassette'
  | 'music-notes'
  | 'ssh-key'
  | 'vps-box'
  | 'flashcard'
  | 'bezier-curve'
  | 'bf-ticket'
  | 'feather-doodle'

interface FloatingIconSpec {
  id: FloatingIconId
  x: number
  y: number
  sizeClass: string
  rotate: number
  driftY: number
  duration: number
  delay: number
}

const FLOATING_ICONS: FloatingIconSpec[] = [
  {
    id: 'dictionary',
    x: 19,
    y: 17,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: -9,
    driftY: 6,
    duration: 4.6,
    delay: 0.1,
  },
  {
    id: 'slide-ui',
    x: 41,
    y: 12,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: 4,
    driftY: 5,
    duration: 5.1,
    delay: 0.45,
  },
  {
    id: 'turkish-tea',
    x: 63,
    y: 13,
    sizeClass: 'h-10 w-10 sm:h-13 sm:w-13',
    rotate: -6,
    driftY: 7,
    duration: 4.3,
    delay: 0.25,
  },
  {
    id: 'thesis-page',
    x: 83,
    y: 19,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: 8,
    driftY: 6,
    duration: 4.9,
    delay: 0.65,
  },
  {
    id: 'cassette',
    x: 11,
    y: 47,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: -12,
    driftY: 5,
    duration: 5.3,
    delay: 0.3,
  },
  {
    id: 'music-notes',
    x: 27,
    y: 34,
    sizeClass: 'h-9 w-9 sm:h-11 sm:w-11',
    rotate: 7,
    driftY: 8,
    duration: 3.9,
    delay: 0.15,
  },
  {
    id: 'ssh-key',
    x: 75,
    y: 37,
    sizeClass: 'h-10 w-10 sm:h-12 sm:w-12',
    rotate: 14,
    driftY: 6,
    duration: 4.4,
    delay: 0.5,
  },
  {
    id: 'vps-box',
    x: 89,
    y: 53,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: -7,
    driftY: 5,
    duration: 5.0,
    delay: 0.8,
  },
  {
    id: 'flashcard',
    x: 16,
    y: 74,
    sizeClass: 'h-10 w-10 sm:h-13 sm:w-13',
    rotate: 10,
    driftY: 6,
    duration: 4.7,
    delay: 0.4,
  },
  {
    id: 'bezier-curve',
    x: 35,
    y: 86,
    sizeClass: 'h-11 w-11 sm:h-13 sm:w-13',
    rotate: -5,
    driftY: 5,
    duration: 5.2,
    delay: 0.2,
  },
  {
    id: 'bf-ticket',
    x: 66,
    y: 86,
    sizeClass: 'h-11 w-11 sm:h-14 sm:w-14',
    rotate: 7,
    driftY: 6,
    duration: 4.5,
    delay: 0.55,
  },
  {
    id: 'feather-doodle',
    x: 84,
    y: 75,
    sizeClass: 'h-10 w-10 sm:h-12 sm:w-12',
    rotate: -14,
    driftY: 7,
    duration: 4.1,
    delay: 0.7,
  },
]

function CentralLeatherSatchel() {
  return (
    <svg
      viewBox="0 0 220 185"
      fill="none"
      className="h-auto w-full overflow-visible"
      aria-hidden="true"
    >
      {/* Grounded crayon shadow under the satchel */}
      <ellipse
        cx="110"
        cy="167"
        rx="74"
        ry="10"
        fill="#241f1a"
        fillOpacity="0.16"
        className="bd-svg-crayon-filter"
      />

      <g
        className="bd-svg-ink-filter"
        stroke="#24201c"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Draped leather shoulder strap looping on left and right */}
        <path
          d="M42 104 C16 112, 12 146, 36 154 C50 158, 56 146, 54 136"
          stroke="#724524"
          strokeWidth="9"
          fill="none"
        />
        <path
          d="M42 104 C16 112, 12 146, 36 154 C50 158, 56 146, 54 136"
          stroke="#24201c"
          strokeWidth="2"
          fill="none"
        />
        <path
          d="M178 104 C205 112, 208 148, 184 156 C168 161, 162 148, 166 138"
          stroke="#724524"
          strokeWidth="9"
          fill="none"
        />
        <path
          d="M178 104 C205 112, 208 148, 184 156 C168 161, 162 148, 166 138"
          stroke="#24201c"
          strokeWidth="2"
          fill="none"
        />

        {/* Back open flap curved upward */}
        <path
          d="M52 72 C58 34, 82 22, 110 22 C138 22, 162 34, 168 72 L160 88 L60 88 Z"
          fill="#b47d4e"
          strokeWidth="2.3"
        />
        {/* Inner lining texture on raised flap */}
        <path
          d="M62 72 C67 43, 86 33, 110 33 C134 33, 153 43, 158 72"
          stroke="#6c4221"
          strokeWidth="1.3"
          strokeDasharray="3 4"
          opacity="0.7"
        />

        {/* Dark open satchel mouth interior */}
        <path
          d="M46 84 C68 72, 152 72, 174 84 L166 102 C142 96, 78 96, 54 102 Z"
          fill="#3a2518"
          strokeWidth="2.1"
        />

        {/* Subtle peeking folded parchment & notebook corner inside the open bag */}
        <path
          d="M72 86 L79 60 L108 66 L102 90 Z"
          fill="#faf5ea"
          strokeWidth="1.7"
        />
        <path
          d="M84 71 L100 74 M82 78 L96 81"
          stroke="#787168"
          strokeWidth="1.2"
          opacity="0.6"
        />
        <path
          d="M114 88 L122 57 L149 64 L142 91 Z"
          fill="#2d2926"
          strokeWidth="1.8"
        />
        <path
          d="M126 65 L142 69"
          stroke="#d8a866"
          strokeWidth="1.3"
          opacity="0.75"
        />

        {/* Main leather satchel body */}
        <path
          d="M44 86 C42 114, 44 144, 52 156 C62 166, 158 166, 168 156 C176 144, 178 114, 176 86 C152 94, 68 94, 44 86 Z"
          fill="#946037"
          strokeWidth="2.4"
        />

        {/* Soft lower leather shading */}
        <path
          d="M50 132 C76 142, 144 142, 170 132 L167 154 C156 163, 64 163, 53 154 Z"
          fill="#784a27"
          fillOpacity="0.45"
          stroke="none"
        />

        {/* Stitched leather seams */}
        <path
          d="M53 96 C52 120, 54 140, 60 149 C74 157, 146 157, 160 149 C166 140, 168 120, 167 96"
          stroke="#f3e5cf"
          strokeWidth="1.2"
          strokeDasharray="3.5 4"
          opacity="0.65"
          fill="none"
        />

        {/* Front leather pocket panel */}
        <path
          d="M66 106 H154 V142 C154 147, 149 150, 144 150 H76 C71 150, 66 147, 66 142 Z"
          fill="#a46d40"
          fillOpacity="0.72"
          strokeWidth="1.7"
        />

        {/* Center vertical clasp strap & antique brass turn-lock */}
        <path
          d="M103 91 H117 V126 C117 130, 114 133, 110 133 C106 133, 103 130, 103 126 Z"
          fill="#784a27"
          strokeWidth="1.7"
        />
        <circle cx="110" cy="121" r="6.5" fill="#d8a866" strokeWidth="1.7" />
        <circle cx="110" cy="121" r="2.2" fill="#24201c" stroke="none" />

        {/* Brass side D-rings */}
        <rect
          x="37"
          y="96"
          width="9"
          height="13"
          rx="3"
          fill="#d8a866"
          strokeWidth="1.6"
        />
        <rect
          x="174"
          y="96"
          width="9"
          height="13"
          rx="3"
          fill="#d8a866"
          strokeWidth="1.6"
        />
      </g>
    </svg>
  )
}

function FloatingSketchIcon({
  id,
  className = 'h-full w-full',
}: {
  id: FloatingIconId
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      stroke="#24201c"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <g className="bd-svg-ink-filter">
        {id === 'dictionary' && (
          <>
            {/* Sticky-note bookmark flags */}
            <path d="M16 9 V14 H21 V9 Z" fill="#9f2b2b" fillOpacity="0.82" strokeWidth="1.3" />
            <path d="M23 7 V13 H28 V7 Z" fill="#6c58c9" fillOpacity="0.76" strokeWidth="1.3" />
            <path d="M35 19 H41 V24 H35 Z" fill="#d8a866" fillOpacity="0.88" strokeWidth="1.3" />
            {/* Thick dictionary body */}
            <path
              d="M11 13 H33 C35 13, 36 14.5, 36 16.5 V37 C36 38.5, 35 39.5, 33 39.5 H11 C9.5 39.5, 9 38.5, 9 37 V16 C9 14, 9.8 13, 11 13 Z"
              fill="#faf5ea"
            />
            <path d="M11 13 H15.5 V39.5 H11 C9.5 39.5, 9 38.5, 9 37 V16 C9 14, 9.8 13, 11 13 Z" fill="#946037" fillOpacity="0.55" />
            <path d="M20 21 H31 M20 26 H29 M20 31 H27" stroke="#5c544b" strokeWidth="1.5" />
          </>
        )}

        {id === 'slide-ui' && (
          <>
            {/* OS / PPT frame */}
            <rect x="7" y="10" width="32" height="24" rx="3" fill="#faf5ea" />
            <line x1="7" y1="16.5" x2="39" y2="16.5" />
            <circle cx="11.5" cy="13.2" r="1.2" fill="#9f2b2b" stroke="none" />
            <circle cx="15.5" cy="13.2" r="1.2" fill="#d8a866" stroke="none" />
            <circle cx="19.5" cy="13.2" r="1.2" fill="#787168" stroke="none" />
            {/* Layout wireframe blocks */}
            <rect x="10.5" y="20" width="7.5" height="10.5" rx="1" fill="#efe7d6" strokeWidth="1.3" />
            <rect x="21" y="20" width="14" height="5" rx="1" fill="#946037" fillOpacity="0.22" strokeWidth="1.3" />
            <line x1="21" y1="28.5" x2="31" y2="28.5" stroke="#787168" strokeWidth="1.4" />
            {/* Hand-drawn pointer cursor */}
            <path
              d="M32 27 L34.5 39 L37.2 35.5 L41.5 36 Z"
              fill="#24201c"
              strokeWidth="1.5"
            />
          </>
        )}

        {id === 'turkish-tea' && (
          <>
            {/* Gentle steam wisps */}
            <path d="M20 12 C18.5 9.5, 21.5 8.5, 20 6" stroke="#787168" strokeWidth="1.3" />
            <path d="M27 11 C25.5 8.8, 28.5 7.8, 27 5.5" stroke="#787168" strokeWidth="1.3" />
            {/* Tea liquid inside slim-waisted glass */}
            <path
              d="M17.5 21 C18.8 24.5, 19.2 26.5, 17 32 C16.2 34.2, 18.2 36, 24 36 C29.8 36, 31.8 34.2, 31 32 C28.8 26.5, 29.2 24.5, 30.5 21 Z"
              fill="#9f2b2b"
              fillOpacity="0.52"
              stroke="none"
            />
            {/* Iconic Turkish tulip çay glass */}
            <path
              d="M16 15.5 H32 C31 20, 29 23.5, 29.5 27 C30 30, 32 32.5, 31 34.8 C30.2 36.2, 27.6 37, 24 37 C20.4 37, 17.8 36.2, 17 34.8 C16 32.5, 18 30, 18.5 27 C19 23.5, 17 20, 16 15.5 Z"
              fill="#faf5ea"
              fillOpacity="0.28"
            />
            {/* Saucer */}
            <path d="M11 38 C15 41, 33 41, 37 38" strokeWidth="1.9" />
            <ellipse cx="24" cy="38" rx="13" ry="2.6" fill="#efe7d6" fillOpacity="0.7" strokeWidth="1.5" />
          </>
        )}

        {id === 'thesis-page' && (
          <>
            {/* Curled manuscript page */}
            <path
              d="M10 9 H30 L35 14 V38 H10 Z"
              fill="#faf5ea"
            />
            <path d="M30 9 V14 H35" fill="#efe7d6" />
            <path
              d="M14.5 18 H29 M14.5 23 H30.5 M14.5 28 H25 M14.5 33 H22"
              stroke="#6c6359"
              strokeWidth="1.4"
            />
            {/* Diagonal fountain pen */}
            <path
              d="M25 36 L37 22 L41 25.5 L29 39.5 L23.5 40.5 Z"
              fill="#946037"
              fillOpacity="0.75"
              strokeWidth="1.6"
            />
            <path d="M34.5 25 L38.5 28.5" strokeWidth="1.4" />
          </>
        )}

        {id === 'cassette' && (
          <>
            <rect x="7" y="13" width="34" height="22" rx="2.8" fill="#faf5ea" />
            <rect x="10.5" y="16.5" width="27" height="5" rx="1" fill="#946037" fillOpacity="0.24" stroke="none" />
            <circle cx="17" cy="24" r="3.6" fill="#efe7d6" />
            <circle cx="31" cy="24" r="3.6" fill="#efe7d6" />
            <circle cx="17" cy="24" r="1.1" fill="#24201c" stroke="none" />
            <circle cx="31" cy="24" r="1.1" fill="#24201c" stroke="none" />
            <line x1="20.6" y1="24" x2="27.4" y2="24" strokeWidth="1.3" strokeDasharray="2 2" />
            <path d="M15 35 L17.5 30.5 H30.5 L33 35" />
          </>
        )}

        {id === 'music-notes' && (
          <>
            <path d="M18 33 V15 L34 11.5 V29.5" strokeWidth="2.1" />
            <path d="M18 20 L34 16.5" strokeWidth="1.7" />
            <ellipse
              cx="14.5"
              cy="33.5"
              rx="4.2"
              ry="3.1"
              transform="rotate(-16 14.5 33.5)"
              fill="#6c58c9"
              fillOpacity="0.45"
            />
            <ellipse
              cx="30.5"
              cy="30"
              rx="4.2"
              ry="3.1"
              transform="rotate(-16 30.5 30)"
              fill="#24201c"
              fillOpacity="0.82"
            />
          </>
        )}

        {id === 'ssh-key' && (
          <>
            {/* Ornate antique key */}
            <circle cx="15" cy="24" r="7" fill="#d8a866" fillOpacity="0.52" />
            <circle cx="15" cy="24" r="2.6" fill="#faf5ea" strokeWidth="1.5" />
            <path d="M22 24 H40" strokeWidth="2.1" />
            <path d="M32 24 V30 M36.5 24 V28.5 M39.5 24 V30.5" strokeWidth="2" />
          </>
        )}

        {id === 'vps-box' && (
          <>
            {/* Tiny network arcs */}
            <path d="M20 11 C22.5 9, 25.5 9, 28 11" stroke="#6c58c9" strokeWidth="1.5" />
            <path d="M22.2 14 C23.3 13, 24.7 13, 25.8 14" stroke="#6c58c9" strokeWidth="1.5" />
            {/* Stacked mini server chassis */}
            <rect x="9" y="17" width="30" height="9.5" rx="2" fill="#faf5ea" />
            <rect x="9" y="28.5" width="30" height="9.5" rx="2" fill="#efe7d6" />
            <line x1="13.5" y1="21.8" x2="23" y2="21.8" stroke="#6c6359" strokeWidth="1.6" />
            <line x1="13.5" y1="33.3" x2="23" y2="33.3" stroke="#6c6359" strokeWidth="1.6" />
            <circle cx="30" cy="21.8" r="1.5" fill="#6c58c9" stroke="none" />
            <circle cx="34.5" cy="21.8" r="1.5" fill="#9f2b2b" stroke="none" />
            <circle cx="30" cy="33.3" r="1.5" fill="#946037" stroke="none" />
            <circle cx="34.5" cy="33.3" r="1.5" fill="#6c58c9" stroke="none" />
          </>
        )}

        {id === 'flashcard' && (
          <>
            {/* Back tilted card */}
            <rect
              x="12"
              y="11"
              width="25"
              height="18"
              rx="2"
              transform="rotate(-9 24.5 20)"
              fill="#efe7d6"
              strokeWidth="1.6"
            />
            {/* Front card */}
            <rect
              x="10"
              y="18"
              width="27"
              height="19"
              rx="2"
              transform="rotate(4 23.5 27.5)"
              fill="#faf5ea"
            />
            <line x1="15" y1="25" x2="31" y2="26.1" stroke="#946037" strokeWidth="1.4" opacity="0.7" />
            <line x1="15" y1="30" x2="26" y2="30.8" stroke="#6c6359" strokeWidth="1.4" opacity="0.65" />
            {/* Tiny star stamp */}
            <path
              d="M32 13 L33.2 15.6 L36 16.2 L33.6 17.8 L34.2 20.5 L32 19 L29.8 20.5 L30.4 17.8 L28 16.2 L30.8 15.6 Z"
              fill="#d8a866"
              strokeWidth="1.2"
            />
          </>
        )}

        {id === 'bezier-curve' && (
          <>
            {/* Control handles */}
            <line x1="10" y1="34" x2="17" y2="14" stroke="#787168" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
            <line x1="38" y1="14" x2="31" y2="34" stroke="#787168" strokeWidth="1.2" strokeDasharray="2.5 2.5" />
            {/* Smooth cubic ease curve */}
            <path d="M10 34 C17 14, 31 34, 38 14" strokeWidth="2.1" />
            {/* Handle dots */}
            <circle cx="17" cy="14" r="2.6" fill="#faf5ea" stroke="#6c58c9" strokeWidth="1.5" />
            <circle cx="31" cy="34" r="2.6" fill="#faf5ea" stroke="#6c58c9" strokeWidth="1.5" />
            {/* Diamond keyframes */}
            <path d="M10 30.5 L13.5 34 L10 37.5 L6.5 34 Z" fill="#9f2b2b" fillOpacity="0.82" strokeWidth="1.4" />
            <path d="M38 10.5 L41.5 14 L38 17.5 L34.5 14 Z" fill="#6c58c9" fillOpacity="0.82" strokeWidth="1.4" />
          </>
        )}

        {id === 'bf-ticket' && (
          <>
            {/* Perforated deal ticket */}
            <path
              d="M7 15 H41 V20.5 A3 3 0 0 0 41 26.5 V32 H7 V26.5 A3 3 0 0 0 7 20.5 Z"
              fill="#faf5ea"
            />
            <path
              d="M29.5 15 H41 V20.5 A3 3 0 0 0 41 26.5 V32 H29.5 Z"
              fill="#9f2b2b"
              fillOpacity="0.16"
              stroke="none"
            />
            <line x1="29.5" y1="15.5" x2="29.5" y2="31.5" strokeDasharray="2.2 2.6" strokeWidth="1.4" />
            {/* Pure graphical star + lines (no text) */}
            <path
              d="M17 19.5 L18.3 22.3 L21.3 22.7 L19.1 24.7 L19.7 27.6 L17 26.1 L14.3 27.6 L14.9 24.7 L12.7 22.7 L15.7 22.3 Z"
              fill="#9f2b2b"
              fillOpacity="0.72"
              strokeWidth="1.3"
            />
            <line x1="33.5" y1="21.5" x2="37.5" y2="21.5" stroke="#946037" strokeWidth="1.5" />
            <line x1="33.5" y1="25.5" x2="37.5" y2="25.5" stroke="#946037" strokeWidth="1.5" />
          </>
        )}

        {id === 'feather-doodle' && (
          <>
            <path
              d="M10 37 C13 24, 22 14, 37 10 C35 22, 27 32, 14 35.5 L10 37 Z"
              fill="#24201c"
              fillOpacity="0.82"
            />
            {/* Small feather notch */}
            <path d="M27 25 L23 23.5" stroke="#faf5ea" strokeWidth="1.5" />
            {/* Quill shaft */}
            <path d="M8.5 39.5 C16 32, 24 23, 35 12" stroke="#faf5ea" strokeWidth="1.2" opacity="0.72" />
            <path d="M8.5 39.5 L12.5 35.5" stroke="#24201c" strokeWidth="1.8" />
          </>
        )}
      </g>
    </svg>
  )
}

export function SatchelConstellation() {
  const prefersReducedMotion = useReducedMotion()

  return (
    <div
      className="pointer-events-none relative mx-auto aspect-[11/9] w-full max-w-[660px] select-none sm:aspect-[4/3]"
      aria-hidden="true"
    >
      {/* Subtle parchment halo, dashed float arcs, sparkles & rising wisps */}
      <svg
        viewBox="0 0 600 450"
        fill="none"
        className="absolute inset-0 h-full w-full overflow-visible"
      >
        <ellipse cx="300" cy="240" rx="185" ry="125" fill="#e9dec8" opacity="0.46" />
        <ellipse cx="300" cy="242" rx="108" ry="72" fill="#946037" opacity="0.08" />

        {/* Delicate hand-drawn dashed orbit guides */}
        <ellipse
          cx="300"
          cy="228"
          rx="212"
          ry="148"
          transform="rotate(-5 300 228)"
          stroke="#946037"
          strokeOpacity="0.16"
          strokeWidth="1.2"
          strokeDasharray="4 8"
        />
        <ellipse
          cx="300"
          cy="232"
          rx="145"
          ry="98"
          transform="rotate(7 300 232)"
          stroke="#24201c"
          strokeOpacity="0.1"
          strokeWidth="1.1"
          strokeDasharray="3 7"
        />

        {/* Soft float wisps rising from the open mouth of the leather bag */}
        <g stroke="#946037" strokeOpacity="0.28" strokeWidth="1.3" strokeLinecap="round">
          <path d="M266 174 C252 150, 240 132, 248 112" strokeDasharray="3 5" />
          <path d="M304 166 C308 140, 320 124, 314 102" strokeDasharray="3 5" />
          <path d="M342 178 C362 162, 382 154, 398 144" strokeDasharray="3 5" />
        </g>

        {/* Tiny hand-inked sparkles & dots */}
        <g fill="#946037" fillOpacity="0.34">
          <path d="M188 128 L190.5 133.5 L196 136 L190.5 138.5 L188 144 L185.5 138.5 L180 136 L185.5 133.5 Z" />
          <path d="M428 118 L430 122.5 L434.5 124.5 L430 126.5 L428 131 L426 126.5 L421.5 124.5 L426 122.5 Z" />
          <path d="M148 268 L149.8 271.8 L153.6 273.6 L149.8 275.4 L148 279.2 L146.2 275.4 L142.4 273.6 L146.2 271.8 Z" />
          <path d="M462 296 L464 300 L468 302 L464 304 L462 308 L460 304 L456 302 L460 300 Z" />
          <circle cx="232" cy="348" r="2.2" />
          <circle cx="378" cy="342" r="2" />
          <circle cx="328" cy="96" r="1.8" />
          <circle cx="174" cy="196" r="1.9" />
          <circle cx="446" cy="212" r="2.1" />
        </g>
      </svg>

      {/* Center open leather satchel */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-[54%] z-10 w-[34%] min-w-[120px] max-w-[205px] -translate-x-1/2 -translate-y-1/2"
      >
        <CentralLeatherSatchel />
      </motion.div>

      {/* Pure floating hand-drawn icons orbiting around the satchel (no click, no hover, no text) */}
      {FLOATING_ICONS.map((item, idx) => (
        <motion.div
          key={item.id}
          style={{ left: `${item.x}%`, top: `${item.y}%` }}
          initial={{ opacity: 0, scale: 0.84 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.48,
            delay: Math.min(idx * 0.04, 0.42),
            ease: [0.22, 1, 0.36, 1],
          }}
          className="absolute -translate-x-1/2 -translate-y-1/2"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? { rotate: item.rotate }
                : {
                    y: [0, -item.driftY, 0],
                    rotate: [item.rotate - 2.2, item.rotate + 2.2, item.rotate - 2.2],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: item.duration,
                    delay: item.delay,
                    repeat: Infinity,
                    ease: 'easeInOut',
                  }
            }
            className={item.sizeClass}
          >
            <FloatingSketchIcon id={item.id} />
          </motion.div>
        </motion.div>
      ))}
    </div>
  )
}
