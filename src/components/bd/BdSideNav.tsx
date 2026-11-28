import { AnimatePresence, motion } from 'motion/react'
import { FEATHER_COUNT, getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'

interface BdSideNavProps {
  activeIndex: number
  visible: boolean
  collectedCount: number
  onSelectChapter: (index: number) => void
}

export function BdSideNav({
  activeIndex,
  visible,
  collectedCount,
  onSelectChapter,
}: BdSideNavProps) {
  const { locale } = useLocale()
  const { navChapters, ui } = getAlbumContent(locale)

  return (
    <AnimatePresence>
      {visible && (
        <>
          {/* Desktop right-margin album folio index */}
          <motion.nav
            initial={{ opacity: 0, x: 14 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 14 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            aria-label={ui.sideNav.desktopAriaLabel}
            className="fixed top-1/2 right-5 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 xl:flex"
          >
            <div className="border border-[#24201c]/20 bg-[#f6f1e7]/88 px-2.5 py-3 shadow-[0_6px_22px_rgba(34,31,28,0.06)] backdrop-blur-xs">
              <div className="mb-2 border-b border-[#24201c]/14 pb-1.5 text-right font-french-crayon-sm text-[10.5px] tracking-[0.14em] text-[#787168]">
                {ui.sideNav.heading}
              </div>
              <ul className="m-0 flex list-none flex-col gap-1.5 p-0">
                {navChapters.map((ch, idx) => {
                  const isActive = activeIndex === idx
                  return (
                    <li key={ch.id}>
                      <button
                        type="button"
                        onClick={() => onSelectChapter(idx)}
                        className={`group flex w-full cursor-pointer items-center justify-end gap-2 py-0.5 text-right transition-colors ${
                          isActive
                            ? 'text-[#1e1b18]'
                            : 'text-[#787168] hover:text-[#2a2621]'
                        }`}
                      >
                        <span className="text-[11px] tracking-[0.08em]">
                          {ch.label}
                        </span>
                        <span
                          className={`font-french-crayon-sm text-xs ${
                            isActive ? 'text-[#9f2b2b]' : 'text-[#946037]/80'
                          }`}
                        >
                          {ch.roman}
                        </span>
                        <span
                          aria-hidden="true"
                          className={`inline-block h-1.5 w-1.5 rounded-full transition-all ${
                            isActive
                              ? 'scale-110 bg-[#9f2b2b]'
                              : 'bg-[#24201c]/20 group-hover:bg-[#946037]/60'
                          }`}
                        />
                      </button>
                    </li>
                  )
                })}
              </ul>

              {collectedCount > 0 && (
                <button
                  type="button"
                  onClick={() => onSelectChapter(4)}
                  className="mt-2.5 flex w-full cursor-pointer items-center justify-end gap-1.5 border-t border-dashed border-[#24201c]/18 pt-2 font-mono-bd text-[10px] text-[#946037] transition-colors hover:text-[#9f2b2b]"
                  title={ui.sideNav.featherButtonTitle}
                >
                  <span>{ui.sideNav.featherUnit}</span>
                  <span>
                    {collectedCount}/{FEATHER_COUNT}
                  </span>
                </button>
              )}
            </div>
          </motion.nav>

          {/* Compact mobile/tablet bottom floating folio capsule (thumb-friendly & clear of headers) */}
          <motion.nav
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 14 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            aria-label={ui.sideNav.mobileAriaLabel}
            className="fixed bottom-[max(0.75rem,env(safe-area-inset-bottom))] left-1/2 z-30 flex max-w-[calc(100vw-1.25rem)] -translate-x-1/2 items-center gap-0.5 rounded-full border border-[#24201c]/22 bg-[#f6f1e7]/94 px-1.5 py-1 shadow-[0_10px_26px_rgba(34,31,28,0.12)] backdrop-blur-sm sm:gap-1 sm:px-2 xl:hidden"
          >
            {navChapters.map((ch, idx) => {
              const isActive = activeIndex === idx
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => onSelectChapter(idx)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex min-h-[36px] shrink-0 cursor-pointer items-center justify-center rounded-full px-2.5 py-1.5 text-[11.5px] tracking-[0.05em] transition-colors sm:px-3 ${
                    isActive
                      ? 'bg-[#221f1c] text-[#f4f0e8]'
                      : 'text-[#5c544a] hover:text-[#1e1b18]'
                  }`}
                >
                  <span className="font-french-crayon-sm leading-none">
                    {ch.roman}
                  </span>
                  <span
                    className={`ml-1 whitespace-nowrap leading-none ${
                      isActive ? 'inline' : 'hidden sm:inline'
                    }`}
                  >
                    {ch.label}
                  </span>
                </button>
              )
            })}
            {collectedCount > 0 && (
              <button
                type="button"
                onClick={() => onSelectChapter(4)}
                aria-label={ui.sideNav.featherCountAria(
                  collectedCount,
                  FEATHER_COUNT,
                )}
                className="ml-0.5 flex min-h-[36px] shrink-0 cursor-pointer items-center gap-1 border-l border-[#24201c]/18 pr-2 pl-2.5 font-mono-bd text-[10.5px] text-[#946037]"
              >
                <span>{ui.sideNav.featherUnit}</span>
                <span>
                  {collectedCount}/{FEATHER_COUNT}
                </span>
              </button>
            )}
          </motion.nav>
        </>
      )}
    </AnimatePresence>
  )
}
