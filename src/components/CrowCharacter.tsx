import { useEffect, useId, useState, type KeyboardEvent, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  type Transition,
} from 'motion/react'

import { getAlbumContent } from '../data/bdContent'
import type { CrowHotspot } from '../data/crowDialogue'
import { useLocale } from '../i18n/LocaleContext'

import headBaseImg from '../assets/crow-parts/head-base.webp'
import eyeLeftIrisImg from '../assets/crow-parts/eye-left-iris.webp'
import eyeRightIrisImg from '../assets/crow-parts/eye-right-iris.webp'
import eyelidTextureImg from '../assets/crow-parts/eyelid-texture.webp'
import torsoImg from '../assets/crow-parts/torso.webp'
import wingLeftImg from '../assets/crow-parts/wing-left.webp'
import wingRightImg from '../assets/crow-parts/wing-right.webp'
import tailImg from '../assets/crow-parts/tail.webp'
import feetImg from '../assets/crow-parts/feet.webp'

export type CrowPhase = 'entering' | 'landing' | 'idle'
export type CrowReaction = 'none' | 'hop' | 'limiter-left' | 'limiter-right' | 'satchel'

export interface CrowCharacterProps {
  phase: CrowPhase
  /** Normalized cursor offset relative to the crow's head (-1 to 1) */
  lookOffset: { x: number; y: number }
  reaction: CrowReaction
  reactionCount: number
  limiterGuardLevel: number
  interactive: boolean
  onInteract: (zone: CrowHotspot) => void
  /** Override rendered width class (defaults to full cover-stage size) */
  sizeClassName?: string
  /** Starting drop height in px on mount (defaults to -330 for cover stage) */
  initialDropY?: number
}

const LEFT_SCLERA_POINTS =
  '306,189 323,198 331,224 329,258 320,286 301,304 276,305 261,290 255,263 261,232 277,205'

const RIGHT_SCLERA_POINTS =
  '515,211 538,221 556,245 562,276 553,308 532,331 502,333 480,319 471,290 473,256 489,227'

// Silhouette polygon matching the crow's body & head so empty paper corners ignore clicks
const CROW_SILHOUETTE_POINTS =
  '485,12 630,60 660,260 662,418 595,450 755,630 806,775 730,860 742,952 670,992 675,1105 140,1085 205,945 140,860 12,730 140,545 255,418 188,325 225,135'

interface RigBoneProps {
  cx: number
  cy: number
  animate?: Record<string, unknown>
  initial?: Record<string, unknown>
  transition?: Transition
  style?: Record<string, unknown>
  children: ReactNode
}

/**
 * Pivots an SVG bone cleanly around exact viewBox pixel coordinates (cx, cy)
 * without relying on inconsistent browser transform-box implementations.
 */
function RigBone({
  cx,
  cy,
  animate,
  initial,
  transition,
  style,
  children,
}: RigBoneProps) {
  return (
    <g transform={`translate(${cx} ${cy})`}>
      <motion.g
        initial={initial as never}
        animate={animate as never}
        transition={transition}
        style={style as never}
      >
        <g transform={`translate(${-cx} ${-cy})`}>{children}</g>
      </motion.g>
    </g>
  )
}

export function CrowCharacter({
  phase,
  lookOffset,
  reaction,
  reactionCount,
  limiterGuardLevel,
  interactive,
  onInteract,
  sizeClassName = 'w-[min(64vw,38dvh,310px)] sm:w-[min(48vw,365px)]',
  initialDropY = -330,
}: CrowCharacterProps) {
  const { locale } = useLocale()
  const { ui } = getAlbumContent(locale)
  const uid = useId().replace(/:/g, '')
  const leftClipId = `crow-eye-l-${uid}`
  const rightClipId = `crow-eye-r-${uid}`
  const lidPatternId = `crow-lid-tex-${uid}`

  const isHopping = reaction === 'hop'
  const isLeftLimiter = reaction === 'limiter-left'
  const isRightLimiter = reaction === 'limiter-right'
  const isLimiterRecoil = isLeftLimiter || isRightLimiter
  const isSatchel = reaction === 'satchel'

  // Smooth spring-driven pointer tracking for realistic bird curiosity
  const rawLookX = useMotionValue(0)
  const rawLookY = useMotionValue(0)

  useEffect(() => {
    rawLookX.set(lookOffset.x)
    rawLookY.set(lookOffset.y)
  }, [lookOffset.x, lookOffset.y, rawLookX, rawLookY])

  const smoothLookX = useSpring(rawLookX, { stiffness: 175, damping: 22, mass: 0.48 })
  const smoothLookY = useSpring(rawLookY, { stiffness: 175, damping: 22, mass: 0.48 })

  // Left eye has extra sclera space to its left; right eye has extra sclera space to its right
  const leftEyeX = useTransform(smoothLookX, [-1, 0, 1], [-13, 0, 8])
  const leftEyeY = useTransform(smoothLookY, [-1, 0, 1], [-8, 0, 8])

  const rightEyeX = useTransform(smoothLookX, [-1, 0, 1], [-8, 0, 13])
  const rightEyeY = useTransform(smoothLookY, [-1, 0, 1], [-8, 0, 8])

  // Subtle curious head tilt tracking horizontal cursor
  const headTiltLook = useTransform(smoothLookX, [-1, 1], [-3.6, 3.6])
  const headShiftYLook = useTransform(smoothLookY, [-1, 1], [-3.5, 3.5])

  // Natural randomized blink state (with occasional cute double-blink)
  const [isBlinking, setIsBlinking] = useState(false)

  useEffect(() => {
    if (phase !== 'idle') return
    let cancelled = false
    const timers: number[] = []

    const scheduleNextBlink = () => {
      const waitMs = 2600 + Math.random() * 2900
      const t1 = window.setTimeout(() => {
        if (cancelled) return
        setIsBlinking(true)
        const t2 = window.setTimeout(() => {
          if (cancelled) return
          setIsBlinking(false)
          if (Math.random() < 0.22) {
            const t3 = window.setTimeout(() => {
              if (cancelled) return
              setIsBlinking(true)
              const t4 = window.setTimeout(() => {
                if (cancelled) return
                setIsBlinking(false)
                scheduleNextBlink()
              }, 115)
              timers.push(t4)
            }, 145)
            timers.push(t3)
          } else {
            scheduleNextBlink()
          }
        }, 135)
        timers.push(t2)
      }, waitMs)
      timers.push(t1)
    }

    scheduleNextBlink()
    return () => {
      cancelled = true
      timers.forEach(window.clearTimeout)
    }
  }, [phase])

  // Expressive blink on touchdown, hop, satchel nudge, or alert recoil
  useEffect(() => {
    if (phase === 'landing') {
      const tStart = window.setTimeout(() => setIsBlinking(true), 70)
      const tEnd = window.setTimeout(() => setIsBlinking(false), 210)
      return () => {
        window.clearTimeout(tStart)
        window.clearTimeout(tEnd)
      }
    }
    if (reactionCount > 0) {
      const startDelay = isLimiterRecoil ? 15 : 40
      const endDelay = isLimiterRecoil ? 130 : 165
      const tStart = window.setTimeout(() => setIsBlinking(true), startDelay)
      const tEnd = window.setTimeout(() => setIsBlinking(false), endDelay)
      return () => {
        window.clearTimeout(tStart)
        window.clearTimeout(tEnd)
      }
    }
  }, [phase, reactionCount, isLimiterRecoil])

  const triggerZone = (zone: CrowHotspot) => {
    if (!interactive) return
    onInteract(zone)
  }

  const handleKeyActivate = (zone: CrowHotspot) => (e: KeyboardEvent<SVGElement>) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      e.stopPropagation()
      triggerZone(zone)
    }
  }

  const recoilStep = limiterGuardLevel >= 2 ? 15 : 8

  // Outer whole-body drop / landing / hop / defensive recoil physics
  const outerAnimate =
    phase === 'entering'
      ? {
          x: 0,
          y: -18,
          opacity: 1,
          scaleX: 0.95,
          scaleY: 1.06,
          rotate: -3.2,
        }
      : isHopping
        ? {
            x: 0,
            y: [0, 5, -48, 6, 0],
            opacity: 1,
            scaleX: [1, 1.05, 0.95, 1.06, 1],
            scaleY: [1, 0.94, 1.06, 0.93, 1],
            rotate: [0, -1.5, 2.2, -1, 0],
          }
        : isLeftLimiter
          ? {
              x: [0, recoilStep, recoilStep * 0.65, 0],
              y: [0, 3, 2, 0],
              opacity: 1,
              scaleX: [1, 0.975, 0.985, 1],
              scaleY: [1, 0.985, 0.99, 1],
              rotate: [0, 2.4, 1.4, 0],
            }
          : isRightLimiter
            ? {
                x: [0, -recoilStep, -recoilStep * 0.65, 0],
                y: [0, 3, 2, 0],
                opacity: 1,
                scaleX: [1, 0.975, 0.985, 1],
                scaleY: [1, 0.985, 0.99, 1],
                rotate: [0, -2.4, -1.4, 0],
              }
            : isSatchel
              ? {
                  x: [0, -5, -2, 0],
                  y: [0, 2, 0],
                  opacity: 1,
                  scaleX: [1, 0.99, 1],
                  scaleY: [1, 0.99, 1],
                  rotate: [0, -1.6, 0.5, 0],
                }
              : phase === 'landing'
                ? {
                    x: 0,
                    y: [-18, 6, -5, 0],
                    opacity: 1,
                    scaleX: [0.95, 1.07, 0.985, 1],
                    scaleY: [1.06, 0.92, 1.02, 1],
                    rotate: [-3.2, 1.4, -0.6, 0],
                  }
                : {
                    x: 0,
                    y: 0,
                    opacity: 1,
                    scaleX: 1,
                    scaleY: 1,
                    rotate: 0,
                  }

  const outerTransition: Transition =
    phase === 'entering'
      ? {
          duration: 0.44,
          ease: [0.4, 0, 0.85, 0.45],
          opacity: { duration: 0.18 },
        }
      : isHopping
        ? {
            duration: 0.54,
            times: [0, 0.15, 0.46, 0.78, 1],
            ease: [0.22, 1, 0.36, 1],
          }
        : isLimiterRecoil
          ? {
              duration: 0.52,
              times: [0, 0.22, 0.65, 1],
              ease: [0.22, 1, 0.36, 1],
            }
          : isSatchel
            ? {
                duration: 0.44,
                ease: [0.22, 1, 0.36, 1],
              }
            : phase === 'landing'
              ? {
                  duration: 0.52,
                  times: [0, 0.36, 0.72, 1],
                  ease: [0.22, 1, 0.36, 1],
                }
              : { duration: 0.32, ease: 'easeOut' }

  // Upper body compression over planted feet
  const upperBodyAnimate = isHopping
    ? { y: [0, 14, -8, 14, 0] }
    : isLimiterRecoil
      ? { y: [0, 9, 5, 0] }
      : isSatchel
        ? { y: [0, 5, 0] }
        : phase === 'landing'
          ? { y: [-6, 20, -5, 0] }
          : phase === 'idle'
            ? { y: [0, -5.5, 0] }
            : { y: -8 }

  const upperBodyTransition: Transition = isHopping
    ? { duration: 0.54, times: [0, 0.15, 0.46, 0.78, 1], ease: 'easeInOut' }
    : isLimiterRecoil
      ? { duration: 0.52, times: [0, 0.22, 0.65, 1], ease: [0.22, 1, 0.36, 1] }
      : isSatchel
        ? { duration: 0.42, ease: 'easeInOut' }
        : phase === 'landing'
          ? { duration: 0.52, times: [0, 0.36, 0.72, 1], ease: [0.22, 1, 0.36, 1] }
          : phase === 'idle'
            ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.35 }

  // Wings:
  // Left wing: +angle lifts out, -angle pulls INWARD tightly against torso to guard limiter
  // Right wing: -angle lifts out, +angle pulls INWARD tightly against torso to guard limiter
  const guardPull = limiterGuardLevel >= 2 ? 15 : 11

  const leftWingAnimate = isHopping
    ? { rotate: [0, -3, 16, -3, 0] }
    : isLeftLimiter
      ? { rotate: [0, -guardPull, -guardPull * 0.72, 0] }
      : isRightLimiter
        ? { rotate: [0, -4.5, -2.5, 0] }
        : isSatchel
          ? { rotate: [0, -3.5, 0] }
          : phase === 'entering'
            ? { rotate: 15 }
            : phase === 'landing'
              ? { rotate: [15, -4, 4.5, 0] }
              : { rotate: [0, 1.9, 0] }

  const rightWingAnimate = isHopping
    ? { rotate: [0, 3, -16, 3, 0] }
    : isRightLimiter
      ? { rotate: [0, guardPull, guardPull * 0.72, 0] }
      : isLeftLimiter
        ? { rotate: [0, 4.5, 2.5, 0] }
        : isSatchel
          ? { rotate: [0, 6.5, 3, 0] }
          : phase === 'entering'
            ? { rotate: -15 }
            : phase === 'landing'
              ? { rotate: [-15, 4, -4.5, 0] }
              : { rotate: [0, -1.9, 0] }

  const wingTransition: Transition = isHopping
    ? { duration: 0.54, times: [0, 0.15, 0.44, 0.78, 1], ease: [0.22, 1, 0.36, 1] }
    : isLimiterRecoil
      ? { duration: 0.52, times: [0, 0.2, 0.68, 1], ease: [0.16, 1, 0.3, 1] }
      : isSatchel
        ? { duration: 0.44, ease: [0.22, 1, 0.36, 1] }
        : phase === 'landing'
          ? { duration: 0.54, times: [0, 0.38, 0.72, 1], ease: [0.22, 1, 0.36, 1] }
          : phase === 'idle'
            ? { duration: 3.4, repeat: Infinity, ease: 'easeInOut' }
            : { duration: 0.35, ease: 'easeOut' }

  // Tail feathers: subtle counter-balance wag
  const tailAnimate = isHopping
    ? { rotate: [0, 4, -10, 5, 0] }
    : isLimiterRecoil
      ? { rotate: [0, 5.5, 2, 0] }
      : phase === 'entering'
        ? { rotate: -9 }
        : phase === 'landing'
          ? { rotate: [-9, 6, -3, 0] }
          : { rotate: [0, -2.5, 1.2, 0] }

  const tailTransition: Transition = isHopping
    ? { duration: 0.54, times: [0, 0.16, 0.48, 0.78, 1], ease: 'easeInOut' }
    : isLimiterRecoil
      ? { duration: 0.48, ease: 'easeOut' }
      : phase === 'landing'
        ? { duration: 0.56, times: [0, 0.38, 0.74, 1], ease: [0.22, 1, 0.36, 1] }
        : phase === 'idle'
          ? { duration: 4.8, repeat: Infinity, ease: 'easeInOut' }
          : { duration: 0.3 }

  // Head follow-through & defensive glance
  const headActionAnimate = isHopping
    ? { y: [0, 7, -5, 9, 0], rotate: [0, -2.5, 2, -2, 0] }
    : isLeftLimiter
      ? { y: [0, 5, 3, 0], rotate: [0, -4.5, -2.5, 0] }
      : isRightLimiter
        ? { y: [0, 5, 3, 0], rotate: [0, 4.5, 2.5, 0] }
        : isSatchel
          ? { y: [0, 3, 0], rotate: [0, 3.2, 0] }
          : phase === 'landing'
            ? { y: [-4, 12, -3, 0], rotate: [-2.5, 3.8, -1.2, 0] }
            : { y: 0, rotate: 0 }

  const headActionTransition: Transition = isHopping
    ? { duration: 0.56, times: [0, 0.18, 0.48, 0.82, 1], ease: [0.22, 1, 0.36, 1] }
    : isLimiterRecoil
      ? { duration: 0.5, times: [0, 0.24, 0.68, 1], ease: [0.22, 1, 0.36, 1] }
      : isSatchel
        ? { duration: 0.42, ease: [0.22, 1, 0.36, 1] }
        : phase === 'landing'
          ? { duration: 0.58, delay: 0.04, times: [0, 0.38, 0.74, 1], ease: [0.22, 1, 0.36, 1] }
          : { duration: 0.35 }

  const hotspotCursor = interactive ? 'cursor-pointer' : 'pointer-events-none'

  return (
    <motion.div
      className={`relative block select-none ${sizeClassName}`}
      style={{ transformOrigin: '50% 96%' }}
      initial={{ x: 0, y: initialDropY, opacity: 0, scaleX: 0.92, scaleY: 1.09, rotate: -6 }}
      animate={outerAnimate}
      transition={outerTransition}
    >
      <svg
        viewBox="0 0 815 1116"
        className="pointer-events-none block h-auto w-full overflow-visible drop-shadow-[0_1px_1px_rgba(38,35,32,0.06)]"
      >
        <defs>
          <clipPath id={leftClipId}>
            <polygon points={LEFT_SCLERA_POINTS} />
          </clipPath>
          <clipPath id={rightClipId}>
            <polygon points={RIGHT_SCLERA_POINTS} />
          </clipPath>

          {/* Real charcoal-feather tile sampled from the crow's forehead for seamless eyelids */}
          <pattern
            id={lidPatternId}
            patternUnits="userSpaceOnUse"
            width="120"
            height="100"
          >
            <image href={eyelidTextureImg} width="120" height="100" />
          </pattern>
        </defs>

        {/* Base silhouette hit area (head & body tap -> hop + occasional whisper) */}
        <polygon
          points={CROW_SILHOUETTE_POINTS}
          fill="transparent"
          pointerEvents={interactive ? 'all' : 'none'}
          role="button"
          tabIndex={interactive ? 0 : -1}
          aria-label={ui.cover.crowBodyAria}
          className={`${hotspotCursor} pointer-events-auto focus:outline-none`}
          onClick={() => triggerZone('body')}
          onKeyDown={handleKeyActivate('body')}
        />

        {/* Layer 1: Tail feathers (behind torso & feet) */}
        <motion.g animate={upperBodyAnimate} transition={upperBodyTransition}>
          <RigBone cx={565} cy={815} animate={tailAnimate} transition={tailTransition}>
            <image href={tailImg} width="815" height="1116" className="pointer-events-none" />
          </RigBone>
        </motion.g>

        {/* Layer 2: Feet & claws (stay firmly planted on ground during landing squash & breathing) */}
        <g>
          <image href={feetImg} width="815" height="1116" className="pointer-events-none" />
        </g>

        {/* Layer 3-7: Upper body skeletal assembly */}
        <motion.g animate={upperBodyAnimate} transition={upperBodyTransition}>
          {/* Left wing (viewer's left) + bone-locked left wrist limiter hotspot */}
          <RigBone cx={245} cy={520} animate={leftWingAnimate} transition={wingTransition}>
            <image href={wingLeftImg} width="815" height="1116" className="pointer-events-none" />
            <polygon
              points="58,608 160,536 236,618 144,712"
              fill="transparent"
              pointerEvents={interactive ? 'all' : 'none'}
              role="button"
              tabIndex={interactive ? 0 : -1}
              aria-label={ui.cover.crowLimiterLeftAria}
              className={`${hotspotCursor} pointer-events-auto focus:outline-none`}
              onClick={(e) => {
                e.stopPropagation()
                triggerZone('limiter-left')
              }}
              onKeyDown={handleKeyActivate('limiter-left')}
            />
          </RigBone>

          {/* Right wing (viewer's right) + bone-locked right wrist limiter hotspot */}
          <RigBone cx={585} cy={535} animate={rightWingAnimate} transition={wingTransition}>
            <image href={wingRightImg} width="815" height="1116" className="pointer-events-none" />
            <polygon
              points="602,554 714,512 758,666 638,714"
              fill="transparent"
              pointerEvents={interactive ? 'all' : 'none'}
              role="button"
              tabIndex={interactive ? 0 : -1}
              aria-label={ui.cover.crowLimiterRightAria}
              className={`${hotspotCursor} pointer-events-auto focus:outline-none`}
              onClick={(e) => {
                e.stopPropagation()
                triggerZone('limiter-right')
              }}
              onKeyDown={handleKeyActivate('limiter-right')}
            />
          </RigBone>

          {/* Center torso & brown leather satchel */}
          <image href={torsoImg} width="815" height="1116" className="pointer-events-none" />

          {/* Bone-locked brown leather satchel pouch hotspot */}
          <polygon
            points="444,620 624,610 648,790 462,810"
            fill="transparent"
            pointerEvents={interactive ? 'all' : 'none'}
            role="button"
            tabIndex={interactive ? 0 : -1}
            aria-label={ui.cover.crowSatchelAria}
            className={`${hotspotCursor} pointer-events-auto focus:outline-none`}
            onClick={(e) => {
              e.stopPropagation()
              triggerZone('satchel')
            }}
            onKeyDown={handleKeyActivate('satchel')}
          />

          {/* Head assembly: cursor-curiosity spring + landing/reaction follow-through */}
          <RigBone
            cx={410}
            cy={405}
            style={{
              rotate: headTiltLook,
              y: headShiftYLook,
            }}
          >
            <RigBone
              cx={410}
              cy={405}
              animate={headActionAnimate}
              transition={headActionTransition}
            >
              {/* Head base with clean crayon-white sclera sockets */}
              <image href={headBaseImg} width="815" height="1116" className="pointer-events-none" />

              {/* Left Eye (viewer's left): real hand-drawn red iris + charcoal eyelid */}
              <g clipPath={`url(#${leftClipId})`} className="pointer-events-none">
                <motion.g style={{ x: leftEyeX, y: leftEyeY }}>
                  <image href={eyeLeftIrisImg} width="815" height="1116" />
                </motion.g>

                <motion.g
                  initial={{ y: -120 }}
                  animate={{ y: isBlinking ? 0 : -120 }}
                  transition={{
                    duration: isBlinking ? 0.085 : 0.11,
                    ease: isBlinking ? [0.4, 0, 1, 1] : [0, 0, 0.2, 1],
                  }}
                >
                  <path
                    d="M242 178 H344 V276 Q293 292 242 274 Z"
                    fill={`url(#${lidPatternId})`}
                  />
                  <path
                    d="M245 274 Q293 290 340 274"
                    fill="none"
                    stroke="#0d0b0a"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </motion.g>

                <motion.g
                  initial={{ y: 42 }}
                  animate={{ y: isBlinking ? 0 : 42 }}
                  transition={{
                    duration: isBlinking ? 0.085 : 0.11,
                    ease: 'easeInOut',
                  }}
                >
                  <path
                    d="M242 276 Q293 288 344 276 V322 H242 Z"
                    fill={`url(#${lidPatternId})`}
                  />
                </motion.g>
              </g>

              {/* Right Eye (viewer's right): real hand-drawn red iris + charcoal eyelid */}
              <g clipPath={`url(#${rightClipId})`} className="pointer-events-none">
                <motion.g style={{ x: rightEyeX, y: rightEyeY }}>
                  <image href={eyeRightIrisImg} width="815" height="1116" />
                </motion.g>

                <motion.g
                  initial={{ y: -130 }}
                  animate={{ y: isBlinking ? 0 : -130 }}
                  transition={{
                    duration: isBlinking ? 0.085 : 0.11,
                    ease: isBlinking ? [0.4, 0, 1, 1] : [0, 0, 0.2, 1],
                  }}
                >
                  <path
                    d="M458 198 H576 V304 Q517 320 458 302 Z"
                    fill={`url(#${lidPatternId})`}
                  />
                  <path
                    d="M462 301 Q517 318 570 302"
                    fill="none"
                    stroke="#0d0b0a"
                    strokeWidth="4.2"
                    strokeLinecap="round"
                  />
                </motion.g>

                <motion.g
                  initial={{ y: 46 }}
                  animate={{ y: isBlinking ? 0 : 46 }}
                  transition={{
                    duration: isBlinking ? 0.085 : 0.11,
                    ease: 'easeInOut',
                  }}
                >
                  <path
                    d="M458 303 Q517 316 576 303 V350 H458 Z"
                    fill={`url(#${lidPatternId})`}
                  />
                </motion.g>
              </g>
            </RigBone>
          </RigBone>
        </motion.g>
      </svg>
    </motion.div>
  )
}
