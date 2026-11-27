import { motion } from 'motion/react'

export function PaperBackdrop() {
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
      {/* Fine organic cotton sketchbook paper grain + shared crayon feather filter */}
      <svg className="h-full w-full opacity-[0.34] mix-blend-multiply">
        <defs>
          <filter id="paper-grain" x="0%" y="0%" width="100%" height="100%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.82"
              numOctaves={4}
              stitchTiles="stitch"
              result="noise"
            />
            <feColorMatrix
              type="matrix"
              values="
                0 0 0 0 0.42
                0 0 0 0 0.38
                0 0 0 0 0.33
                0 0 0 0.16 0
              "
            />
          </filter>
          <filter id="crayon-feather-edge" x="-20%" y="-20%" width="140%" height="140%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.18"
              numOctaves={2}
              seed={7}
              result="n"
            />
            <feDisplacementMap in="SourceGraphic" in2="n" scale={2.4} />
          </filter>
        </defs>
        <rect width="100%" height="100%" filter="url(#paper-grain)" />
      </svg>

      {/* Soft warm inner vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 46%, transparent 45%, rgba(168, 154, 134, 0.18) 100%)',
        }}
      />
    </div>
  )
}

interface GroundShadowProps {
  phase: 'entering' | 'landing' | 'idle'
  isHopping: boolean
  impactCount: number
}

export function GroundShadow({ phase, isHopping, impactCount }: GroundShadowProps) {
  const shadowAnimate =
    phase === 'entering'
      ? { scaleX: 0.42, scaleY: 0.5, opacity: 0.08 }
      : isHopping
        ? {
            scaleX: [1.06, 0.66, 1.12, 1],
            scaleY: [1.08, 0.62, 1.12, 1],
            opacity: [0.34, 0.14, 0.38, 0.3],
          }
        : phase === 'landing'
          ? {
              scaleX: [0.5, 1.16, 0.96, 1],
              scaleY: [0.55, 1.18, 0.96, 1],
              opacity: [0.1, 0.38, 0.28, 0.3],
            }
          : { scaleX: 1, scaleY: 1, opacity: 0.3 }

  const shadowTransition = isHopping
    ? { duration: 0.54, times: [0, 0.38, 0.78, 1], ease: 'easeInOut' as const }
    : phase === 'landing'
      ? { duration: 0.52, times: [0, 0.38, 0.74, 1], ease: [0.22, 1, 0.36, 1] as const }
      : { duration: 0.55, ease: 'easeOut' as const }

  return (
    <div
      className="pointer-events-none relative flex items-center justify-center"
      aria-hidden="true"
    >
      {/* Hand-drawn charcoal smudge shadow beneath the crow's claws */}
      <motion.svg
        viewBox="0 0 360 64"
        className="w-[74%] max-w-[300px] overflow-visible"
        initial={{ scaleX: 0.32, scaleY: 0.45, opacity: 0 }}
        animate={shadowAnimate}
        transition={shadowTransition}
      >
        <defs>
          <filter id="charcoal-shadow" x="-20%" y="-40%" width="140%" height="180%">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.065"
              numOctaves={3}
              result="t"
            />
            <feDisplacementMap in="SourceGraphic" in2="t" scale={7} />
            <feGaussianBlur stdDeviation="2.6" />
          </filter>
        </defs>
        <ellipse
          cx="180"
          cy="32"
          rx="132"
          ry="16"
          fill="#26211c"
          filter="url(#charcoal-shadow)"
        />
        <ellipse
          cx="176"
          cy="31"
          rx="86"
          ry="9"
          fill="#1b1714"
          opacity="0.55"
          filter="url(#charcoal-shadow)"
        />
      </motion.svg>

      {/* Delicate chalk-pencil impact ring on touchdown & hops */}
      {impactCount > 0 && (
        <motion.svg
          key={impactCount}
          viewBox="0 0 360 72"
          className="pointer-events-none absolute w-[88%] max-w-[340px] overflow-visible"
          initial={{ scale: 0.58, opacity: 0.45 }}
          animate={{ scale: 1.24, opacity: 0 }}
          transition={{ duration: 0.62, ease: [0.16, 1, 0.3, 1] }}
        >
          <ellipse
            cx="180"
            cy="36"
            rx="118"
            ry="17"
            fill="none"
            stroke="#3d3730"
            strokeWidth="1.8"
            strokeDasharray="10 8 4 9"
            strokeLinecap="round"
          />
        </motion.svg>
      )}
    </div>
  )
}
