import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { FEATHER_COUNT, getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'

const AUTO_DISMISS_MS = 6500

interface FeatherAchievementToastProps {
  visible: boolean
  canJumpToEpilogue: boolean
  onDismiss: () => void
  onViewEpilogue: () => void
}

const SPARKLES = [
  { x: -16, y: -16, delay: 0.14, size: 7, color: '#9f2b2b' },
  { x: 18, y: -15, delay: 0.2, size: 6, color: '#b88456' },
  { x: -18, y: 12, delay: 0.24, size: 5, color: '#946037' },
  { x: 17, y: 14, delay: 0.18, size: 6, color: '#9f2b2b' },
]

export function FeatherAchievementToast({
  visible,
  canJumpToEpilogue,
  onDismiss,
  onViewEpilogue,
}: FeatherAchievementToastProps) {
  const { locale } = useLocale()
  const { ui } = getAlbumContent(locale)
  const [hovered, setHovered] = useState(false)
  const remainingRef = useRef(AUTO_DISMISS_MS)
  const startedAtRef = useRef<number>(0)

  // Reset countdown whenever the toast becomes visible
  useEffect(() => {
    if (visible) {
      remainingRef.current = AUTO_DISMISS_MS
      setHovered(false)
    }
  }, [visible])

  // Auto-dismiss timer with smooth pause-on-hover
  useEffect(() => {
    if (!visible || hovered) return

    startedAtRef.current = performance.now()
    const timer = window.setTimeout(() => {
      onDismiss()
    }, remainingRef.current)

    return () => {
      window.clearTimeout(timer)
      const elapsed = performance.now() - startedAtRef.current
      remainingRef.current = Math.max(0, remainingRef.current - elapsed)
    }
  }, [visible, hovered, onDismiss])

  return (
    <AnimatePresence>
      {visible && (
        <motion.aside
          key="feather-achievement-bubble"
          role="status"
          aria-live="polite"
          aria-label={ui.achievement.ariaLabel}
          initial={{ opacity: 0, x: 36, y: 16, scale: 0.9 }}
          animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
          exit={{ opacity: 0, x: 24, y: 10, scale: 0.94 }}
          transition={{
            type: 'spring',
            stiffness: 340,
            damping: 24,
            mass: 0.78,
          }}
          onMouseEnter={() => setHovered(true)}
          onMouseLeave={() => setHovered(false)}
          className="fixed right-4 bottom-[calc(4.75rem+env(safe-area-inset-bottom))] z-50 w-[min(332px,calc(100vw-2rem))] select-none xl:right-6 xl:bottom-6"
        >
          <div className="relative overflow-hidden rounded-[22px] border-[1.5px] border-[#24201c]/75 bg-[#fbf7ef]/96 px-4 pt-3.5 pb-4 shadow-[0_16px_38px_rgba(34,31,28,0.18),0_2px_0_rgba(34,31,28,0.12)] backdrop-blur-sm">
            {/* Warm parchment wash */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_85%_85%_at_12%_15%,rgba(255,253,248,0.9),transparent_65%),radial-gradient(ellipse_75%_80%_at_92%_92%,rgba(148,96,55,0.14),transparent_65%)]"
            />

            {/* Game-style unlock shimmer sweep */}
            <motion.div
              aria-hidden="true"
              initial={{ x: '-130%' }}
              animate={{ x: '240%' }}
              transition={{ duration: 0.95, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute inset-y-0 left-0 w-1/2 -skew-x-18 bg-gradient-to-r from-transparent via-[#fffdf7]/75 to-transparent"
            />

            {/* Dismiss button */}
            <button
              type="button"
              onClick={onDismiss}
              aria-label={ui.achievement.dismissAriaLabel}
              className="absolute top-2.5 right-2.5 z-20 flex h-6 w-6 cursor-pointer items-center justify-center rounded-full text-xs text-[#787168] transition-colors hover:bg-[#24201c]/8 hover:text-[#221f1c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50"
            >
              ×
            </button>

            <div className="relative z-10 flex items-center gap-3.5 pr-4">
              {/* Left Feather Medallion Badge */}
              <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
                {/* Tiny celebratory crayon sparkles */}
                {SPARKLES.map((sp, i) => (
                  <motion.span
                    key={i}
                    aria-hidden="true"
                    initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                    animate={{
                      opacity: [0, 1, 0],
                      scale: [0.3, 1.15, 0.4],
                      x: sp.x,
                      y: sp.y,
                    }}
                    transition={{
                      duration: 0.85,
                      delay: sp.delay,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    style={{
                      width: sp.size,
                      height: sp.size,
                      color: sp.color,
                    }}
                    className="pointer-events-none absolute flex items-center justify-center text-[10px] leading-none"
                  >
                    ✦
                  </motion.span>
                ))}

                {/* Expanding ring pulse */}
                <motion.span
                  aria-hidden="true"
                  initial={{ opacity: 0.7, scale: 0.78 }}
                  animate={{ opacity: 0, scale: 1.48 }}
                  transition={{ duration: 0.85, delay: 0.1, ease: 'easeOut' }}
                  className="pointer-events-none absolute inset-0 rounded-full border border-[#9f2b2b]/65"
                />

                {/* Seal medallion */}
                <motion.div
                  initial={{ scale: 0.65, rotate: -18 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    type: 'spring',
                    stiffness: 380,
                    damping: 18,
                    delay: 0.06,
                  }}
                  className="relative flex h-11 w-11 items-center justify-center rounded-full border border-[#946037]/65 bg-[#221f1c] shadow-[0_4px_12px_rgba(34,31,28,0.22)] ring-2 ring-[#9f2b2b]/28 ring-offset-2 ring-offset-[#fbf7ef]"
                >
                  <svg
                    width="24"
                    height="22"
                    viewBox="0 0 60 56"
                    fill="none"
                    aria-hidden="true"
                    className="overflow-visible"
                  >
                    <path
                      d="M6 46 C14 34, 24 20, 44 7 C49 4, 55 5, 53 11 C46 21, 41 27, 34 33 L37 31 C29 40, 19 45, 9 48 Z"
                      fill="#f6efe2"
                    />
                    <path
                      d="M5 49 C18 37, 32 23, 50 9"
                      stroke="#946037"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                  </svg>
                  <span
                    aria-hidden="true"
                    className="absolute -right-0.5 -bottom-0.5 flex h-4 w-4 items-center justify-center rounded-full border border-[#fbf7ef] bg-[#9f2b2b] text-[9px] leading-none text-[#fbf7ef]"
                  >
                    ✓
                  </span>
                </motion.div>
              </div>

              {/* Right Achievement Copy */}
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="inline-flex items-center gap-1 text-[10.5px] font-medium tracking-[0.14em] text-[#9f2b2b]">
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#9f2b2b]"
                    />
                    {ui.achievement.badge}
                  </span>
                  <span
                    aria-hidden="true"
                    className="text-[10px] text-[#787168]/50"
                  >
                    ·
                  </span>
                  <span className="font-french-crayon-sm text-[11px] tracking-[0.06em] text-[#946037]">
                    {ui.achievement.sfx}
                  </span>
                  <span className="ml-auto font-mono-bd text-[10px] tracking-[0.12em] text-[#787168]">
                    {FEATHER_COUNT}/{FEATHER_COUNT}
                  </span>
                </div>

                <div className="mt-0.5 font-french-crayon text-[20px] leading-tight tracking-[0.03em] text-[#221f1c]">
                  {ui.achievement.title}
                </div>

                <div className="mt-1 flex flex-wrap items-center justify-between gap-x-2 gap-y-0.5 text-[11.5px] text-[#5c544a]">
                  <span>{ui.achievement.description}</span>
                  {canJumpToEpilogue && (
                    <button
                      type="button"
                      onClick={() => {
                        onViewEpilogue()
                        onDismiss()
                      }}
                      className="cursor-pointer font-medium tracking-[0.06em] text-[#946037] underline decoration-[#946037]/40 underline-offset-3 transition-colors hover:text-[#9f2b2b] hover:decoration-[#9f2b2b]/60"
                    >
                      {ui.achievement.viewButton}
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Subtle auto-dismiss progress bar along the bottom edge */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2.5px] bg-[#24201c]/8"
            >
              <div
                className="bd-achievement-progress h-full origin-left bg-gradient-to-r from-[#946037] to-[#9f2b2b]"
                style={{
                  animationDuration: `${AUTO_DISMISS_MS}ms`,
                  animationPlayState: hovered ? 'paused' : 'running',
                }}
              />
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  )
}
