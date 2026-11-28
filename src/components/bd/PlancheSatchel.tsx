import { NOW_UPDATED_LABEL, getAlbumContent } from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'
import {
  BdPlanche,
  CollectibleFeather,
  ComicPanel,
  type PlancheNavAction,
} from './BdPrimitives'
import { SatchelConstellation } from './SatchelConstellation'

interface PlancheSatchelProps {
  featherCollected: boolean
  onCollectFeather: (id: string) => void
  prevChapter?: PlancheNavAction
  nextChapter?: PlancheNavAction
}

export function PlancheSatchel({
  featherCollected,
  onCollectFeather,
  prevChapter,
  nextChapter,
}: PlancheSatchelProps) {
  const { locale } = useLocale()
  const { nowEntries, ui } = getAlbumContent(locale)

  return (
    <BdPlanche
      id="planche-3"
      roman="3"
      folio="03"
      frenchTitle={ui.satchel.titleMain}
      chineseTitle={ui.satchel.titleSub}
      width="standard"
      prevChapter={prevChapter}
      nextChapter={nextChapter}
    >
      <div className="grid grid-cols-1 items-start gap-6 sm:gap-8 lg:grid-cols-12 lg:gap-9">
        {/* Left: Narrow vertical /now bookmark slip */}
        <ComicPanel
          wash="parchment"
          beat={0}
          className="lg:col-span-4"
          contentClassName="p-4 sm:p-6"
        >
          <div className="mb-3 flex items-baseline justify-between gap-2 border-b border-[#24201c]/15 pb-2.5">
            <span className="flex items-baseline gap-1.5">
              <span className="font-french-crayon text-[19px] tracking-[0.03em] text-[#946037]">
                {ui.satchel.nowHeading}
              </span>
              <span className="text-xs text-[#787168]/60" aria-hidden="true">
                ·
              </span>
              <span className="text-xs tracking-[0.1em] text-[#946037]">
                (・ω・)
              </span>
            </span>
            <span className="font-mono-bd text-[10px] tracking-[0.14em] text-[#787168]">
              {NOW_UPDATED_LABEL}
            </span>
          </div>

          <div className="divide-y divide-dashed divide-[#24201c]/16">
            {nowEntries.map((entry) => (
              <div key={entry.id} className="py-3 first:pt-1 last:pb-0">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-[11px] font-medium tracking-[0.12em] text-[#946037]">
                    {entry.category}
                  </span>
                  <span className="font-french-crayon-sm text-[12.5px] tracking-[0.03em] text-[#787168]">
                    {entry.frenchCategory}
                  </span>
                </div>
                <h3 className="mt-1 mb-0 text-[14px] font-medium text-[#221f1c]">
                  {entry.title}
                </h3>
                <p className="mt-0.5 mb-0 text-[12px] leading-[1.68] text-[#5c544b]">
                  {entry.note}
                </p>
              </div>
            ))}
          </div>
        </ComicPanel>

        {/* Right (Hors-cadre): Open leather satchel with floating pure-icon curiosities */}
        <div className="flex flex-col lg:col-span-8">
          <div className="mb-2 flex items-center justify-between gap-2 sm:mb-3">
            <span className="font-french-crayon text-[19px] tracking-[0.04em] text-[#946037]">
              {ui.satchel.foundHeading}
            </span>
            <CollectibleFeather
              id="feather-3"
              collected={featherCollected}
              onCollect={onCollectFeather}
              rotate={-12}
              label={ui.satchel.featherLabel}
            />
          </div>

          <div className="flex flex-1 items-center justify-center py-2 sm:py-3">
            <SatchelConstellation />
          </div>
        </div>
      </div>
    </BdPlanche>
  )
}
