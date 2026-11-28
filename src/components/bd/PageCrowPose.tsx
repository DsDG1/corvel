import { useCallback, useEffect, useRef, useState } from 'react'
import {
  AnimatePresence,
  motion,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { BdSpeechBubble } from './BdPrimitives'

export type PoseReaction = 'none' | 'hop' | 'nudge' | 'alert'

export interface ExternalPoseTrigger {
  id: number
  reaction: Exclude<PoseReaction, 'none'>
  text?: string
}

interface PageCrowPoseProps {
  src: string
  alertSrc?: string
  alt: string
  sizeClassName?: string
  bubbleSide?: 'left' | 'right'
  persistentBubble?: string | null
  pageWhispers?: string[]
  externalTrigger?: ExternalPoseTrigger | null
  showShadow?: boolean
  showHeart?: boolean
  className?: string
}

export function PageCrowPose({
  src,
  alertSrc,
  alt,
  sizeClassName = 'w-[110px] sm:w-[126px]',
  bubbleSide = 'right',
  persistentBubble = null,
  pageWhispers,
  externalTrigger = null,
  showShadow = true,
  showHeart = false,
  className = '',
}: PageCrowPoseProps) {
  const containerRef = useRef<HTMLDivElement | null>(null)
  const spriteRef = useRef<HTMLDivElement | null>(null)

  const hasArrived = useInView(containerRef, { once: true, amount: 0.25 })
  const isOnScreen = useInView(containerRef, { amount: 0.05 })

  const [reaction, setReaction] = useState<PoseReaction>('none')
  const [isAlertPose, setIsAlertPose] = useState(false)
  const [tempBubble, setTempBubble] = useState<{
    id: number
    text: string
  } | null>(null)

  const reactionTimerRef = useRef<number | null>(null)
  const alertTimerRef = useRef<number | null>(null)
  const bubbleTimerRef = useRef<number | null>(null)
  const lastWhisperRef = useRef<string | null>(null)
  const bubbleIdRef = useRef(0)
  const lastExternalIdRef = useRef(0)

  // Preload optional alert sprite so Easter-egg swap is instant on first trigger
  useEffect(() => {
    if (!alertSrc) return
    const img = new Image()
    img.src = alertSrc
  }, [alertSrc])

  // Clear temporary bubble if persistentBubble language changes
  useEffect(() => {
    setTempBubble(null)
    lastWhisperRef.current = null
  }, [persistentBubble])

  // Subtle spring-driven pointer curiosity tilt while visible
  const rawLookX = useMotionValue(0)
  const smoothLookX = useSpring(rawLookX, { stiffness: 140, damping: 20, mass: 0.5 })
  const tiltDeg = useTransform(smoothLookX, [-1, 1], [-2.6, 2.6])

  useEffect(() => {
    if (!isOnScreen) return

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const el = spriteRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const cx = rect.left + rect.width * 0.5
      const nx = Math.max(-1, Math.min(1, (e.clientX - cx) / (window.innerWidth * 0.45)))
      rawLookX.set(nx)
    }

    const handlePointerLeave = () => rawLookX.set(0)

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [isOnScreen, rawLookX])

  // Handle external reaction triggers (satchel item click, key alert, feather collection)
  useEffect(() => {
    if (!externalTrigger || externalTrigger.id === lastExternalIdRef.current) {
      return
    }
    lastExternalIdRef.current = externalTrigger.id

    if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current)
    if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current)

    setReaction(externalTrigger.reaction)

    if (externalTrigger.reaction === 'alert' && alertSrc) {
      setIsAlertPose(true)
      alertTimerRef.current = window.setTimeout(() => {
        setIsAlertPose(false)
      }, 1500)
    } else {
      setIsAlertPose(false)
    }

    if (externalTrigger.text) {
      const id = ++bubbleIdRef.current
      setTempBubble({ id, text: externalTrigger.text })
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
      bubbleTimerRef.current = window.setTimeout(() => {
        setTempBubble((cur) => (cur?.id === id ? null : cur))
      }, 3000)
    }

    reactionTimerRef.current = window.setTimeout(() => {
      setReaction('none')
    }, 520)
  }, [externalTrigger, alertSrc])

  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current)
      if (alertTimerRef.current) window.clearTimeout(alertTimerRef.current)
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    }
  }, [])

  const handleTap = useCallback(() => {
    if (reaction !== 'none') return
    setReaction('hop')

    if (pageWhispers && pageWhispers.length > 0) {
      const pool = pageWhispers.filter((w) => w !== lastWhisperRef.current)
      const list = pool.length > 0 ? pool : pageWhispers
      const picked = list[Math.floor(Math.random() * list.length)]
      lastWhisperRef.current = picked

      const id = ++bubbleIdRef.current
      setTempBubble({ id, text: picked })
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
      bubbleTimerRef.current = window.setTimeout(() => {
        setTempBubble((cur) => (cur?.id === id ? null : cur))
      }, 2800)
    }

    if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current)
    reactionTimerRef.current = window.setTimeout(() => {
      setReaction('none')
    }, 500)
  }, [reaction, pageWhispers])

  const reactionAnimate =
    reaction === 'hop'
      ? {
          y: [0, 3, -18, 2, 0],
          scaleX: [1, 1.05, 0.96, 1.04, 1],
          scaleY: [1, 0.94, 1.05, 0.95, 1],
        }
      : reaction === 'nudge'
        ? {
            x: [0, -4, 2, 0],
            y: [0, 2, 0],
            scaleY: [1, 0.97, 1],
          }
        : reaction === 'alert'
          ? {
              x: [0, -5, 4, -3, 1, 0],
              y: [0, -4, 1, 0],
              scaleX: [1, 1.03, 0.98, 1],
              scaleY: [1, 0.97, 1.02, 1],
            }
          : {
              x: 0,
              y: 0,
              scaleX: 1,
              scaleY: 1,
            }

  const reactionTransition =
    reaction === 'hop'
      ? { duration: 0.48, times: [0, 0.16, 0.48, 0.8, 1], ease: [0.22, 1, 0.36, 1] as const }
      : reaction === 'nudge'
        ? { duration: 0.38, ease: [0.22, 1, 0.36, 1] as const }
        : reaction === 'alert'
          ? { duration: 0.42, ease: 'easeOut' as const }
          : { duration: 0.28, ease: 'easeOut' as const }

  const activeSrc = isAlertPose && alertSrc ? alertSrc : src
  const displayedText = tempBubble?.text ?? persistentBubble
  const displayedKey = tempBubble
    ? `temp-${tempBubble.id}`
    : `persist-${persistentBubble ?? 'none'}`

  return (
    <div
      ref={containerRef}
      className={`inline-flex max-w-full flex-col-reverse items-start gap-2.5 sm:items-end sm:gap-3 ${
        bubbleSide === 'left' ? 'sm:flex-row-reverse' : 'sm:flex-row'
      } ${className}`}
    >
      {/* Bespoke Corvel pose sprite */}
      <div
        ref={spriteRef}
        className={`relative flex shrink-0 flex-col items-center ${sizeClassName}`}
      >
        {/* Optional floating crayon red heart (used on Planche IV when all 4 feathers collected) */}
        <AnimatePresence>
          {showHeart && (
            <motion.svg
              width="18"
              height="16"
              viewBox="0 0 24 22"
              fill="none"
              initial={{ opacity: 0, y: 6, scale: 0.7 }}
              animate={{
                opacity: [0.85, 1, 0.85],
                y: [0, -4, 0],
                scale: 1,
              }}
              exit={{ opacity: 0, scale: 0.7 }}
              transition={{
                duration: 2.6,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="pointer-events-none absolute -top-4 right-1 z-20"
              aria-hidden="true"
            >
              <path
                d="M12 19.5 C12 19.5, 3 13.8, 3 7.6 C3 4.5, 5.4 2.4, 8.2 2.4 C10.1 2.4, 11.4 3.5, 12 4.8 C12.6 3.5, 13.9 2.4, 15.8 2.4 C18.6 2.4, 21 4.5, 21 7.6 C21 13.8, 12 19.5, 12 19.5 Z"
                fill="#b32624"
                className="bd-svg-crayon-filter"
              />
            </motion.svg>
          )}
        </AnimatePresence>

        <motion.button
          type="button"
          onClick={handleTap}
          aria-label={alt}
          initial={{ opacity: 0, y: -22 }}
          animate={hasArrived ? { opacity: 1, y: 0 } : { opacity: 0, y: -22 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative block w-full cursor-pointer border-0 bg-transparent p-0 select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50"
          style={{ transformOrigin: '50% 94%' }}
        >
          <motion.div
            style={{ rotate: tiltDeg, transformOrigin: '50% 92%' }}
            animate={reactionAnimate}
            transition={reactionTransition}
          >
            <img
              src={activeSrc}
              alt={alt}
              draggable={false}
              className="block h-auto w-full object-contain drop-shadow-[0_1px_1px_rgba(38,35,32,0.06)]"
            />
          </motion.div>
        </motion.button>

        {showShadow && hasArrived && (
          <svg
            viewBox="0 0 180 26"
            className="-mt-1.5 h-auto w-[74%] overflow-visible opacity-32"
            aria-hidden="true"
          >
            <ellipse
              cx="90"
              cy="13"
              rx="66"
              ry="6.5"
              fill="#241f1a"
              className="bd-svg-crayon-filter"
            />
          </svg>
        )}
      </div>

      {/* Speech bubble (Phylactère) — sits cleanly above Corvel on narrow mobile screens */}
      <div className="mb-0 w-full min-w-0 sm:mb-8 sm:w-auto sm:flex-1">
        <AnimatePresence mode="wait">
          {displayedText && (
            <motion.div
              key={displayedKey}
              initial={{ opacity: 0, y: 5, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-full sm:max-w-[250px]"
            >
              <BdSpeechBubble
                text={displayedText}
                tail={
                  bubbleSide === 'left'
                    ? 'bottom-then-right'
                    : 'bottom-then-left'
                }
                className="max-w-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
