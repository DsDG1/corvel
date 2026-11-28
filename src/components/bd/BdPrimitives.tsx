import { useState, type ReactNode } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'

export type PanelWash = 'cream' | 'parchment' | 'mist' | 'warm' | 'night'
export type PlancheWidth = 'narrow' | 'medium' | 'standard' | 'wide'

const WIDTH_CLASS_MAP: Record<PlancheWidth, string> = {
  narrow: 'max-w-[680px]',
  medium: 'max-w-[860px]',
  standard: 'max-w-[1040px]',
  wide: 'max-w-[1160px]',
}

export interface PlancheNavAction {
  label: string
  onNavigate: () => void
}

interface BdPlancheProps {
  id: string
  roman: string
  folio: string
  frenchTitle: string
  chineseTitle: string
  width?: PlancheWidth
  prevChapter?: PlancheNavAction
  nextChapter?: PlancheNavAction
  children: ReactNode
  className?: string
}

export function BdPlanche({
  id,
  roman,
  folio,
  frenchTitle,
  chineseTitle,
  width = 'standard',
  prevChapter,
  nextChapter,
  children,
  className = '',
}: BdPlancheProps) {
  const { locale } = useLocale()
  const { albumMeta, ui } = getAlbumContent(locale)
  const pageLabel = ui.planche.formatPageLabel(roman)

  return (
    <section
      id={id}
      className={`relative mx-auto w-full scroll-mt-12 px-4 pt-6 pb-8 sm:px-8 sm:py-16 ${WIDTH_CLASS_MAP[width]} ${className}`}
    >
      {/* Album running header (En-tête de planche) — enters as beat 0 */}
      <motion.header
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="mb-6 sm:mb-9"
      >
        <div className="flex flex-col gap-1 sm:flex-row sm:flex-wrap sm:items-baseline sm:justify-between sm:gap-x-4 sm:gap-y-1">
          <div className="flex items-baseline justify-between gap-2 sm:contents">
            <span className="font-french-crayon-sm text-[11px] tracking-[0.14em] text-[#787168] uppercase sm:text-[11.5px]">
              {albumMeta.seriesTitle}
            </span>
            <span className="font-french-crayon text-[16px] tracking-[0.04em] text-[#946037] sm:hidden">
              {pageLabel}
            </span>
          </div>
          <div className="flex items-baseline gap-2 sm:gap-2.5">
            <span className="hidden font-french-crayon text-[19px] tracking-[0.04em] text-[#946037] sm:inline">
              {pageLabel}
            </span>
            <span className="hidden text-[#787168]/45 sm:inline" aria-hidden="true">
              /
            </span>
            <h2 className="m-0 flex flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
              <span className="font-french-crayon text-[22px] leading-none font-normal tracking-[0.03em] text-[#221f1c] sm:text-[27px]">
                {frenchTitle}
              </span>
              <span className="text-xs font-normal tracking-[0.16em] text-[#6d655b]">
                {chineseTitle}
              </span>
            </h2>
          </div>
        </div>
        <HandRule className="mt-2 text-[#2c2722]/26 sm:mt-2.5" />
      </motion.header>

      {/* Panel grid body */}
      <div className="relative">{children}</div>

      {/* Bottom album folio number with subtle prev/next chapter turn buttons */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6, delay: 0.15 }}
        className="mt-9 flex items-center justify-between gap-3 text-[#787168] select-none sm:mt-12"
      >
        <div className="flex flex-1 justify-start">
          {prevChapter && (
            <button
              type="button"
              onClick={prevChapter.onNavigate}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#24201c]/18 bg-[#faf6ee]/75 px-2.5 py-1 text-[11.5px] tracking-[0.08em] text-[#5c544a] transition-colors hover:border-[#946037]/50 hover:text-[#1e1b18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/45 sm:border-transparent sm:bg-transparent sm:px-1.5"
            >
              <span aria-hidden="true">←</span>
              <span>{prevChapter.label}</span>
            </button>
          )}
        </div>

        <div className="flex shrink-0 items-center gap-3 sm:gap-4" aria-hidden="true">
          <span className="hidden h-px w-8 bg-[#2c2722]/16 sm:inline-block sm:w-10" />
          <span className="font-french-crayon-sm text-sm tracking-[0.2em] text-[#6d655b]">
            — {folio} —
          </span>
          <span className="hidden h-px w-8 bg-[#2c2722]/16 sm:inline-block sm:w-10" />
        </div>

        <div className="flex flex-1 justify-end">
          {nextChapter && (
            <button
              type="button"
              onClick={nextChapter.onNavigate}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 border border-[#24201c]/24 bg-[#faf6ee]/85 px-2.5 py-1 text-[11.5px] tracking-[0.08em] text-[#3a342c] transition-colors hover:border-[#946037]/60 hover:text-[#1e1b18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/45 sm:border-transparent sm:bg-transparent sm:px-1.5"
            >
              <span>{nextChapter.label}</span>
              <span aria-hidden="true">→</span>
            </button>
          )}
        </div>
      </motion.footer>
    </section>
  )
}

export function HandRule({ className = '' }: { className?: string }) {
  return (
    <svg
      className={`block h-[6px] w-full overflow-visible ${className}`}
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <line
        x1="0"
        y1="3"
        x2="100%"
        y2="3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
        className="bd-svg-ink-filter"
      />
    </svg>
  )
}

interface ComicPanelProps {
  wash?: PanelWash
  interactive?: boolean
  onClick?: () => void
  className?: string
  contentClassName?: string
  borderTone?: 'ink' | 'satchel' | 'crimson' | 'limiter' | 'night'
  /** Staggered reading beat index (0, 1, 2, 3...) for left->right->down comic reveal */
  beat?: number
  /** Disable scroll reveal animation (e.g. inside modals) */
  immediate?: boolean
  children: ReactNode
}

const WASH_CLASS_MAP: Record<PanelWash, string> = {
  cream: 'bd-wash-cream text-[#221f1c]',
  parchment: 'bd-wash-parchment text-[#221f1c]',
  mist: 'bd-wash-mist text-[#221f1c]',
  warm: 'bd-wash-warm text-[#221f1c]',
  night: 'bd-wash-night text-[#efe9de]',
}

const BORDER_STROKE_MAP = {
  ink: '#24201c',
  satchel: '#7d502c',
  crimson: '#8a2626',
  limiter: '#5847a8',
  night: '#ded6c6',
}

export function ComicPanel({
  wash = 'cream',
  interactive = false,
  onClick,
  className = '',
  contentClassName = 'p-5 sm:p-6',
  borderTone,
  beat = 0,
  immediate = false,
  children,
}: ComicPanelProps) {
  const resolvedTone = borderTone ?? (wash === 'night' ? 'night' : 'ink')
  const strokeColor = BORDER_STROKE_MAP[resolvedTone]

  const motionProps = immediate
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.12 as const },
        transition: {
          duration: 0.62,
          delay: Math.min(beat * 0.11, 0.36),
          ease: [0.22, 1, 0.36, 1] as const,
        },
      }

  return (
    <motion.div
      {...motionProps}
      onClick={onClick}
      role={interactive ? 'button' : undefined}
      tabIndex={interactive ? 0 : undefined}
      onKeyDown={
        interactive && onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onClick()
              }
            }
          : undefined
      }
      className={`group relative overflow-visible transition-transform duration-300 ease-out ${
        WASH_CLASS_MAP[wash]
      } ${
        interactive
          ? 'cursor-pointer hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 focus-visible:ring-offset-4 focus-visible:ring-offset-[#f4f0e8]'
          : ''
      } ${className}`}
      style={{
        boxShadow:
          wash === 'night'
            ? '0 14px 36px rgba(20, 18, 15, 0.24)'
            : '0 4px 18px rgba(38, 34, 29, 0.045)',
      }}
    >
      {/* Hand-inked charcoal comic frame (scales crisply in CSS px without aspect distortion) */}
      <svg
        className="pointer-events-none absolute inset-[0.5px] z-20 h-[calc(100%-1px)] w-[calc(100%-1px)] overflow-visible"
        aria-hidden="true"
      >
        {/* Subtle dry-ink understroke */}
        <rect
          x="1.5"
          y="1.5"
          width="100%"
          height="100%"
          rx="1.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth="0.9"
          strokeOpacity={wash === 'night' ? '0.2' : '0.16'}
          className="bd-svg-ink-filter"
        />
        {/* Primary hand-drawn ink border */}
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="1.5"
          fill="none"
          stroke={strokeColor}
          strokeWidth={interactive ? '2' : '1.75'}
          strokeOpacity={wash === 'night' ? '0.68' : '0.84'}
          className="bd-svg-ink-filter"
        />
      </svg>

      {/* Inner panel content */}
      <div className={`relative z-10 h-full ${contentClassName}`}>{children}</div>
    </motion.div>
  )
}

interface RecitatifProps {
  children: ReactNode
  className?: string
  tone?: 'parchment' | 'cream' | 'night'
  /** Classic BD 'à cheval' narration box straddling a panel's top frame */
  riding?: boolean
}

/**
 * Classic Franco-Belgian BD narration box (Récitatif)
 */
export function Recitatif({
  children,
  className = '',
  tone = 'parchment',
  riding = false,
}: RecitatifProps) {
  const toneClass =
    tone === 'night'
      ? 'border-[#e6dece]/40 bg-[#282420] text-[#ebe4d6]'
      : tone === 'cream'
        ? 'border-[#25211d]/60 bg-[#fbf7ef] text-[#2d2823]'
        : 'border-[#25211d]/68 bg-[#efe5cf] text-[#2b2620]'

  return (
    <div
      className={`inline-block border px-3 py-1.5 text-[12.5px] leading-relaxed tracking-[0.03em] shadow-[2px_2px_0_rgba(34,31,28,0.09)] sm:text-[13px] ${
        riding ? 'absolute -top-3.5 left-4 z-30 sm:left-5' : 'relative'
      } ${toneClass} ${className}`}
    >
      {children}
    </div>
  )
}

interface BdSpeechBubbleProps {
  text: string
  tail?: 'left' | 'right' | 'bottom' | 'bottom-then-left' | 'bottom-then-right'
  className?: string
  muted?: boolean
}

/**
 * Hand-drawn BD phylactère (speech bubble) for Corvel's quiet comments
 */
export function BdSpeechBubble({
  text,
  tail = 'left',
  className = '',
  muted = false,
}: BdSpeechBubbleProps) {
  return (
    <div
      className={`relative inline-block rounded-[18px] border border-[#24201c]/55 bg-[#fbf8f1] px-3.5 py-2 text-[12.5px] leading-relaxed tracking-[0.04em] shadow-[0_4px_14px_rgba(38,35,32,0.05)] ${
        muted ? 'text-[#6d655b] italic' : 'text-[#24201c]'
      } ${className}`}
    >
      <p className="m-0">{text}</p>
      {tail === 'left' && (
        <span
          aria-hidden="true"
          className="absolute top-1/2 -left-1.5 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-l border-[#24201c]/55 bg-[#fbf8f1]"
        />
      )}
      {tail === 'right' && (
        <span
          aria-hidden="true"
          className="absolute top-1/2 -right-1.5 h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-t border-r border-[#24201c]/55 bg-[#fbf8f1]"
        />
      )}
      {tail === 'bottom' && (
        <span
          aria-hidden="true"
          className="absolute -bottom-1.5 left-6 h-2.5 w-2.5 rotate-45 border-r border-b border-[#24201c]/55 bg-[#fbf8f1]"
        />
      )}
      {tail === 'bottom-then-left' && (
        <>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 left-7 h-2.5 w-2.5 rotate-45 border-r border-b border-[#24201c]/55 bg-[#fbf8f1] sm:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -left-1.5 hidden h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-b border-l border-[#24201c]/55 bg-[#fbf8f1] sm:block"
          />
        </>
      )}
      {tail === 'bottom-then-right' && (
        <>
          <span
            aria-hidden="true"
            className="absolute -bottom-1.5 right-7 h-2.5 w-2.5 rotate-45 border-r border-b border-[#24201c]/55 bg-[#fbf8f1] sm:hidden"
          />
          <span
            aria-hidden="true"
            className="absolute top-1/2 -right-1.5 hidden h-2.5 w-2.5 -translate-y-1/2 rotate-45 border-t border-r border-[#24201c]/55 bg-[#fbf8f1] sm:block"
          />
        </>
      )}
    </div>
  )
}

interface CollectibleFeatherProps {
  id: string
  collected: boolean
  onCollect: (id: string) => void
  className?: string
  rotate?: number
  label?: string
}

/**
 * A small fallen wax-crayon crow feather tucked into a planche margin.
 * Clicking picks it up with a soft French BD onomatopoeia ("frou-frou").
 */
export function CollectibleFeather({
  id,
  collected,
  onCollect,
  className = '',
  rotate = -18,
  label,
}: CollectibleFeatherProps) {
  const { locale } = useLocale()
  const { ui } = getAlbumContent(locale)
  const resolvedLabel = label ?? ui.planche.defaultFeatherLabel
  const [justPicked, setJustPicked] = useState(false)

  const handleClick = () => {
    if (collected) return
    setJustPicked(true)
    onCollect(id)
    window.setTimeout(() => setJustPicked(false), 1250)
  }

  return (
    <div className={`relative inline-flex items-center justify-center ${className}`}>
      <AnimatePresence>
        {!collected && (
          <motion.button
            type="button"
            onClick={handleClick}
            aria-label={resolvedLabel}
            title={ui.planche.featherTitle}
            initial={{ opacity: 0.85, rotate }}
            whileHover={{
              rotate: [rotate, rotate - 10, rotate + 8, rotate],
              scale: 1.12,
              opacity: 1,
            }}
            exit={{
              y: -26,
              x: 10,
              rotate: rotate + 35,
              opacity: 0,
              scale: 0.72,
            }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="cursor-pointer rounded-full p-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/55"
          >
            <svg
              width="34"
              height="32"
              viewBox="0 0 60 56"
              fill="none"
              className="overflow-visible drop-shadow-[0_2px_4px_rgba(34,31,28,0.14)]"
            >
              <g filter="url(#crayon-feather-edge)">
                <path
                  d="M6 46 C14 34, 24 20, 44 7 C49 4, 55 5, 53 11 C46 21, 41 27, 34 33 L37 31 C29 40, 19 45, 9 48 Z"
                  fill="#1d1a17"
                />
                <path
                  d="M5 49 C18 37, 32 23, 50 9"
                  stroke="#e8e4dc"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                  strokeOpacity="0.48"
                />
                <path
                  d="M24 26 L28 24 M34 19 L39 17 M18 35 L22 33"
                  stroke="#f3efe7"
                  strokeWidth="1.4"
                  strokeLinecap="round"
                  strokeOpacity="0.56"
                />
              </g>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* French comic sound-effect pop when collected */}
      <AnimatePresence>
        {justPicked && (
          <motion.span
            initial={{ opacity: 0, y: 4, scale: 0.9, rotate: -6 }}
            animate={{ opacity: [0, 1, 0.9, 0], y: -26, scale: 1.04, rotate: -2 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
            className="pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2 font-french-crayon text-lg whitespace-nowrap tracking-[0.04em] text-[#946037]"
          >
            {ui.planche.featherSfx}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  )
}
