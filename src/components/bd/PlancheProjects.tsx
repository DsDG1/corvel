import { useEffect, useRef, useState, type RefObject } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useScroll, useTransform } from 'motion/react'
import { getAlbumContent, type ProjectCase } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'
import crowP2Peek from '../../assets/crow-poses/crow-p2-peek.webp'
import {
  BdPlanche,
  CollectibleFeather,
  ComicPanel,
  HandRule,
  type PlancheNavAction,
} from './BdPrimitives'
import { ProjectVignette } from './ProjectVignettes'

interface PlancheProjectsProps {
  scrollContainerRef?: RefObject<HTMLDivElement | null>
  featherCollected: boolean
  onCollectFeather: (id: string) => void
  onNavigateChapter?: (index: number) => void
  prevChapter?: PlancheNavAction
  nextChapter?: PlancheNavAction
}

const ACCENT_DOT: Record<ProjectCase['accent'], string> = {
  satchel: 'bg-[#946037]',
  crimson: 'bg-[#9f2b2b]',
  limiter: 'bg-[#6c58c9]',
  ink: 'bg-[#221f1c]',
}

const ACCENT_TEXT: Record<ProjectCase['accent'], string> = {
  satchel: 'text-[#946037]',
  crimson: 'text-[#9f2b2b]',
  limiter: 'text-[#6c58c9]',
  ink: 'text-[#3a342c]',
}

export function PlancheProjects({
  scrollContainerRef,
  featherCollected,
  onCollectFeather,
  onNavigateChapter,
  prevChapter,
  nextChapter,
}: PlancheProjectsProps) {
  const { locale } = useLocale()
  const { projects, ui } = getAlbumContent(locale)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const heroArtRef = useRef<HTMLDivElement | null>(null)

  const selected =
    selectedId !== null
      ? (projects.find((item) => item.id === selectedId) ?? null)
      : null

  const { scrollYProgress: heroScroll } = useScroll({
    container: scrollContainerRef,
    target: heroArtRef,
    offset: ['start end', 'end start'],
  })
  const heroParallaxY = useTransform(heroScroll, [0, 1], [-10, 10])

  useEffect(() => {
    if (!selectedId) return
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedId(null)
    }
    window.addEventListener('keydown', handleKey)
    return () => window.removeEventListener('keydown', handleKey)
  }, [selectedId])

  const [leadCase, tallCase, upperRightCase, lowerRightCase] = projects

  return (
    <BdPlanche
      id="planche-2"
      roman="2"
      folio="02"
      frenchTitle={ui.projects.titleMain}
      chineseTitle={ui.projects.titleSub}
      width="wide"
      prevChapter={prevChapter}
      nextChapter={nextChapter}
    >
      {/* Static perched Corvel resting firmly on CASE 01's upper-right charcoal border */}
      <div className="pointer-events-none relative z-30 -mb-2.5 flex justify-end pr-3 select-none sm:-mb-3 sm:pr-8">
        <img
          src={crowP2Peek}
          alt={ui.projects.peekCrowAlt}
          draggable={false}
          className="block h-auto w-[86px] object-contain drop-shadow-[0_1px_1px_rgba(38,35,32,0.06)] sm:w-[122px]"
        />
      </div>

      {/* STRIP 1: Full-width Panoramic Lead Case (01) */}
      {leadCase && (
        <ComicPanel
          wash={leadCase.wash}
          interactive
          beat={0}
          onClick={() => setSelectedId(leadCase.id)}
          contentClassName="p-4 sm:p-7"
        >
          <div className="grid grid-cols-1 items-stretch gap-4 sm:gap-6 lg:grid-cols-12">
            {/* Wide panoramic hand-inked illustration with subtle scroll parallax */}
            <div
              ref={heroArtRef}
              className="relative flex items-center justify-center overflow-hidden border border-[#24201c]/22 bg-[#faf6ee]/82 lg:col-span-7"
            >
              <motion.div
                style={{ y: heroParallaxY }}
                className="flex h-[156px] w-full items-center justify-center p-2.5 transition-transform duration-500 ease-out group-hover:scale-[1.025] sm:h-[225px] sm:p-3"
              >
                <ProjectVignette kind={leadCase.illustration} />
              </motion.div>
            </div>

            {/* Lead case minimal editorial copy */}
            <div className="flex flex-col justify-between lg:col-span-5">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${ACCENT_DOT[leadCase.accent]}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono-bd text-[10.5px] tracking-[0.16em] text-[#6d655b]">
                      {leadCase.caseNumber} · {leadCase.year}
                    </span>
                  </div>
                  <span className="text-[11px] text-[#787168]">
                    {leadCase.status}
                  </span>
                </div>

                <h3 className="mt-2.5 mb-0 font-french-crayon text-[28px] leading-[1.12] font-normal tracking-[0.02em] text-[#1e1b18] sm:mt-3 sm:text-[42px]">
                  {leadCase.title}
                </h3>

                <p
                  className={`mt-1 mb-0 text-xs font-medium tracking-[0.08em] ${ACCENT_TEXT[leadCase.accent]}`}
                >
                  {leadCase.frenchSubtitle}
                </p>

                <p className="mt-2.5 mb-0 text-[13.5px] leading-[1.82] text-[#3a342d] sm:mt-3.5 sm:text-[14px] sm:leading-[1.85]">
                  {leadCase.summary}
                </p>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#24201c]/14 pt-3 sm:mt-6 sm:pt-3.5">
                <div className="flex flex-wrap gap-2">
                  {leadCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-bd text-[10.5px] text-[#6d655b]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="font-french-crayon-sm text-base text-[#221f1c] transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </div>
          </div>
        </ComicPanel>
      )}

      {/* STRIP 2: Classic Franco-Belgian 1 + (1 / 2) Asymmetric Storyboard */}
      <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-5 sm:gap-5 lg:grid-cols-12">
        {/* Left Tall Portrait Case (02) */}
        {tallCase && (
          <ComicPanel
            wash={tallCase.wash}
            interactive
            beat={1}
            onClick={() => setSelectedId(tallCase.id)}
            className="lg:col-span-5"
            contentClassName="flex h-full flex-col justify-between p-4 sm:p-6"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`inline-block h-2 w-2 rounded-full ${ACCENT_DOT[tallCase.accent]}`}
                    aria-hidden="true"
                  />
                  <span className="font-mono-bd text-[10.5px] tracking-[0.16em] text-[#6d655b]">
                    {tallCase.caseNumber} · {tallCase.year}
                  </span>
                </div>
                <span className="text-[11px] text-[#787168]">
                  {tallCase.status}
                </span>
              </div>

              <div className="mt-3.5 overflow-hidden border border-[#24201c]/22 bg-[#faf6ee]/78 sm:mt-4">
                <div className="h-[164px] w-full p-2.5 transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[220px]">
                  <ProjectVignette kind={tallCase.illustration} />
                </div>
              </div>

              <div className="mt-3.5 sm:mt-4">
                <h3 className="m-0 font-french-crayon text-[25px] leading-[1.15] font-normal tracking-[0.02em] text-[#1f1c18] sm:text-[32px]">
                  {tallCase.title}
                </h3>
                <p
                  className={`mt-1 mb-0 text-xs font-medium tracking-[0.08em] ${ACCENT_TEXT[tallCase.accent]}`}
                >
                  {tallCase.frenchSubtitle}
                </p>
                <p className="mt-2 mb-0 text-[13.5px] leading-[1.8] text-[#3d3730] sm:mt-2.5 sm:leading-[1.82]">
                  {tallCase.summary}
                </p>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#24201c]/14 pt-3 sm:mt-5 sm:pt-3.5">
              <div className="flex flex-wrap gap-1.5">
                {tallCase.tags.map((tag) => (
                  <span
                    key={tag}
                    className="font-mono-bd text-[10.5px] text-[#6d655b]"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
              <span className="font-french-crayon-sm text-base text-[#221f1c] transition-transform duration-200 group-hover:translate-x-1">
                →
              </span>
            </div>
          </ComicPanel>
        )}

        {/* Right Stacked Compact Horizontal Duo (03 & 04) */}
        <div className="flex flex-col gap-4 sm:gap-5 lg:col-span-7">
          {upperRightCase && (
            <ComicPanel
              wash={upperRightCase.wash}
              interactive
              beat={2}
              onClick={() => setSelectedId(upperRightCase.id)}
              className="flex-1"
              contentClassName="flex h-full flex-col justify-between p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 items-center gap-3.5 sm:grid-cols-12 sm:gap-4">
                <div className="sm:col-span-7">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${ACCENT_DOT[upperRightCase.accent]}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono-bd text-[10.5px] tracking-[0.16em] text-[#6d655b]">
                      {upperRightCase.caseNumber} · {upperRightCase.year}
                    </span>
                  </div>
                  <h3 className="mt-2 mb-0 font-french-crayon text-[24px] leading-[1.15] font-normal tracking-[0.02em] text-[#1f1c18] sm:text-[28px]">
                    {upperRightCase.title}
                  </h3>
                  <p
                    className={`mt-0.5 mb-0 text-xs font-medium tracking-[0.08em] ${ACCENT_TEXT[upperRightCase.accent]}`}
                  >
                    {upperRightCase.frenchSubtitle}
                  </p>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.76] text-[#3d3730]">
                    {upperRightCase.summary}
                  </p>
                </div>

                <div className="overflow-hidden border border-[#24201c]/22 bg-[#faf6ee]/82 p-1.5 sm:col-span-5">
                  <div className="h-[132px] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[118px]">
                    <ProjectVignette kind={upperRightCase.illustration} />
                  </div>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#24201c]/14 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {upperRightCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-bd text-[10.5px] text-[#6d655b]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="font-french-crayon-sm text-base text-[#221f1c] transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </ComicPanel>
          )}

          {lowerRightCase && (
            <ComicPanel
              wash={lowerRightCase.wash}
              interactive
              beat={3}
              onClick={() => setSelectedId(lowerRightCase.id)}
              className="flex-1"
              contentClassName="flex h-full flex-col justify-between p-4 sm:p-6"
            >
              <div className="grid grid-cols-1 items-center gap-3.5 sm:grid-cols-12 sm:gap-4">
                <div className="order-2 overflow-hidden border border-[#24201c]/22 bg-[#faf6ee]/82 p-1.5 sm:order-1 sm:col-span-5">
                  <div className="h-[132px] w-full transition-transform duration-500 ease-out group-hover:scale-[1.03] sm:h-[118px]">
                    <ProjectVignette kind={lowerRightCase.illustration} />
                  </div>
                </div>

                <div className="order-1 sm:order-2 sm:col-span-7">
                  <div className="flex items-center gap-2">
                    <span
                      className={`inline-block h-2 w-2 rounded-full ${ACCENT_DOT[lowerRightCase.accent]}`}
                      aria-hidden="true"
                    />
                    <span className="font-mono-bd text-[10.5px] tracking-[0.16em] text-[#6d655b]">
                      {lowerRightCase.caseNumber} · {lowerRightCase.year}
                    </span>
                  </div>
                  <h3 className="mt-2 mb-0 font-french-crayon text-[24px] leading-[1.15] font-normal tracking-[0.02em] text-[#1f1c18] sm:text-[28px]">
                    {lowerRightCase.title}
                  </h3>
                  <p
                    className={`mt-0.5 mb-0 text-xs font-medium tracking-[0.08em] ${ACCENT_TEXT[lowerRightCase.accent]}`}
                  >
                    {lowerRightCase.frenchSubtitle}
                  </p>
                  <p className="mt-2 mb-0 text-[13px] leading-[1.76] text-[#3d3730]">
                    {lowerRightCase.summary}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#24201c]/14 pt-3">
                <div className="flex flex-wrap gap-1.5">
                  {lowerRightCase.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono-bd text-[10.5px] text-[#6d655b]"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="font-french-crayon-sm text-base text-[#221f1c] transition-transform duration-200 group-hover:translate-x-1">
                  →
                </span>
              </div>
            </ComicPanel>
          )}
        </div>
      </div>

      {/* Fallen Feather #2 */}
      <div className="mt-3 flex justify-start pl-2">
        <CollectibleFeather
          id="feather-2"
          collected={featherCollected}
          onCollect={onCollectFeather}
          rotate={16}
          label={ui.projects.featherLabel}
        />
      </div>

      {/* Zoomed BD Case Modal (Gros plan) rendered via portal so it always covers the full viewport */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {selected && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.24 }}
                className="fixed inset-0 z-50 flex items-end justify-center bg-[#1c1916]/45 p-0 backdrop-blur-[3px] sm:items-center sm:p-6"
                onClick={() => setSelectedId(null)}
                role="dialog"
                aria-modal="true"
                aria-label={ui.projects.modalAria(selected.title)}
              >
                <motion.div
                  initial={{ opacity: 0, y: 26, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 20, scale: 0.98 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  className="max-h-[88dvh] w-full max-w-[640px] overflow-y-auto overscroll-contain"
                >
                  <ComicPanel
                    wash="cream"
                    immediate
                    contentClassName="px-4 pt-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:p-7"
                    className="shadow-[0_24px_60px_rgba(24,20,16,0.28)]"
                  >
                    <div className="sticky top-0 z-20 -mx-4 -mt-4 flex items-start justify-between gap-3 border-b border-[#24201c]/10 bg-[#faf6ee]/95 px-4 pt-4 pb-3 backdrop-blur-xs sm:static sm:mx-0 sm:mt-0 sm:border-b-0 sm:bg-transparent sm:p-0">
                      <div className="min-w-0">
                        <span className="font-mono-bd text-[11px] tracking-[0.18em] text-[#946037]">
                          {selected.caseNumber} · {selected.year}
                        </span>
                        <h3 className="mt-1 mb-0 font-french-crayon text-[28px] leading-[1.12] font-normal tracking-[0.02em] text-[#1e1b18] sm:text-[36px]">
                          {selected.title}
                        </h3>
                        <p className="mt-1 mb-0 text-xs tracking-[0.08em] text-[#6d655b]">
                          {selected.frenchSubtitle}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(null)}
                        aria-label={ui.projects.closeModalAria}
                        className="flex min-h-[36px] min-w-[36px] shrink-0 cursor-pointer items-center justify-center border border-[#24201c]/30 bg-[#f6f1e6] font-mono-bd text-xs text-[#3a342c] transition-colors hover:border-[#24201c] hover:text-[#141210]"
                      >
                        ✕
                      </button>
                    </div>

                    <div className="mt-4 border border-[#24201c]/22 bg-[#f8f4ea] p-2.5 sm:mt-5 sm:p-3">
                      <div className="h-[156px] w-full sm:h-[190px]">
                        <ProjectVignette kind={selected.illustration} />
                      </div>
                    </div>

                    <div className="mt-4 space-y-3 text-[14px] leading-[1.88] text-[#2b2621] sm:mt-5 sm:leading-[1.9]">
                      {selected.story.map((p, i) => (
                        <p key={i} className="m-0">
                          {p}
                        </p>
                      ))}
                    </div>

                    <HandRule className="my-4 text-[#24201c]/22 sm:my-5" />

                    <div className="flex flex-wrap items-center justify-between gap-4 text-xs">
                      <div className="space-y-1 text-[#6d655b]">
                        <div>{selected.role}</div>
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {selected.tags.map((t) => (
                            <span
                              key={t}
                              className="border border-[#24201c]/20 bg-[#f2eadb] px-2 py-0.5 font-mono-bd text-[10.5px] text-[#3a342c]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                      </div>

                      {selected.links.length > 0 && (
                        <div className="flex flex-wrap gap-2.5">
                          {selected.links.map((link) => {
                            const isAnchor = link.href.startsWith('#')
                            if (isAnchor && onNavigateChapter) {
                              return (
                                <button
                                  key={link.label}
                                  type="button"
                                  onClick={() => {
                                    setSelectedId(null)
                                    onNavigateChapter(0)
                                  }}
                                  className="min-h-[38px] cursor-pointer border border-[#24201c]/70 bg-[#221f1c] px-4 py-2 text-xs tracking-[0.1em] text-[#f5f0e6] transition-colors hover:bg-[#946037]"
                                >
                                  {link.label} ↗
                                </button>
                              )
                            }
                            return (
                              <a
                                key={link.label}
                                href={link.href}
                                target={isAnchor ? undefined : '_blank'}
                                rel={isAnchor ? undefined : 'noreferrer'}
                                onClick={isAnchor ? () => setSelectedId(null) : undefined}
                                className="inline-flex min-h-[38px] items-center border border-[#24201c]/70 bg-[#221f1c] px-4 py-2 text-xs tracking-[0.1em] text-[#f5f0e6] no-underline transition-colors hover:bg-[#946037]"
                              >
                                {link.label} ↗
                              </a>
                            )
                          })}
                        </div>
                      )}
                    </div>
                  </ComicPanel>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </BdPlanche>
  )
}
