import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type MutableRefObject,
  type ReactNode,
  type RefObject,
} from 'react'
import {
  AnimatePresence,
  motion,
  useIsPresent,
  useMotionValue,
  useSpring,
} from 'motion/react'
import { getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'

/** Accumulated wheel overscroll distance (px) required past a chapter edge on desktop */
const WHEEL_THRESHOLD_PX = 340
/** Accumulated touch drag distance (px) required past a chapter edge on mobile */
const TOUCH_THRESHOLD_PX = 145
/** Clamp any single wheel event so one accidental notch can never flip a chapter */
const MAX_WHEEL_STEP_PX = 128
/** Idle delay before an unfinished wheel pull springs back into the current chapter */
const WHEEL_RELEASE_DELAY_MS = 460
/** Post-transition inertia lock so trackpad momentum never double-flips */
const TRANSITION_COOLDOWN_MS = 820
/** Edge detection tolerance (px) to handle fractional DPI scaling */
const EDGE_EPSILON_PX = 2.5

export type ChapterEntryEdge = 'top' | 'bottom'
type PullSource = 'wheel' | 'touch'

export interface ChapterScrollActivity {
  chapterIndex: number
  scrollTop: number
  deltaY: number
  atTop: boolean
}

interface ChapterDeckProps {
  activeIndex: number
  direction: 1 | -1
  entryEdge: ChapterEntryEdge
  resetSignal?: number
  onChangeChapter: (nextIndex: number, edge: ChapterEntryEdge) => void
  onScrollActivity?: (activity: ChapterScrollActivity) => void
  onPullPrevActiveChange?: (active: boolean) => void
  renderChapter: (
    index: number,
    scrollContainerRef: RefObject<HTMLDivElement | null>,
  ) => ReactNode
}

const PANE_VARIANTS = {
  enter: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? 46 : -46,
  }),
  center: {
    opacity: 1,
    y: 0,
  },
  exit: (dir: 1 | -1) => ({
    opacity: 0,
    y: dir > 0 ? -42 : 42,
  }),
}

export function ChapterDeck({
  activeIndex,
  direction,
  entryEdge,
  resetSignal = 0,
  onChangeChapter,
  onScrollActivity,
  onPullPrevActiveChange,
  renderChapter,
}: ChapterDeckProps) {
  const { locale } = useLocale()
  const { navChapters, ui } = getAlbumContent(locale)
  const lastTransitionAtRef = useRef<number>(0)
  const [pullState, setPullState] = useState<{
    ratio: number
    source: PullSource
  }>({ ratio: 0, source: 'wheel' })

  const handleStep = useCallback(
    (nextIndex: number, edge: ChapterEntryEdge) => {
      if (nextIndex < 0 || nextIndex >= navChapters.length) return
      if (nextIndex === activeIndex) return
      lastTransitionAtRef.current = performance.now()
      setPullState({ ratio: 0, source: 'wheel' })
      onChangeChapter(nextIndex, edge)
    },
    [activeIndex, navChapters.length, onChangeChapter],
  )

  // Reset indicator cleanly whenever active chapter changes externally (e.g. sidebar nav)
  useEffect(() => {
    setPullState({ ratio: 0, source: 'wheel' })
  }, [activeIndex])

  // Keyboard PageDown / PageUp chapter switching (disabled while modal dialog or form input is focused)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) return
      if (document.querySelector('[role="dialog"]')) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
      if (performance.now() - lastTransitionAtRef.current < TRANSITION_COOLDOWN_MS) {
        return
      }

      if (e.key === 'PageDown' && activeIndex < navChapters.length - 1) {
        e.preventDefault()
        handleStep(activeIndex + 1, 'top')
      } else if (e.key === 'PageUp' && activeIndex > 0) {
        e.preventDefault()
        handleStep(activeIndex - 1, 'bottom')
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [activeIndex, handleStep, navChapters.length])

  const prevChapter = activeIndex > 0 ? navChapters[activeIndex - 1] : null
  const nextChapter =
    activeIndex < navChapters.length - 1 ? navChapters[activeIndex + 1] : null

  const { ratio: pullRatio, source: pullSource } = pullState
  const pullingNext = pullRatio > 0.025 && nextChapter !== null
  const pullingPrev = pullRatio < -0.025 && prevChapter !== null
  const pullMagnitude = Math.min(1, Math.abs(pullRatio))
  const nearReady = pullMagnitude >= 0.74
  const isTouchPull = pullSource === 'touch'

  useEffect(() => {
    onPullPrevActiveChange?.(pullingPrev)
  }, [onPullPrevActiveChange, pullingPrev])

  const handlePullChange = useCallback((ratio: number, source: PullSource) => {
    setPullState({ ratio, source })
  }, [])

  return (
    <div className="relative z-10 h-dvh w-full overflow-hidden">
      <AnimatePresence mode="popLayout" custom={direction} initial={false}>
        <ChapterPane
          key={activeIndex}
          chapterIndex={activeIndex}
          direction={direction}
          entryEdge={entryEdge}
          resetSignal={resetSignal}
          hasPrev={prevChapter !== null}
          hasNext={nextChapter !== null}
          lastTransitionAtRef={lastTransitionAtRef}
          onPullRatioChange={handlePullChange}
          onScrollActivity={onScrollActivity}
          onTriggerPrev={() => handleStep(activeIndex - 1, 'bottom')}
          onTriggerNext={() => handleStep(activeIndex + 1, 'top')}
          renderChapter={renderChapter}
        />
      </AnimatePresence>

      {/* Top floating wax-crayon threshold indicator (pulling upward -> previous chapter) */}
      <AnimatePresence>
        {pullingPrev && prevChapter && (
          <motion.div
            key="pull-prev-pill"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed top-[max(1rem,env(safe-area-inset-top))] left-1/2 z-40 -translate-x-1/2 select-none"
            aria-live="polite"
          >
            <div className="flex min-w-[224px] max-w-[calc(100vw-2rem)] flex-col items-center gap-1.5 border border-[#24201c]/28 bg-[#faf6ee]/95 px-4 py-2.5 shadow-[0_10px_28px_rgba(34,31,28,0.12)] backdrop-blur-xs">
              <div className="flex items-baseline gap-2">
                <span className="text-[11px] text-[#787168]" aria-hidden="true">
                  ↑
                </span>
                <span className="font-french-crayon text-[17px] leading-none text-[#221f1c]">
                  {prevChapter.roman === '0'
                    ? prevChapter.frenchTitle
                    : ui.chapterDeck.formatPageTitle(
                        prevChapter.roman,
                        prevChapter.frenchTitle,
                      )}
                </span>
              </div>

              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#24201c]/12">
                <div
                  className="h-full rounded-full transition-[background-color] duration-150"
                  style={{
                    width: `${Math.round(pullMagnitude * 100)}%`,
                    backgroundColor: nearReady ? '#9f2b2b' : '#946037',
                  }}
                />
              </div>

              <span className="text-[10.5px] tracking-[0.14em] text-[#6d655b]">
                {nearReady
                  ? ui.chapterDeck.prevNearReady
                  : isTouchPull
                    ? ui.chapterDeck.prevTouchHint
                    : ui.chapterDeck.prevWheelHint}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom floating wax-crayon threshold indicator (pulling downward -> next chapter) */}
      <AnimatePresence>
        {pullingNext && nextChapter && (
          <motion.div
            key="pull-next-pill"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="pointer-events-none fixed bottom-[calc(4.5rem+env(safe-area-inset-bottom))] left-1/2 z-40 -translate-x-1/2 select-none xl:bottom-6"
            aria-live="polite"
          >
            <div className="flex min-w-[228px] max-w-[calc(100vw-2rem)] flex-col items-center gap-1.5 border border-[#24201c]/28 bg-[#faf6ee]/95 px-4 py-2.5 shadow-[0_10px_28px_rgba(34,31,28,0.12)] backdrop-blur-xs">
              <div className="flex items-baseline gap-2">
                <span className="font-french-crayon text-[17px] leading-none text-[#221f1c]">
                  {ui.chapterDeck.formatPageTitle(
                    nextChapter.roman,
                    nextChapter.frenchTitle,
                  )}
                </span>
                <span className="text-[11px] text-[#787168]" aria-hidden="true">
                  ↓
                </span>
              </div>

              <div className="h-[3px] w-full overflow-hidden rounded-full bg-[#24201c]/12">
                <div
                  className="h-full rounded-full transition-[background-color] duration-150"
                  style={{
                    width: `${Math.round(pullMagnitude * 100)}%`,
                    backgroundColor: nearReady ? '#9f2b2b' : '#946037',
                  }}
                />
              </div>

              <span className="text-[10.5px] tracking-[0.14em] text-[#6d655b]">
                {nearReady
                  ? ui.chapterDeck.nextNearReady
                  : isTouchPull
                    ? ui.chapterDeck.nextTouchHint
                    : ui.chapterDeck.nextWheelHint}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

interface ChapterPaneProps {
  chapterIndex: number
  direction: 1 | -1
  entryEdge: ChapterEntryEdge
  resetSignal: number
  hasPrev: boolean
  hasNext: boolean
  lastTransitionAtRef: MutableRefObject<number>
  onPullRatioChange: (ratio: number, source: PullSource) => void
  onScrollActivity?: (activity: ChapterScrollActivity) => void
  onTriggerPrev: () => void
  onTriggerNext: () => void
  renderChapter: (
    index: number,
    scrollContainerRef: RefObject<HTMLDivElement | null>,
  ) => ReactNode
}

function ChapterPane({
  chapterIndex,
  direction,
  entryEdge,
  resetSignal,
  hasPrev,
  hasNext,
  lastTransitionAtRef,
  onPullRatioChange,
  onScrollActivity,
  onTriggerPrev,
  onTriggerNext,
  renderChapter,
}: ChapterPaneProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null)
  const lastScrollTopRef = useRef(0)
  const pullRef = useRef(0)
  const releaseTimerRef = useRef<number | null>(null)
  const touchLastYRef = useRef<number | null>(null)
  const isPresent = useIsPresent()

  // Subtle physical rubber-band resistance while pulling against a chapter boundary
  const rawRubberY = useMotionValue(0)
  const rubberY = useSpring(rawRubberY, {
    stiffness: 280,
    damping: 28,
    mass: 0.45,
  })

  // Position scroll cleanly at top or bottom before first paint when entering a chapter
  useLayoutEffect(() => {
    const el = scrollRef.current
    if (!el) return
    if (entryEdge === 'bottom') {
      el.scrollTop = Math.max(0, el.scrollHeight - el.clientHeight)
    } else {
      el.scrollTop = 0
    }
    lastScrollTopRef.current = el.scrollTop
  }, [chapterIndex, entryEdge])

  // Notify parent of scroll direction & position inside this chapter (drives auto-hiding top bar)
  useEffect(() => {
    if (!isPresent || !onScrollActivity) return
    const el = scrollRef.current
    if (!el) return

    const handleScroll = () => {
      const currentTop = el.scrollTop
      const deltaY = currentTop - lastScrollTopRef.current
      lastScrollTopRef.current = currentTop
      if (Math.abs(deltaY) < 0.5) return
      onScrollActivity({
        chapterIndex,
        scrollTop: currentTop,
        deltaY,
        atTop: currentTop <= EDGE_EPSILON_PX,
      })
    }

    el.addEventListener('scroll', handleScroll, { passive: true })
    return () => el.removeEventListener('scroll', handleScroll)
  }, [chapterIndex, isPresent, onScrollActivity])

  // Smoothly scroll back to top if the active chapter is explicitly re-selected from nav
  useEffect(() => {
    if (resetSignal === 0) return
    scrollRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }, [resetSignal])

  const resetPull = useCallback(() => {
    pullRef.current = 0
    rawRubberY.set(0)
    onPullRatioChange(0, 'wheel')
  }, [onPullRatioChange, rawRubberY])

  useEffect(() => {
    if (!isPresent) return
    const el = scrollRef.current
    if (!el) return

    const clearReleaseTimer = () => {
      if (releaseTimerRef.current !== null) {
        window.clearTimeout(releaseTimerRef.current)
        releaseTimerRef.current = null
      }
    }

    const scheduleRelease = () => {
      clearReleaseTimer()
      releaseTimerRef.current = window.setTimeout(() => {
        resetPull()
      }, WHEEL_RELEASE_DELAY_MS)
    }

    const applyPullDelta = (delta: number, isTouch: boolean) => {
      const nextPull = pullRef.current + delta
      const threshold = isTouch ? TOUCH_THRESHOLD_PX : WHEEL_THRESHOLD_PX
      const source: PullSource = isTouch ? 'touch' : 'wheel'

      // Clamp direction so reversing gently unwinds tension back to 0 without overshooting
      if (pullRef.current > 0 && nextPull <= 0) {
        clearReleaseTimer()
        resetPull()
        return
      }
      if (pullRef.current < 0 && nextPull >= 0) {
        clearReleaseTimer()
        resetPull()
        return
      }

      pullRef.current = nextPull
      const ratio = Math.max(-1, Math.min(1, nextPull / threshold))
      rawRubberY.set(-ratio * 24)
      onPullRatioChange(ratio, source)

      if (nextPull >= threshold && hasNext) {
        clearReleaseTimer()
        resetPull()
        onTriggerNext()
        return
      }
      if (nextPull <= -threshold && hasPrev) {
        clearReleaseTimer()
        resetPull()
        onTriggerPrev()
        return
      }

      if (!isTouch) {
        scheduleRelease()
      }
    }

    const handleWheel = (e: WheelEvent) => {
      if (e.ctrlKey) return
      if (e.target instanceof Element && e.target.closest('[role="dialog"]')) {
        return
      }

      // Absorb residual wheel/trackpad momentum right after a chapter transition
      if (
        performance.now() - lastTransitionAtRef.current <
        TRANSITION_COOLDOWN_MS
      ) {
        e.preventDefault()
        return
      }

      const rawDelta =
        e.deltaMode === 1
          ? e.deltaY * 28
          : e.deltaMode === 2
            ? e.deltaY * window.innerHeight * 0.8
            : e.deltaY

      if (Math.abs(rawDelta) < 0.5) return
      const step = Math.max(
        -MAX_WHEEL_STEP_PX,
        Math.min(MAX_WHEEL_STEP_PX, rawDelta),
      )

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight)
      const atTop = el.scrollTop <= EDGE_EPSILON_PX
      const atBottom = el.scrollTop >= maxScroll - EDGE_EPSILON_PX

      if (pullRef.current > 0) {
        e.preventDefault()
        applyPullDelta(step, false)
        return
      }
      if (pullRef.current < 0) {
        e.preventDefault()
        applyPullDelta(step, false)
        return
      }

      if (step > 0 && atBottom && hasNext) {
        e.preventDefault()
        applyPullDelta(step, false)
      } else if (step < 0 && atTop && hasPrev) {
        e.preventDefault()
        applyPullDelta(step, false)
      }
    }

    const handleTouchStart = (e: TouchEvent) => {
      if (e.touches.length !== 1) return
      if (e.target instanceof Element && e.target.closest('[role="dialog"]')) {
        touchLastYRef.current = null
        return
      }
      touchLastYRef.current = e.touches[0].clientY
    }

    const handleTouchMove = (e: TouchEvent) => {
      if (touchLastYRef.current === null || e.touches.length !== 1) return
      if (
        performance.now() - lastTransitionAtRef.current <
        TRANSITION_COOLDOWN_MS
      ) {
        return
      }

      const currentY = e.touches[0].clientY
      const dy = touchLastYRef.current - currentY
      touchLastYRef.current = currentY

      const maxScroll = Math.max(0, el.scrollHeight - el.clientHeight)
      const atTop = el.scrollTop <= EDGE_EPSILON_PX
      const atBottom = el.scrollTop >= maxScroll - EDGE_EPSILON_PX

      const weightedDelta = dy * 1.15

      if (pullRef.current > 0 || pullRef.current < 0) {
        e.preventDefault()
        applyPullDelta(weightedDelta, true)
        return
      }

      if (dy > 0 && atBottom && hasNext) {
        e.preventDefault()
        applyPullDelta(weightedDelta, true)
      } else if (dy < 0 && atTop && hasPrev) {
        e.preventDefault()
        applyPullDelta(weightedDelta, true)
      }
    }

    const handleTouchEnd = () => {
      touchLastYRef.current = null
      if (pullRef.current !== 0) {
        resetPull()
      }
    }

    el.addEventListener('wheel', handleWheel, { passive: false })
    el.addEventListener('touchstart', handleTouchStart, { passive: true })
    el.addEventListener('touchmove', handleTouchMove, { passive: false })
    el.addEventListener('touchend', handleTouchEnd, { passive: true })
    el.addEventListener('touchcancel', handleTouchEnd, { passive: true })

    return () => {
      clearReleaseTimer()
      el.removeEventListener('wheel', handleWheel)
      el.removeEventListener('touchstart', handleTouchStart)
      el.removeEventListener('touchmove', handleTouchMove)
      el.removeEventListener('touchend', handleTouchEnd)
      el.removeEventListener('touchcancel', handleTouchEnd)
    }
  }, [
    hasNext,
    hasPrev,
    isPresent,
    lastTransitionAtRef,
    onPullRatioChange,
    onTriggerNext,
    onTriggerPrev,
    rawRubberY,
    resetPull,
  ])

  const isCover = chapterIndex === 0

  return (
    <motion.div
      custom={direction}
      variants={PANE_VARIANTS}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{ duration: 0.48, ease: [0.22, 1, 0.36, 1] }}
      className={`absolute inset-0 h-full w-full ${
        isPresent ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <div
        ref={scrollRef}
        className="bd-chapter-scroll relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-none"
      >
        <motion.div
          style={{ y: rubberY }}
          className={
            isCover
              ? 'relative w-full'
              : 'relative flex min-h-full w-full flex-col justify-center pb-[calc(5.25rem+env(safe-area-inset-bottom))] xl:pb-12'
          }
        >
          <div className="w-full">
            {renderChapter(chapterIndex, scrollRef)}
          </div>
        </motion.div>
      </div>
    </motion.div>
  )
}
