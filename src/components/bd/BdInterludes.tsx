import { useRef, type RefObject } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'
import { BdSpeechBubble } from './BdPrimitives'

function CrowFootprint({
  rotate,
  delay,
  offsetX,
}: {
  rotate: number
  delay: number
  offsetX: number
}) {
  return (
    <motion.svg
      width="22"
      height="24"
      viewBox="0 0 28 30"
      fill="none"
      initial={{ opacity: 0, scale: 0.72 }}
      whileInView={{ opacity: 0.42, scale: 1 }}
      viewport={{ once: true, amount: 0.8 }}
      transition={{ duration: 0.48, delay, ease: [0.22, 1, 0.36, 1] }}
      style={{ transform: `translateX(${offsetX}px) rotate(${rotate}deg)` }}
      aria-hidden="true"
    >
      <g
        stroke="#2a2520"
        strokeWidth="2.1"
        strokeLinecap="round"
        className="bd-svg-crayon-filter"
      >
        <path d="M14 14 L14 25" />
        <path d="M14 14 L6 22" />
        <path d="M14 14 L22 22" />
        <path d="M14 14 L14 7" strokeWidth="1.7" />
      </g>
    </motion.svg>
  )
}

/**
 * Silent endpaper breath (Page de garde) bridging Cover -> Planche I
 */
export function EndpaperInterlude() {
  return (
    <div
      className="relative mx-auto flex max-w-[680px] flex-col items-center px-6 pt-6 pb-0 text-center sm:pt-10"
      aria-hidden="true"
    >
      <motion.span
        initial={{ scaleY: 0, opacity: 0 }}
        whileInView={{ scaleY: 1, opacity: 0.24 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="block h-10 w-px origin-top bg-[#24201c]"
      />

      <div className="my-3 flex flex-col items-center gap-2.5">
        <CrowFootprint rotate={-10} offsetX={-10} delay={0.12} />
        <CrowFootprint rotate={12} offsetX={11} delay={0.28} />
        <CrowFootprint rotate={-7} offsetX={-8} delay={0.44} />
      </div>
    </div>
  )
}

/**
 * Silent beat introducing Planche III (Satchel)
 */
export function MidAlbumInterlude({
  satchelTouches,
  scrollContainerRef,
}: {
  satchelTouches: number
  scrollContainerRef?: RefObject<HTMLDivElement | null>
}) {
  const { locale } = useLocale()
  const { ui } = getAlbumContent(locale)
  const ref = useRef<HTMLDivElement | null>(null)
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: ref,
    offset: ['start end', 'end start'],
  })

  const driftX = useTransform(scrollYProgress, [0, 1], [-18, 18])
  const featherRotate = useTransform(scrollYProgress, [0, 1], [-14, 14])

  const asideText =
    satchelTouches > 0 ? ui.interludes.satchelTouched : ui.interludes.satchelDefault

  return (
    <div
      ref={ref}
      className="relative mx-auto flex max-w-[920px] flex-col items-center justify-center px-6 pt-6 pb-0 sm:pt-10"
    >
      <div className="flex w-full items-center gap-4 sm:gap-6">
        <span className="h-px flex-1 border-t border-dashed border-[#24201c]/20" />

        <motion.div
          style={{ x: driftX }}
          className="flex items-center gap-3"
        >
          <motion.svg
            style={{ rotate: featherRotate }}
            width="28"
            height="24"
            viewBox="0 0 60 56"
            fill="none"
            className="shrink-0 opacity-75"
            aria-hidden="true"
          >
            <g filter="url(#crayon-feather-edge)">
              <path
                d="M6 46 C14 34, 24 20, 44 7 C49 4, 55 5, 53 11 C46 21, 41 27, 34 33 L37 31 C29 40, 19 45, 9 48 Z"
                fill="#24201c"
              />
            </g>
          </motion.svg>

          <BdSpeechBubble text={asideText} tail="left" muted />
        </motion.div>

        <span className="h-px flex-1 border-t border-dashed border-[#24201c]/20" />
      </div>
    </div>
  )
}
