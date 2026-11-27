import { useCallback, useEffect, useRef, useState } from 'react'
import { motion, useMotionValueEvent, useScroll, useTransform } from 'motion/react'
import {
  CrowCharacter,
  type CrowPhase,
  type CrowReaction,
} from './CrowCharacter'
import { CrowSpeechBubble, type ActiveBubble } from './CrowSpeechBubble'
import { CrayonTitleBackdrop } from './CrayonTitleBackdrop'
import {
  FeatherPuffLayer,
  IntroFallingFeathers,
  type FeatherBurst,
} from './FallingFeathers'
import { GroundShadow, PaperBackdrop } from './PaperBackdrop'
import { pickCrowDialogue, type CrowHotspot } from '../data/crowDialogue'

export function CrowIntroStage() {
  const [replayKey, setReplayKey] = useState(0)
  const [phase, setPhase] = useState<CrowPhase>('entering')
  const [crowVisible, setCrowVisible] = useState(false)
  const [reaction, setReaction] = useState<CrowReaction>('none')
  const [reactionCount, setReactionCount] = useState(0)
  const [limiterGuardLevel, setLimiterGuardLevel] = useState(0)
  const [impactCount, setImpactCount] = useState(0)
  const [bursts, setBursts] = useState<FeatherBurst[]>([])
  const [lookOffset, setLookOffset] = useState({ x: 0, y: 0 })
  const [activeBubble, setActiveBubble] = useState<ActiveBubble | null>(null)
  const [crowInteractive, setCrowInteractive] = useState(true)

  const trackRef = useRef<HTMLDivElement | null>(null)
  const stageRef = useRef<HTMLDivElement | null>(null)
  const burstIdRef = useRef(0)
  const bubbleIdRef = useRef(0)
  const lastDialogueRef = useRef<string | null>(null)
  const limiterTouchesRef = useRef(0)

  const reactionTimerRef = useRef<number | null>(null)
  const hopImpactTimerRef = useRef<number | null>(null)
  const bubbleTimerRef = useRef<number | null>(null)
  const limiterDecayTimerRef = useRef<number | null>(null)

  // Scroll-driven crossfade: centered crow gently fades out -> Corvel / le Corbeau emerges
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  })

  const crowOpacity = useTransform(scrollYProgress, [0.06, 0.52], [1, 0])
  const crowY = useTransform(scrollYProgress, [0.06, 0.52], [0, -38])
  const crowScale = useTransform(scrollYProgress, [0.06, 0.52], [1, 0.94])

  // Crayon title sits faintly right behind the crow at scroll 0, darkening steadily into rich charcoal black on scroll
  const titleOpacity = useTransform(scrollYProgress, [0, 0.22, 0.72], [0.15, 0.34, 0.94])
  const subtitleOpacity = useTransform(scrollYProgress, [0, 0.32, 0.82], [0.12, 0.28, 0.82])
  const titleColor = useTransform(scrollYProgress, [0, 0.42, 0.78], ['#8c8378', '#423c36', '#141210'])
  const subtitleColor = useTransform(scrollYProgress, [0, 0.45, 0.84], ['#9b9287', '#5a524a', '#2b2723'])
  const titleScale = useTransform(scrollYProgress, [0, 0.78], [0.97, 1.03])
  const titleY = useTransform(scrollYProgress, [0, 0.78], [-8, 0])

  const scrollCueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0])

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    const canInteract = latest < 0.28
    setCrowInteractive((prev) => (prev === canInteract ? prev : canInteract))
    if (!canInteract) {
      setActiveBubble(null)
    }
  })

  const spawnFeatherBurst = useCallback((intensity: 'landing' | 'hop') => {
    const id = ++burstIdRef.current
    setBursts((prev) => [...prev.slice(-4), { id, intensity }])
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id))
    }, 1850)
  }, [])

  const showBubble = useCallback((zone: CrowHotspot, touchCount: number) => {
    const line = pickCrowDialogue(zone, touchCount, lastDialogueRef.current)
    if (!line) return

    lastDialogueRef.current = line.text
    const id = ++bubbleIdRef.current
    setActiveBubble({ id, line })

    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    bubbleTimerRef.current = window.setTimeout(() => {
      setActiveBubble((current) => (current?.id === id ? null : current))
    }, 3100)
  }, [])

  // Opening choreography timeline
  useEffect(() => {
    setCrowVisible(false)
    setPhase('entering')
    setReaction('none')
    setImpactCount(0)
    setBursts([])
    setActiveBubble(null)

    const tDrop = window.setTimeout(() => {
      setCrowVisible(true)
    }, 560)

    const tLand = window.setTimeout(() => {
      setPhase('landing')
      setImpactCount((c) => c + 1)
      spawnFeatherBurst('landing')
    }, 1000)

    const tIdle = window.setTimeout(() => {
      setPhase('idle')
    }, 1540)

    return () => {
      window.clearTimeout(tDrop)
      window.clearTimeout(tLand)
      window.clearTimeout(tIdle)
    }
  }, [replayKey, spawnFeatherBurst])

  // Global cursor tracking normalized relative to the crow's head center
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      const el = stageRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const headCenterX = rect.left + rect.width * 0.5
      const headCenterY = rect.top + rect.height * 0.25

      const nx = Math.max(-1, Math.min(1, (e.clientX - headCenterX) / (window.innerWidth * 0.42)))
      const ny = Math.max(-1, Math.min(1, (e.clientY - headCenterY) / (window.innerHeight * 0.42)))
      setLookOffset({ x: nx, y: ny })
    }

    const handlePointerLeave = () => {
      setLookOffset({ x: 0, y: 0 })
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('pointerleave', handlePointerLeave)
    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('pointerleave', handlePointerLeave)
    }
  }, [])

  // Cleanup timers on unmount
  useEffect(() => {
    return () => {
      if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current)
      if (hopImpactTimerRef.current) window.clearTimeout(hopImpactTimerRef.current)
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
      if (limiterDecayTimerRef.current) window.clearTimeout(limiterDecayTimerRef.current)
    }
  }, [])

  const handleInteract = useCallback(
    (zone: CrowHotspot) => {
      if (phase !== 'idle' || reaction !== 'none' || !crowInteractive) return

      setReactionCount((c) => c + 1)

      if (zone === 'limiter-left' || zone === 'limiter-right') {
        const nextCount = limiterTouchesRef.current + 1
        limiterTouchesRef.current = nextCount
        setLimiterGuardLevel(Math.min(2, nextCount - 1))
        setReaction(zone)
        showBubble(zone, nextCount)

        if (limiterDecayTimerRef.current) window.clearTimeout(limiterDecayTimerRef.current)
        limiterDecayTimerRef.current = window.setTimeout(() => {
          limiterTouchesRef.current = 0
          setLimiterGuardLevel(0)
        }, 12000)

        reactionTimerRef.current = window.setTimeout(() => {
          setReaction('none')
        }, 540)
        return
      }

      if (zone === 'satchel') {
        setReaction('satchel')
        showBubble('satchel', limiterTouchesRef.current)
        reactionTimerRef.current = window.setTimeout(() => {
          setReaction('none')
        }, 460)
        return
      }

      // Default body/head tap: joyful mini-hop + feather puff + occasional quiet line
      setReaction('hop')
      spawnFeatherBurst('hop')
      showBubble('body', limiterTouchesRef.current)

      hopImpactTimerRef.current = window.setTimeout(() => {
        setImpactCount((c) => c + 1)
      }, 410)

      reactionTimerRef.current = window.setTimeout(() => {
        setReaction('none')
      }, 560)
    },
    [phase, reaction, crowInteractive, showBubble, spawnFeatherBurst],
  )

  const handleReplay = useCallback(() => {
    if (reactionTimerRef.current) window.clearTimeout(reactionTimerRef.current)
    if (hopImpactTimerRef.current) window.clearTimeout(hopImpactTimerRef.current)
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current)
    if (limiterDecayTimerRef.current) window.clearTimeout(limiterDecayTimerRef.current)

    limiterTouchesRef.current = 0
    setLimiterGuardLevel(0)
    setActiveBubble(null)

    if (window.scrollY > 12) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
      window.setTimeout(() => {
        setReplayKey((k) => k + 1)
      }, 360)
    } else {
      setReplayKey((k) => k + 1)
    }
  }, [])

  return (
    <main ref={trackRef} className="relative min-h-[225vh] w-full">
      <PaperBackdrop />

      <IntroFallingFeathers replayKey={replayKey} />

      {/* Sticky full-viewport narrative stage */}
      <div className="sticky top-0 flex h-screen w-full flex-col items-center justify-center overflow-hidden px-6">
        {/* Layer A (Behind Crow): Faint crayon Corvel / le Corbeau that deepens to charcoal black on scroll */}
        <CrayonTitleBackdrop
          opacity={titleOpacity}
          subtitleOpacity={subtitleOpacity}
          color={titleColor}
          subtitleColor={subtitleColor}
          scale={titleScale}
          y={titleY}
        />

        {/* Layer B (Front): Little Crow (centered, fades softly away as user scrolls down) */}
        <motion.div
          ref={stageRef}
          style={{
            opacity: crowOpacity,
            y: crowY,
            scale: crowScale,
          }}
          className={`relative z-10 flex flex-col items-center justify-center ${
            crowInteractive ? 'pointer-events-auto' : 'pointer-events-none'
          }`}
        >
          <div className="relative flex min-h-[min(96vw,452px)] items-end justify-center sm:min-h-[min(66vw,500px)]">
            <CrowSpeechBubble bubble={activeBubble} />

            {crowVisible && (
              <CrowCharacter
                key={replayKey}
                phase={phase}
                lookOffset={lookOffset}
                reaction={reaction}
                reactionCount={reactionCount}
                limiterGuardLevel={limiterGuardLevel}
                interactive={phase === 'idle' && crowInteractive}
                onInteract={handleInteract}
              />
            )}

            {/* Landing & click-hop scattered feathers */}
            <FeatherPuffLayer bursts={bursts} />
          </div>

          {/* Charcoal smudge ground shadow directly beneath claws */}
          <div className="-mt-4 w-full">
            {crowVisible && (
              <GroundShadow
                key={replayKey}
                phase={phase}
                isHopping={reaction === 'hop'}
                impactCount={impactCount}
              />
            )}
          </div>
        </motion.div>

        {/* Understated vertical scroll hairline cue (fades in after landing, gone on scroll) */}
        {phase === 'idle' && (
          <motion.div
            style={{ opacity: scrollCueOpacity }}
            className="pointer-events-none absolute bottom-7 left-1/2 z-20 -translate-x-1/2"
            aria-hidden="true"
          >
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.35 }}
              className="flex flex-col items-center"
            >
              <motion.span
                animate={{ scaleY: [0.55, 1, 0.55], opacity: [0.25, 0.55, 0.25] }}
                transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                className="block h-8 w-px origin-top bg-[#3a342c]"
              />
            </motion.div>
          </motion.div>
        )}
      </div>

      {/* Discreet bottom-right replay button */}
      <motion.button
        type="button"
        onClick={handleReplay}
        initial={{ opacity: 0 }}
        animate={{ opacity: phase === 'idle' ? 0.62 : 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.45 }}
        className="fixed right-5 bottom-5 z-30 flex cursor-pointer items-center gap-1.5 rounded-full border border-[#3a342c]/15 bg-[#f4f0e8]/75 px-3.5 py-1.5 text-xs tracking-widest text-[#524b43] backdrop-blur-xs transition-colors hover:border-[#3a342c]/35 hover:text-[#1f1c18]"
        aria-label="重播开场动效"
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5" />
        </svg>
        <span>重播</span>
      </motion.button>
    </main>
  )
}
