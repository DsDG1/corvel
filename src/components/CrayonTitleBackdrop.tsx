import { motion, type MotionValue } from 'motion/react'

interface CrayonTitleBackdropProps {
  opacity: MotionValue<number>
  subtitleOpacity: MotionValue<number>
  color: MotionValue<string>
  subtitleColor: MotionValue<string>
  scale: MotionValue<number>
  y: MotionValue<number>
}

// Hand-drawn chunky cartoon wax-crayon letter paths for "Corvel" (centered in 920x340)
const CORVEL_LETTERS = [
  // C (playful tilted big round C)
  'M 254 102 C 228 70, 168 78, 162 142 C 156 198, 208 218, 256 186',
  // o (chubby slightly bouncy oval)
  'M 332 124 C 368 122, 382 158, 372 188 C 360 214, 302 214, 290 184 C 280 154, 298 126, 332 124 Z',
  // r (friendly cartoon stem + curved top flick)
  'M 412 126 C 414 156, 412 184, 410 206 M 414 154 C 426 126, 454 118, 474 132',
  // v (soft bouncy cartoon V)
  'M 498 128 Q 516 168 534 205 Q 554 166 574 126',
  // e (expressive rounded storybook e with generous open loop)
  'M 606 166 C 636 165, 668 162, 688 153 C 686 120, 646 114, 618 130 C 594 146, 596 198, 636 207 C 660 212, 678 202, 690 190',
  // l (tall playful l with subtle cute curl at bottom)
  'M 732 82 C 728 122, 726 162, 730 196 C 732 206, 742 208, 756 200',
]

// Hand-drawn bouncy cartoon crayon strokes for "le Corbeau" (shifted -14x to center at 460)
const LE_CORBEAU_PATH = [
  // l
  'M 332 254 C 331 270, 331 284, 334 294 C 336 297, 340 297, 344 294',
  // e
  'M 353 282 C 362 281, 371 280, 375 275 C 374 266, 360 264, 354 271 C 348 278, 350 293, 363 296 C 369 297, 374 294, 378 290',
  // C
  'M 420 261 C 410 250, 391 254, 389 275 C 387 294, 405 300, 421 290',
  // o
  'M 442 269 C 454 269, 458 280, 454 290 C 450 298, 432 298, 429 288 C 426 278, 431 270, 442 269 Z',
  // r
  'M 468 270 C 469 279, 468 288, 467 296 M 469 279 C 473 270, 481 267, 487 272',
  // b
  'M 498 252 C 498 268, 497 284, 498 296 M 499 279 C 504 268, 519 268, 521 281 C 523 294, 508 299, 499 292',
  // e
  'M 531 282 C 540 281, 549 280, 553 275 C 552 266, 538 264, 532 271 C 526 278, 528 293, 541 296 C 547 297, 552 294, 556 290',
  // a
  'M 583 271 C 572 266, 561 274, 561 285 C 561 296, 572 299, 582 290 M 583 271 C 583 280, 583 289, 586 296',
  // u
  'M 597 271 C 597 283, 598 295, 608 296 C 616 297, 621 287, 622 271 M 622 271 C 622 281, 623 289, 626 296',
].join(' ')

export function CrayonTitleBackdrop({
  opacity,
  subtitleOpacity,
  color,
  subtitleColor,
  scale,
  y,
}: CrayonTitleBackdropProps) {
  return (
    <motion.div
      style={{ scale, y }}
      className="pointer-events-none absolute inset-0 z-[5] flex items-center justify-center px-4 select-none"
      aria-label="Corvel, le Corbeau"
    >
      <svg
        viewBox="0 0 920 340"
        className="h-auto w-[min(94vw,860px)] overflow-visible"
        role="img"
        aria-label="Corvel — le Corbeau"
      >
        <defs>
          {/* Heavy oil-pastel / wax crayon texture matching the crow's hand-drawn feathers */}
          <filter
            id="crayon-title-heavy"
            x="-8%"
            y="-18%"
            width="116%"
            height="136%"
            colorInterpolationFilters="sRGB"
          >
            {/* Waxy hand-drawn edge irregularity */}
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.062 0.085"
              numOctaves={3}
              seed={11}
              result="edgeNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="edgeNoise"
              scale={4.8}
              xChannelSelector="R"
              yChannelSelector="G"
              result="roughShape"
            />

            {/* Fine cotton-paper tooth pores breathing through the wax */}
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.48"
              numOctaves={2}
              seed={23}
              result="paperTooth"
            />
            <feColorMatrix
              in="paperTooth"
              type="matrix"
              values="
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 3.4 -1.05
              "
              result="toothMask"
            />
            <feComposite
              in="roughShape"
              in2="toothMask"
              operator="in"
              result="waxPeaks"
            />

            {/* Softer underlying wax layer for rich readable strokes */}
            <feComponentTransfer in="roughShape" result="waxCore">
              <feFuncA type="linear" slope="0.54" />
            </feComponentTransfer>

            <feMerge>
              <feMergeNode in="waxCore" />
              <feMergeNode in="waxPeaks" />
            </feMerge>
          </filter>

          {/* Wax-crayon texture for cartoon French subtitle "le Corbeau" */}
          <filter
            id="crayon-subtitle-fine"
            x="-10%"
            y="-26%"
            width="120%"
            height="152%"
            colorInterpolationFilters="sRGB"
          >
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.088 0.115"
              numOctaves={3}
              seed={17}
              result="edgeNoise"
            />
            <feDisplacementMap
              in="SourceGraphic"
              in2="edgeNoise"
              scale={2.85}
              xChannelSelector="R"
              yChannelSelector="G"
              result="roughShape"
            />
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.56"
              numOctaves={2}
              seed={31}
              result="tooth"
            />
            <feColorMatrix
              in="tooth"
              type="matrix"
              values="
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 0 0
                0 0 0 3.2 -0.96
              "
              result="toothMask"
            />
            <feComposite
              in="roughShape"
              in2="toothMask"
              operator="in"
              result="waxPeaks"
            />
            <feComponentTransfer in="roughShape" result="waxCore">
              <feFuncA type="linear" slope="0.55" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode in="waxCore" />
              <feMergeNode in="waxPeaks" />
            </feMerge>
          </filter>
        </defs>

        {/* Main Cartoon Wax-Crayon Title: Corvel */}
        <motion.g
          style={{ opacity, color }}
          filter="url(#crayon-title-heavy)"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Loose dry-crayon sketch under-pass slightly shifted for hand-drawn warmth */}
          <g transform="translate(3, 3)" opacity="0.42">
            {CORVEL_LETTERS.map((d, idx) => (
              <path key={`under-${idx}`} d={d} strokeWidth="14" />
            ))}
          </g>

          {/* Primary chunky rounded cartoon crayon strokes */}
          {CORVEL_LETTERS.map((d, idx) => (
            <path key={`main-${idx}`} d={d} strokeWidth="23" />
          ))}
        </motion.g>

        {/* Playful hand-drawn crayon squiggle/underline accent */}
        <motion.path
          style={{ opacity: subtitleOpacity, color: subtitleColor }}
          d="M 358 232 Q 416 226 462 232 T 564 231"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeOpacity="0.42"
          filter="url(#crayon-subtitle-fine)"
        />

        {/* Cartoon Hand-Drawn Crayon Subtitle: le Corbeau */}
        <motion.g
          transform="translate(-18, 4)"
          style={{ opacity: subtitleOpacity, color: subtitleColor }}
          filter="url(#crayon-subtitle-fine)"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          {/* Dry-crayon offset under-stroke for extra wax warmth */}
          <g transform="translate(1.4, 1.5)" opacity="0.38">
            <path d={LE_CORBEAU_PATH} strokeWidth="4.6" />
          </g>
          <path d={LE_CORBEAU_PATH} strokeWidth="6.8" />
        </motion.g>
      </svg>
    </motion.div>
  )
}
