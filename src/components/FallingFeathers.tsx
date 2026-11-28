import { motion, AnimatePresence } from 'motion/react'

export interface FeatherBurst {
  id: number
  /** Spread radius multiplier */
  intensity?: 'landing' | 'hop'
}

interface IntroFeatherSpec {
  id: string
  variant: 0 | 1 | 2 | 3
  startX: string
  driftX: number[]
  endY: string
  rotate: number[]
  size: number
  delay: number
  duration: number
  opacity: number
  blur?: number
}

const INTRO_FEATHERS: IntroFeatherSpec[] = [
  {
    id: 'f1',
    variant: 0,
    startX: '24%',
    driftX: [0, 38, -22, 26, -10],
    endY: '92vh',
    rotate: [-18, 24, -14, 28, 12],
    size: 46,
    delay: 0.04,
    duration: 3.1,
    opacity: 0.88,
  },
  {
    id: 'f2',
    variant: 1,
    startX: '64%',
    driftX: [0, -44, 26, -32, 12],
    endY: '88vh',
    rotate: [22, -26, 18, -20, -6],
    size: 54,
    delay: 0.16,
    duration: 3.35,
    opacity: 0.92,
  },
  {
    id: 'f3',
    variant: 2,
    startX: '44%',
    driftX: [0, 28, -34, 18, -8],
    endY: '84vh',
    rotate: [-8, 32, -22, 16, 4],
    size: 38,
    delay: 0.28,
    duration: 2.85,
    opacity: 0.8,
  },
  {
    id: 'f4',
    variant: 3,
    startX: '76%',
    driftX: [0, -30, 20, -24, 10],
    endY: '76vh',
    rotate: [14, -22, 26, -12, 8],
    size: 34,
    delay: 0.36,
    duration: 2.95,
    opacity: 0.62,
    blur: 0.6,
  },
  {
    id: 'f5',
    variant: 0,
    startX: '34%',
    driftX: [0, -26, 32, -18, 8],
    endY: '78vh',
    rotate: [-26, 18, -24, 14, -4],
    size: 32,
    delay: 0.48,
    duration: 2.9,
    opacity: 0.66,
    blur: 0.4,
  },
  {
    id: 'f6',
    variant: 1,
    startX: '54%',
    driftX: [0, 34, -28, 22, -10],
    endY: '94vh',
    rotate: [10, -28, 20, -18, 10],
    size: 42,
    delay: 0.62,
    duration: 3.2,
    opacity: 0.84,
  },
]

function FeatherSvg({
  variant,
  size,
  filterId,
}: {
  variant: 0 | 1 | 2 | 3
  size: number
  filterId: string
}) {
  const paths = [
    // Classic curved crow primary feather with small notch
    {
      body: 'M6 46 C14 34, 24 20, 44 7 C49 4, 55 5, 53 11 C46 21, 41 27, 34 33 L37 31 C29 40, 19 45, 9 48 Z',
      quill: 'M5 49 C18 37, 32 23, 50 9',
      flecks: 'M24 26 L28 24 M34 19 L39 17 M18 35 L22 33',
    },
    // Wider soft contour feather
    {
      body: 'M8 44 C12 29, 25 14, 46 6 C53 4, 56 10, 50 18 C43 27, 35 37, 19 43 L23 39 C16 44, 11 46, 8 44 Z',
      quill: 'M6 47 C20 35, 34 22, 49 9',
      flecks: 'M22 25 L27 22 M32 22 L37 20 M28 31 L32 29',
    },
    // Slender wispy wing-tip feather
    {
      body: 'M6 48 C15 38, 28 22, 50 6 C54 4, 57 7, 53 12 C42 25, 31 36, 13 47 Z',
      quill: 'M5 50 C19 37, 35 22, 52 8',
      flecks: 'M27 25 L31 23 M38 16 L42 14',
    },
    // Small fluffy down feather
    {
      body: 'M12 42 C15 28, 24 17, 40 10 C47 8, 50 14, 44 21 C38 29, 29 38, 16 43 Z',
      quill: 'M10 45 C21 34, 31 24, 43 13',
      flecks: 'M24 26 L29 24 M31 20 L35 19',
    },
  ]

  const shape = paths[variant]

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 60 56"
      fill="none"
      className="overflow-visible"
    >
      <g filter={`url(#${filterId})`}>
        <path d={shape.body} fill="#181614" />
        {/* Subtle crayon white highlight strokes matching the crow's oil-pastel texture */}
        <path
          d={shape.quill}
          stroke="#e8e4dc"
          strokeWidth="1.25"
          strokeLinecap="round"
          strokeOpacity="0.42"
        />
        <path
          d={shape.flecks}
          stroke="#f3efe7"
          strokeWidth="1.4"
          strokeLinecap="round"
          strokeOpacity="0.52"
        />
      </g>
    </svg>
  )
}

export function IntroFallingFeathers({ replayKey }: { replayKey: number }) {
  return (
    <div
      key={replayKey}
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      {INTRO_FEATHERS.map((f) => (
        <motion.div
          key={f.id}
          className="absolute top-0"
          style={{
            left: f.startX,
            filter: f.blur ? `blur(${f.blur}px)` : undefined,
          }}
          initial={{ y: -72, x: 0, rotate: f.rotate[0], opacity: 0 }}
          animate={{
            y: f.endY,
            x: f.driftX,
            rotate: f.rotate,
            opacity: [0, f.opacity, f.opacity, f.opacity * 0.7, 0],
          }}
          transition={{
            duration: f.duration,
            delay: f.delay,
            ease: 'easeInOut',
            opacity: {
              duration: f.duration,
              delay: f.delay,
              times: [0, 0.1, 0.65, 0.85, 1],
            },
          }}
        >
          <FeatherSvg
            variant={f.variant}
            size={f.size}
            filterId="crayon-feather-edge"
          />
        </motion.div>
      ))}
    </div>
  )
}

interface PuffParticle {
  key: string
  variant: 0 | 1 | 2 | 3
  startX: number
  startY: number
  midX: number
  endX: number
  peakY: number
  endY: number
  rotateStart: number
  rotateEnd: number
  size: number
  delay: number
  duration: number
}

function buildBurstParticles(burst: FeatherBurst): PuffParticle[] {
  const isHop = burst.intensity === 'hop'
  const seed = burst.id * 17
  const sign = burst.id % 2 === 0 ? 1 : -1

  return [
    {
      key: `${burst.id}-a`,
      variant: ((seed + 0) % 4) as 0 | 1 | 2 | 3,
      startX: -26 * sign,
      startY: isHop ? -24 : 6,
      midX: -76 * sign,
      endX: -98 * sign,
      peakY: isHop ? -68 : -34,
      endY: isHop ? 26 : 38,
      rotateStart: -24 * sign,
      rotateEnd: -78 * sign,
      size: isHop ? 28 : 25,
      delay: 0,
      duration: 1.45,
    },
    {
      key: `${burst.id}-b`,
      variant: ((seed + 1) % 4) as 0 | 1 | 2 | 3,
      startX: 28 * sign,
      startY: isHop ? -18 : 4,
      midX: 74 * sign,
      endX: 96 * sign,
      peakY: isHop ? -58 : -30,
      endY: isHop ? 30 : 40,
      rotateStart: 18 * sign,
      rotateEnd: 86 * sign,
      size: isHop ? 26 : 23,
      delay: 0.04,
      duration: 1.55,
    },
    {
      key: `${burst.id}-c`,
      variant: ((seed + 3) % 4) as 0 | 1 | 2 | 3,
      startX: 4 * sign,
      startY: isHop ? -42 : -6,
      midX: 26 * sign,
      endX: -12 * sign,
      peakY: isHop ? -82 : -40,
      endY: isHop ? 16 : 30,
      rotateStart: -10,
      rotateEnd: 52 * sign,
      size: 21,
      delay: 0.08,
      duration: 1.65,
    },
  ]
}

export function FeatherPuffLayer({ bursts }: { bursts: FeatherBurst[] }) {
  return (
    <div
      className="pointer-events-none absolute inset-x-0 bottom-[8%] z-30 flex items-center justify-center overflow-visible"
      aria-hidden="true"
    >
      <AnimatePresence>
        {bursts.flatMap((burst) =>
          buildBurstParticles(burst).map((p) => (
            <motion.div
              key={p.key}
              className="absolute"
              initial={{
                x: p.startX,
                y: p.startY,
                rotate: p.rotateStart,
                scale: 0.55,
                opacity: 0,
              }}
              animate={{
                x: [p.startX, p.midX, p.endX],
                y: [p.startY, p.peakY, p.endY],
                rotate: [p.rotateStart, (p.rotateStart + p.rotateEnd) * 0.5, p.rotateEnd],
                scale: [0.55, 1, 0.88],
                opacity: [0, 0.9, 0.72, 0],
              }}
              exit={{ opacity: 0 }}
              transition={{
                duration: p.duration,
                delay: p.delay,
                ease: [0.22, 1, 0.36, 1],
                opacity: {
                  duration: p.duration,
                  delay: p.delay,
                  times: [0, 0.14, 0.65, 1],
                },
              }}
            >
              <FeatherSvg
                variant={p.variant}
                size={p.size}
                filterId="crayon-feather-edge"
              />
            </motion.div>
          )),
        )}
      </AnimatePresence>
    </div>
  )
}
