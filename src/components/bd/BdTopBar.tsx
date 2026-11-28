import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { OTHER_SITES, getAlbumContent, type SiteTabLink } from '../../data/bdContent'
import { useLocale, type Locale } from '../../i18n/LocaleContext'

interface BdTopBarProps {
  visible: boolean
  onGoHome: () => void
}

const LOCALE_OPTIONS: { code: Locale; label: string; short: string }[] = [
  { code: 'zh', label: '中文', short: 'ZH' },
  { code: 'fr', label: 'Français', short: 'FR' },
]

function GlobeIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <circle cx="12" cy="12" r="9.25" />
      <path d="M2.9 12h18.2" />
      <path d="M12 2.75a13.8 13.8 0 0 1 3.7 9.25A13.8 13.8 0 0 1 12 21.25a13.8 13.8 0 0 1-3.7-9.25A13.8 13.8 0 0 1 12 2.75Z" />
    </svg>
  )
}

export function BdTopBar({ visible, onGoHome }: BdTopBarProps) {
  const { locale, setLocale } = useLocale()
  const { ui } = getAlbumContent(locale)

  const [langMenuOpen, setLangMenuOpen] = useState(false)
  const [pendingNotice, setPendingNotice] = useState<{
    id: string
    label: string
  } | null>(null)

  const langMenuRef = useRef<HTMLDivElement | null>(null)
  const noticeTimerRef = useRef<number | null>(null)

  // Close language dropdown when top bar hides
  useEffect(() => {
    if (!visible) {
      setLangMenuOpen(false)
    }
  }, [visible])

  // Close language dropdown on outside pointerdown or Escape key
  useEffect(() => {
    if (!langMenuOpen) return

    const handlePointerDown = (e: PointerEvent) => {
      if (
        langMenuRef.current &&
        !langMenuRef.current.contains(e.target as Node)
      ) {
        setLangMenuOpen(false)
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setLangMenuOpen(false)
      }
    }

    window.addEventListener('pointerdown', handlePointerDown)
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      window.removeEventListener('pointerdown', handlePointerDown)
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [langMenuOpen])

  useEffect(() => {
    return () => {
      if (noticeTimerRef.current !== null) {
        window.clearTimeout(noticeTimerRef.current)
      }
    }
  }, [])

  const handleReservedSiteClick = (site: SiteTabLink) => {
    setLangMenuOpen(false)
    setPendingNotice({ id: site.id, label: site.label[locale] })
    if (noticeTimerRef.current !== null) {
      window.clearTimeout(noticeTimerRef.current)
    }
    noticeTimerRef.current = window.setTimeout(() => {
      setPendingNotice((cur) => (cur?.id === site.id ? null : cur))
    }, 1800)
  }

  return (
    <motion.header
      initial={false}
      animate={visible ? { y: 0, opacity: 1 } : { y: -64, opacity: 0 }}
      transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
      aria-hidden={!visible}
      className={`fixed top-[max(0.75rem,env(safe-area-inset-top))] left-1/2 z-40 -translate-x-1/2 select-none ${
        visible ? 'pointer-events-auto' : 'pointer-events-none'
      }`}
    >
      <nav
        aria-label={ui.topBar.navAriaLabel}
        className="relative flex max-w-[calc(100vw-1rem)] items-center gap-0.5 rounded-full border border-[#24201c]/22 bg-[#f6f1e7]/92 px-1.5 py-1 shadow-[0_8px_24px_rgba(34,31,28,0.08)] backdrop-blur-sm sm:gap-1"
      >
        {/* Site tabs rail: current site + 博客 / 单词 / Bricolage */}
        <div className="flex items-center gap-0.5">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => {
              setLangMenuOpen(false)
              onGoHome()
            }}
            title={ui.topBar.homeTabTitle}
            aria-current="page"
            className="flex min-h-[32px] shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[#efe7d6]/90 px-2.5 py-1 text-[12px] text-[#221f1c] transition-colors hover:bg-[#e8dec9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 sm:px-3"
          >
            <span
              aria-hidden="true"
              className="h-1.5 w-1.5 rounded-full bg-[#9f2b2b]"
            />
            <span className="font-french-crayon-sm tracking-[0.04em] leading-none">
              {ui.topBar.homeTabLabel}
            </span>
          </button>

          {OTHER_SITES.map((site) => {
            const label = site.label[locale]
            const isActiveNotice = pendingNotice?.id === site.id

            if (site.href) {
              return (
                <a
                  key={site.id}
                  href={site.href}
                  tabIndex={visible ? 0 : -1}
                  target={site.external === false ? undefined : '_blank'}
                  rel={site.external === false ? undefined : 'noreferrer'}
                  className="flex min-h-[32px] shrink-0 items-center gap-1 rounded-full px-2 py-1 text-[12px] tracking-[0.03em] text-[#524a41] no-underline transition-colors hover:bg-[#24201c]/6 hover:text-[#1e1b18] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 sm:px-2.5"
                >
                  <span className="whitespace-nowrap leading-none">{label}</span>
                  {site.external !== false && (
                    <span
                      aria-hidden="true"
                      className="text-[10px] leading-none opacity-55"
                    >
                      ↗
                    </span>
                  )}
                </a>
              )
            }

            return (
              <button
                key={site.id}
                type="button"
                tabIndex={visible ? 0 : -1}
                onClick={() => handleReservedSiteClick(site)}
                className={`flex min-h-[32px] shrink-0 cursor-pointer items-center rounded-full px-2 py-1 text-[12px] tracking-[0.03em] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 sm:px-2.5 ${
                  isActiveNotice
                    ? 'bg-[#24201c]/8 text-[#1e1b18]'
                    : 'text-[#524a41] hover:bg-[#24201c]/6 hover:text-[#1e1b18]'
                }`}
              >
                <span className="whitespace-nowrap leading-none">{label}</span>
              </button>
            )
          })}
        </div>

        {/* Subtle hand-inked separator */}
        <span
          aria-hidden="true"
          className="mx-0.5 h-3.5 w-px shrink-0 bg-[#24201c]/18"
        />

        {/* Globe language switcher */}
        <div ref={langMenuRef} className="relative shrink-0">
          <button
            type="button"
            tabIndex={visible ? 0 : -1}
            onClick={() => setLangMenuOpen((prev) => !prev)}
            title={ui.topBar.langButtonTitle}
            aria-label={ui.topBar.langGroupAriaLabel}
            aria-haspopup="menu"
            aria-expanded={langMenuOpen}
            className={`flex h-8 w-8 cursor-pointer items-center justify-center rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 ${
              langMenuOpen
                ? 'bg-[#221f1c] text-[#f4f0e8]'
                : 'text-[#4a433b] hover:bg-[#24201c]/8 hover:text-[#1e1b18]'
            }`}
          >
            <GlobeIcon />
          </button>

          <AnimatePresence>
            {langMenuOpen && (
              <motion.div
                role="menu"
                aria-label={ui.topBar.langGroupAriaLabel}
                initial={{ opacity: 0, y: -6, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -5, scale: 0.96 }}
                transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                className="absolute top-[calc(100%+0.55rem)] right-0 z-50 min-w-[118px] rounded-2xl border border-[#24201c]/24 bg-[#faf6ee]/96 p-1 shadow-[0_12px_28px_rgba(34,31,28,0.14)] backdrop-blur-sm"
              >
                {LOCALE_OPTIONS.map((opt) => {
                  const isActive = locale === opt.code
                  const ariaLabel =
                    opt.code === 'zh'
                      ? ui.topBar.switchToZhLabel
                      : ui.topBar.switchToFrLabel

                  return (
                    <button
                      key={opt.code}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isActive}
                      aria-label={ariaLabel}
                      onClick={() => {
                        setLocale(opt.code)
                        setLangMenuOpen(false)
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-2.5 py-1.5 text-left text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/50 ${
                        isActive
                          ? 'bg-[#efe7d6] font-medium text-[#1e1b18]'
                          : 'text-[#5c544a] hover:bg-[#24201c]/6 hover:text-[#1e1b18]'
                      }`}
                    >
                      <span
                        className={
                          opt.code === 'fr'
                            ? 'font-french-crayon-sm tracking-[0.03em]'
                            : 'tracking-[0.04em]'
                        }
                      >
                        {opt.label}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 rounded-full transition-opacity ${
                          isActive ? 'bg-[#9f2b2b] opacity-100' : 'opacity-0'
                        }`}
                      />
                    </button>
                  )
                })}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Gentle BD stamp toast when clicking a reserved site tab without href yet */}
        <AnimatePresence>
          {pendingNotice && (
            <motion.div
              key={pendingNotice.id}
              role="status"
              aria-live="polite"
              initial={{ opacity: 0, y: -6, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -4, scale: 0.97 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="pointer-events-none absolute top-[calc(100%+0.55rem)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-[#946037]/45 bg-[#fbf6ec]/96 px-3 py-1 text-[11.5px] tracking-[0.05em] text-[#7d502c] shadow-[0_8px_20px_rgba(34,31,28,0.1)] backdrop-blur-xs"
            >
              <span>{pendingNotice.label}</span>
              <span className="mx-1.5 opacity-50" aria-hidden="true">
                ·
              </span>
              <span className="font-french-crayon-sm">
                {ui.topBar.comingSoonHint}
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </motion.header>
  )
}
