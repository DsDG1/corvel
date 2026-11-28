import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import crowP1Side from '../../assets/crow-poses/crow-p1-side.webp'
import aboutDesk from '../../assets/about-art/about-desk.webp'
import aboutLexicon from '../../assets/about-art/about-lexicon.webp'
import aboutCraft from '../../assets/about-art/about-craft.webp'
import {
  getAlbumContent,
  type AboutVisualBeat,
  type SocialStamp,
} from '../../data/bdContent'
import { useLocale } from '../../i18n/LocaleContext'
import {
  BdPlanche,
  CollectibleFeather,
  ComicPanel,
  HandRule,
  Recitatif,
  type PanelWash,
  type PlancheNavAction,
} from './BdPrimitives'
import { PageCrowPose, type ExternalPoseTrigger } from './PageCrowPose'
import {
  CrayonPaletteMarks,
  PerchWindowBackdrop,
  PostmarkStamp,
  StampSketchMotif,
} from './AboutSketches'

interface PlancheAboutProps {
  featherCollected: boolean
  onCollectFeather: (id: string) => void
  prevChapter?: PlancheNavAction
  nextChapter?: PlancheNavAction
}

const STAMP_TILTS = [-1.4, 0.9, -0.7, 1.3]

const BEAT_ART_META: Record<
  AboutVisualBeat['id'],
  { src: string; wash: PanelWash; tilt: number }
> = {
  lexicon: {
    src: aboutLexicon,
    wash: 'cream',
    tilt: -1.4,
  },
  craft: {
    src: aboutCraft,
    wash: 'warm',
    tilt: 1.2,
  },
}

export function PlancheAbout({
  featherCollected,
  onCollectFeather,
  prevChapter,
  nextChapter,
}: PlancheAboutProps) {
  const { locale } = useLocale()
  const { profile, ui } = getAlbumContent(locale)
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [activeBeatId, setActiveBeatId] = useState<AboutVisualBeat['id'] | null>(
    null,
  )
  const [hoveredBeatId, setHoveredBeatId] = useState<
    AboutVisualBeat['id'] | null
  >(null)
  const [crowTrigger, setCrowTrigger] = useState<ExternalPoseTrigger | null>(
    null,
  )

  const handleStampClick = (stamp: SocialStamp) => {
    if (!stamp.copyValue) return
    navigator.clipboard?.writeText(stamp.copyValue).catch(() => {})
    setCopiedId(stamp.id)
    window.setTimeout(() => {
      setCopiedId((cur) => (cur === stamp.id ? null : cur))
    }, 1900)
  }

  const handleSelectBeat = (beat: AboutVisualBeat) => {
    setActiveBeatId(beat.id)
    setCrowTrigger((prev) => ({
      id: (prev?.id ?? 0) + 1,
      reaction: beat.id === 'craft' ? 'hop' : 'nudge',
      text: beat.crowWhisper,
    }))
  }

  return (
    <BdPlanche
      id="planche-1"
      roman="1"
      folio="01"
      frenchTitle={ui.about.titleMain}
      chineseTitle={ui.about.titleSub}
      width="standard"
      prevChapter={prevChapter}
      nextChapter={nextChapter}
    >
      {/* Strip 1: Portrait Window Perch (Left) + Hand-Drawn Atelier Desk (Right) */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5 md:grid-cols-12">
        {/* Case 1: Live Corvel perched by a sketched attic window */}
        <ComicPanel
          wash="parchment"
          beat={0}
          className="md:col-span-5"
          contentClassName="flex flex-col justify-between p-4 sm:p-6"
        >
          <div>
            <div className="flex items-baseline justify-between gap-2">
              <div>
                <h3 className="m-0 font-french-crayon text-[32px] leading-none font-normal tracking-[0.03em] text-[#1e1b18] sm:text-[38px]">
                  {profile.name}
                </h3>
                <p className="mt-1.5 mb-0 font-french-crayon-sm text-[13.5px] tracking-[0.04em] text-[#946037] sm:text-[14px]">
                  {profile.alias}
                </p>
              </div>
              <span className="font-mono-bd text-[10.5px] text-[#787168]">
                {profile.location}
              </span>
            </div>

            {/* Sketched window & sill backdrop with perched Corvel */}
            <div className="relative mt-3 min-h-[168px] pt-2 sm:mt-4 sm:min-h-[184px] sm:pt-4">
              <PerchWindowBackdrop className="absolute right-0 bottom-0 left-0 h-full w-full" />
              <div className="relative z-10 flex w-full justify-start pt-2 sm:pt-4">
                <PageCrowPose
                  src={crowP1Side}
                  alt={ui.about.crowAlt}
                  sizeClassName="w-[88px] sm:w-[106px]"
                  bubbleSide="right"
                  persistentBubble={profile.crowAside}
                  externalTrigger={crowTrigger}
                  pageWhispers={ui.about.whispers}
                  className="w-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-3 border-t border-[#24201c]/15 pt-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2 text-xs text-[#4a433b]">
                <span
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-[#9f2b2b]"
                  aria-hidden="true"
                />
                <span className="truncate">{profile.status}</span>
              </div>
              <CrayonPaletteMarks className="hidden shrink-0 sm:block" />
            </div>
          </div>
        </ComicPanel>

        {/* Case 2: Large Hand-Drawn Desk Illustration + Minimal Poetic Bio */}
        <ComicPanel
          wash="cream"
          beat={1}
          className="md:col-span-7"
          contentClassName="flex flex-col justify-between p-4 sm:p-6"
        >
          <div>
            {/* Classic BD caption strip + spacious wax-crayon desk drawing */}
            <div className="relative">
              <Recitatif tone="parchment" className="mb-2 text-[11.5px] tracking-[0.12em] text-[#7d502c]">
                {profile.role}
              </Recitatif>

              <div className="relative mt-1 flex items-center justify-center px-1 py-1 sm:px-3">
                <motion.img
                  src={aboutDesk}
                  alt={ui.about.deskAlt}
                  draggable={false}
                  initial={{ opacity: 0, scale: 0.96 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  className="block h-auto max-h-[188px] w-full max-w-[410px] object-contain select-none sm:max-h-[208px]"
                />
              </div>
            </div>

            {/* Minimal, airy bio copy */}
            <div className="mt-2 space-y-2 text-[14px] leading-[1.85] text-[#2c2722]">
              {profile.bioParagraphs.map((para, idx) => (
                <p key={idx} className="m-0">
                  {para}
                </p>
              ))}
            </div>
          </div>

          <div className="mt-4">
            <HandRule className="mb-3.5 text-[#24201c]/18" />
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5">
              {profile.toolkit.map((group) => (
                <div key={group.group} className="flex flex-wrap items-center gap-1.5">
                  <span className="mr-0.5 font-mono-bd text-[10px] tracking-[0.14em] text-[#787168] uppercase">
                    {group.group}
                  </span>
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-[#24201c]/20 bg-[#f3ecdf]/85 px-2 py-0.5 text-[11.5px] tracking-[0.03em] text-[#35302a]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </ComicPanel>
      </div>

      {/* Strip 2: 2-Beat Illustrated Visual Vignettes (Compact horizontal rows on mobile, 2-col grid on sm+) */}
      <div className="mt-4 grid grid-cols-1 gap-3.5 sm:mt-5 sm:grid-cols-2 sm:gap-5">
        {profile.visualBeats.map((beat, idx) => {
          const art = BEAT_ART_META[beat.id]
          const artAlt =
            beat.id === 'lexicon' ? ui.about.lexiconAlt : ui.about.craftAlt
          const isSelected = activeBeatId === beat.id
          const showSfx = hoveredBeatId === beat.id || isSelected

          return (
            <ComicPanel
              key={beat.id}
              wash={art.wash}
              interactive
              beat={idx + 2}
              borderTone={isSelected ? 'satchel' : 'ink'}
              onClick={() => handleSelectBeat(beat)}
              contentClassName="flex h-full flex-col justify-between p-3.5 sm:p-5"
            >
              <div
                onMouseEnter={() => setHoveredBeatId(beat.id)}
                onMouseLeave={() =>
                  setHoveredBeatId((cur) => (cur === beat.id ? null : cur))
                }
                className="flex h-full flex-col justify-between"
              >
                {/* Mobile horizontal compact row / Desktop vertical vignette */}
                <div className="flex items-center gap-3.5 sm:block">
                  {/* Illustration */}
                  <div className="relative flex h-[78px] w-[84px] shrink-0 items-center justify-center sm:order-2 sm:my-3 sm:h-[146px] sm:w-full">
                    <motion.img
                      src={art.src}
                      alt={artAlt}
                      draggable={false}
                      whileHover={{ y: -4, rotate: art.tilt, scale: 1.03 }}
                      animate={
                        isSelected
                          ? { y: -2, rotate: 0, scale: 1.03 }
                          : { y: 0, rotate: 0, scale: 1 }
                      }
                      transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
                      className="block max-h-full max-w-full object-contain select-none sm:max-w-[86%]"
                    />

                    {/* Desktop French BD crayon onomatopoeia pop on hover / tap */}
                    <AnimatePresence>
                      {showSfx && (
                        <motion.span
                          initial={{ opacity: 0, y: 6, scale: 0.9, rotate: -5 }}
                          animate={{ opacity: 0.92, y: 0, scale: 1, rotate: -3 }}
                          exit={{ opacity: 0, y: -4 }}
                          transition={{ duration: 0.22 }}
                          className="pointer-events-none absolute -top-1 right-0 hidden font-french-crayon text-[15px] tracking-[0.04em] text-[#946037] sm:inline"
                        >
                          {beat.sfx}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Mobile right-side metadata & caption */}
                  <div className="min-w-0 flex-1 sm:hidden">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-french-crayon text-[16px] leading-none tracking-[0.03em] text-[#946037]">
                        {beat.frenchTag}
                      </span>
                      <span className="font-mono-bd text-[10px] tracking-[0.14em] text-[#787168]">
                        0{idx + 1}
                      </span>
                    </div>
                    <div className="mt-1.5 flex items-center justify-between gap-2">
                      <span className="text-[13px] font-medium tracking-[0.06em] text-[#2a2520]">
                        {beat.label}
                      </span>
                      <span
                        className={`h-1.5 w-1.5 shrink-0 rounded-full transition-colors ${
                          isSelected ? 'bg-[#9f2b2b]' : 'bg-[#24201c]/22'
                        }`}
                        aria-hidden="true"
                      />
                    </div>
                    <div className="mt-1 font-french-crayon text-[13px] text-[#946037]/80">
                      {beat.sfx}
                    </div>
                  </div>
                </div>

                {/* Desktop top header (hidden on mobile because shown inline above) */}
                <div className="hidden items-baseline justify-between gap-2 sm:order-first sm:flex">
                  <span className="font-french-crayon text-[17px] leading-none tracking-[0.03em] text-[#946037]">
                    {beat.frenchTag}
                  </span>
                  <span className="font-mono-bd text-[10px] tracking-[0.16em] text-[#787168]">
                    0{idx + 1}
                  </span>
                </div>

                {/* Desktop ultra-short caption */}
                <div className="hidden items-center justify-between border-t border-dashed border-[#24201c]/16 pt-2.5 sm:flex">
                  <span className="text-[12.5px] font-medium tracking-[0.08em] text-[#2a2520]">
                    {beat.label}
                  </span>
                  <span
                    className={`h-1.5 w-1.5 rounded-full transition-colors ${
                      isSelected ? 'bg-[#9f2b2b]' : 'bg-[#24201c]/22'
                    }`}
                    aria-hidden="true"
                  />
                </div>

                {/* Mobile inline Corvel whisper on tap (since attic Corvel is scrolled above the fold) */}
                <AnimatePresence>
                  {isSelected && (
                    <motion.p
                      initial={{ opacity: 0, height: 0, marginTop: 0 }}
                      animate={{ opacity: 1, height: 'auto', marginTop: 10 }}
                      exit={{ opacity: 0, height: 0, marginTop: 0 }}
                      transition={{ duration: 0.24 }}
                      className="m-0 overflow-hidden border-t border-dashed border-[#946037]/30 pt-2 text-[12px] leading-relaxed text-[#5c544b] sm:hidden"
                    >
                      {ui.about.quoteWrap(beat.crowWhisper)}
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </ComicPanel>
          )
        })}
      </div>

      {/* Strip 3 (Hors-cadre): Illustrated Open-Paper Postal Stamps */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.58, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
        className="relative mt-8"
      >
        <div className="mb-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <span className="font-french-crayon text-[19px] tracking-[0.04em] text-[#946037]">
              {ui.about.socialsHeading}
            </span>
            <PostmarkStamp
              label={ui.about.postmarkLabel}
              className="hidden h-7 w-auto -rotate-3 opacity-80 sm:block"
            />
          </div>

          <CollectibleFeather
            id="feather-1"
            collected={featherCollected}
            onCollect={onCollectFeather}
            rotate={-22}
            label={ui.about.featherLabel}
          />
        </div>

        <div
          className={`grid grid-cols-2 gap-3 sm:gap-4 ${
            profile.socials.length <= 2
              ? 'sm:max-w-[560px]'
              : profile.socials.length === 3
                ? 'sm:grid-cols-3'
                : 'sm:grid-cols-4'
          }`}
        >
          {profile.socials.map((stamp, idx) => {
            const tilt = STAMP_TILTS[idx % STAMP_TILTS.length]
            const accentBorder =
              stamp.accent === 'crimson'
                ? 'border-[#9f2b2b]/50 hover:border-[#9f2b2b]'
                : stamp.accent === 'satchel'
                  ? 'border-[#946037]/50 hover:border-[#946037]'
                  : 'border-[#24201c]/38 hover:border-[#24201c]'

            const accentText =
              stamp.accent === 'crimson'
                ? 'text-[#9f2b2b]'
                : stamp.accent === 'satchel'
                  ? 'text-[#946037]'
                  : 'text-[#24201c]'

            const inner = (
              <motion.div
                whileHover={{ rotate: 0, y: -3 }}
                style={{ rotate: tilt }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className={`group relative flex h-full flex-col justify-between border border-dashed bg-[#faf6ee]/84 px-3 py-2.5 text-left shadow-[2px_3px_10px_rgba(38,34,29,0.04)] transition-colors hover:bg-[#fffdf8] sm:px-3.5 sm:py-3 ${accentBorder}`}
              >
                <div className="flex items-start justify-between gap-1.5">
                  <div className="flex items-center gap-1.5">
                    <StampSketchMotif
                      id={stamp.id}
                      className={`h-6 w-6 shrink-0 transition-transform duration-200 group-hover:-rotate-6 ${accentText}`}
                    />
                    <span
                      className={`font-french-crayon-sm text-[13px] tracking-[0.03em] ${accentText}`}
                    >
                      {stamp.frenchHint}
                    </span>
                  </div>
                  <span
                    className="text-[10px] text-[#787168]"
                    aria-hidden="true"
                  >
                    {stamp.copyValue ? '⧉' : '↗'}
                  </span>
                </div>
                <div className="mt-2.5">
                  <div className="text-[13px] font-medium text-[#221f1c]">
                    {stamp.label}
                  </div>
                  <div className="mt-0.5 truncate font-mono-bd text-[10.5px] text-[#6d655b]">
                    {stamp.handle}
                  </div>
                </div>

                <AnimatePresence>
                  {copiedId === stamp.id && (
                    <motion.span
                      initial={{ opacity: 0, y: 4, rotate: -5 }}
                      animate={{ opacity: 1, y: 0, rotate: -4 }}
                      exit={{ opacity: 0, y: -4 }}
                      className="absolute -top-3.5 right-1.5 border border-[#9f2b2b]/70 bg-[#fbf5ec] px-2 py-0.5 font-french-crayon text-sm tracking-[0.03em] text-[#9f2b2b] shadow-xs"
                    >
                      {ui.about.copiedStamp}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            )

            if (stamp.copyValue) {
              return (
                <button
                  key={stamp.id}
                  type="button"
                  onClick={() => handleStampClick(stamp)}
                  className="cursor-pointer text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9f2b2b]/45"
                >
                  {inner}
                </button>
              )
            }

            return (
              <a
                key={stamp.id}
                href={stamp.href}
                target="_blank"
                rel="noreferrer"
                className="block no-underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#946037]/45"
              >
                {inner}
              </a>
            )
          })}

          {/* Subtle blank album stamp slot(s) when fewer than 2 stamps are filled */}
          {profile.socials.length < 2 && (
            <div
              aria-hidden="true"
              style={{ transform: 'rotate(0.8deg)' }}
              className="flex flex-col justify-between border border-dashed border-[#24201c]/20 bg-[#f6f1e6]/45 px-3.5 py-3 text-[#787168]/70 select-none"
            >
              <div className="flex items-center justify-between gap-1.5">
                <span className="font-french-crayon-sm text-[12.5px] tracking-[0.04em]">
                  {ui.about.emptyStampTag}
                </span>
                <span className="font-mono-bd text-[10px]">···</span>
              </div>
              <div className="mt-3 text-[11.5px] tracking-[0.06em]">
                {ui.about.emptyStampNote}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </BdPlanche>
  )
}
