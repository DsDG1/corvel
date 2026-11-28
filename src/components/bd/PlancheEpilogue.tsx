import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'
import {
  BdPlanche,
  CollectibleFeather,
  ComicPanel,
  HandRule,
  type PlancheNavAction,
} from './BdPrimitives'

interface PlancheEpilogueProps {
  collectedFeathers: string[]
  onCollectFeather: (id: string) => void
  onBackToCover: () => void
  prevChapter?: PlancheNavAction
}

export function PlancheEpilogue({
  collectedFeathers,
  onCollectFeather,
  onBackToCover,
  prevChapter,
}: PlancheEpilogueProps) {
  const { locale } = useLocale()
  const { albumMeta, feathers, ui } = getAlbumContent(locale)
  const [copiedMail, setCopiedMail] = useState(false)

  const collectedCount = collectedFeathers.length
  const allCollected = collectedCount >= feathers.length

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(albumMeta.email).catch(() => {})
    setCopiedMail(true)
    window.setTimeout(() => setCopiedMail(false), 1800)
  }

  return (
    <BdPlanche
      id="planche-4"
      roman="4"
      folio="04"
      frenchTitle={ui.epilogue.titleMain}
      chineseTitle={ui.epilogue.titleSub}
      width="narrow"
      prevChapter={prevChapter}
    >
      {/* Compact Feather Specimen Tray */}
      <ComicPanel wash="cream" beat={0} contentClassName="p-4 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-1.5">
          <span className="flex items-baseline gap-1.5">
            <span className="font-french-crayon text-[18px] tracking-[0.03em] text-[#946037] sm:text-[19px]">
              {ui.epilogue.feathersHeading}
            </span>
            <span className="text-xs text-[#787168]/60" aria-hidden="true">
              ·
            </span>
            <span className="text-xs tracking-[0.1em] text-[#946037]">
              (๑•̀ㅂ•́)و
            </span>
          </span>
          <div className="flex items-center gap-2">
            {allCollected && (
              <span className="border border-[#9f2b2b]/70 bg-[#fbf4eb] px-2 py-0.5 font-french-crayon-sm text-xs tracking-[0.04em] text-[#9f2b2b]">
                {ui.epilogue.allCollectedBadge}
              </span>
            )}
            <span className="font-mono-bd text-[11px] tracking-[0.16em] text-[#787168]">
              {collectedCount} / {feathers.length}
            </span>
          </div>
        </div>

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {feathers.map((feather) => {
            const isFound = collectedFeathers.includes(feather.id)
            return (
              <div
                key={feather.id}
                className={`border p-3 transition-colors duration-300 ${
                  isFound
                    ? 'border-[#24201c]/45 bg-[#fbf7ef]'
                    : 'border-dashed border-[#24201c]/22 bg-[#f3ede1]/55'
                }`}
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-french-crayon-sm text-xs text-[#787168]">
                    {feather.planche}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`h-1.5 w-1.5 rounded-full ${
                      isFound ? 'bg-[#9f2b2b]' : 'bg-[#24201c]/18'
                    }`}
                  />
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <svg
                    width="18"
                    height="16"
                    viewBox="0 0 60 56"
                    fill="none"
                    className="shrink-0 overflow-visible"
                    aria-hidden="true"
                  >
                    <path
                      d="M6 46 C14 34, 24 20, 44 7 C49 4, 55 5, 53 11 C46 21, 41 27, 34 33 L37 31 C29 40, 19 45, 9 48 Z"
                      fill={isFound ? '#1e1b18' : 'none'}
                      stroke={isFound ? '#1e1b18' : '#787168'}
                      strokeWidth="2.4"
                      strokeDasharray={isFound ? undefined : '5 5'}
                      strokeOpacity={isFound ? 1 : 0.45}
                    />
                  </svg>
                  <span
                    className={`text-xs font-medium ${
                      isFound ? 'text-[#221f1c]' : 'text-[#787168]'
                    }`}
                  >
                    {isFound ? feather.label : feather.locationHint}
                  </span>
                </div>
              </div>
            )
          })}
        </div>
      </ComicPanel>

      {/* Unboxed Centered Album Colophon */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
        className="mt-14 text-center"
      >
        <span className="font-french-crayon text-[32px] leading-tight font-normal tracking-[0.04em] text-[#221f1c] sm:text-[36px]">
          {albumMeta.colophonTitle}
        </span>
        <div className="mt-1 font-french-crayon-sm text-xs tracking-[0.12em] text-[#946037]">
          {albumMeta.edition}
        </div>

        <div className="mx-auto my-5 max-w-[200px]">
          <HandRule className="text-[#24201c]/24" />
        </div>

        <div className="relative mt-7 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex min-h-[38px] cursor-pointer items-baseline gap-1.5 border border-[#9f2b2b]/65 bg-[#fbf6ee] px-4 py-2 text-xs tracking-[0.12em] text-[#9f2b2b] transition-colors hover:bg-[#9f2b2b] hover:text-[#faf6ee]"
          >
            <span>{ui.epilogue.writeMeButton}</span>
            <span className="opacity-55" aria-hidden="true">
              ·
            </span>
            <span className="font-french-crayon text-[15px] leading-none tracking-[0.04em]">
              ✉
            </span>
          </button>

          <button
            type="button"
            onClick={onBackToCover}
            className="min-h-[38px] cursor-pointer border border-[#24201c]/55 bg-[#221f1c] px-4 py-2 text-xs tracking-[0.12em] text-[#f4f0e8] transition-colors hover:border-[#946037] hover:bg-[#946037]"
          >
            {ui.epilogue.backToCoverButton}
          </button>

          <AnimatePresence>
            {copiedMail && (
              <motion.span
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                className="pointer-events-none absolute -top-8 left-1/2 max-w-[calc(100vw-2rem)] -translate-x-1/2 truncate border border-[#9f2b2b]/60 bg-[#fbf5ec] px-2.5 py-0.5 text-[11px] tracking-[0.06em] text-[#9f2b2b] shadow-xs"
              >
                {ui.epilogue.copiedMailPrefix}
                <span className="font-mono-bd">{albumMeta.email}</span>
              </motion.span>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-7 flex items-center justify-center">
          <CollectibleFeather
            id="feather-4"
            collected={collectedFeathers.includes('feather-4')}
            onCollect={onCollectFeather}
            rotate={8}
            label={ui.epilogue.featherLabel}
          />
        </div>
      </motion.div>
    </BdPlanche>
  )
}
