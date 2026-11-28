import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { CrowIntroStage } from './components/CrowIntroStage'
import { PaperBackdrop } from './components/PaperBackdrop'
import { BdSideNav } from './components/bd/BdSideNav'
import { BdTopBar } from './components/bd/BdTopBar'
import { FeatherAchievementToast } from './components/bd/FeatherAchievementToast'
import {
  EndpaperInterlude,
  MidAlbumInterlude,
} from './components/bd/BdInterludes'
import {
  ChapterDeck,
  type ChapterEntryEdge,
  type ChapterScrollActivity,
} from './components/bd/ChapterDeck'
import { PlancheAbout } from './components/bd/PlancheAbout'
import { PlancheProjects } from './components/bd/PlancheProjects'
import { PlancheSatchel } from './components/bd/PlancheSatchel'
import { PlancheEpilogue } from './components/bd/PlancheEpilogue'
import {
  CHAPTER_IDS,
  FEATHER_COUNT,
  getAlbumContent,
} from './data/bdContent'
import type { CrowHotspot } from './data/crowDialogue'
import { useLocale } from './i18n/LocaleContext'

function getInitialChapterIndex(): number {
  if (typeof window === 'undefined') return 0
  const hash = window.location.hash.replace(/^#/, '')
  const idx = CHAPTER_IDS.findIndex((id) => id === hash)
  return idx >= 0 ? idx : 0
}

export default function App() {
  const { locale } = useLocale()
  const { navChapters } = getAlbumContent(locale)

  const [activeChapter, setActiveChapter] = useState<number>(getInitialChapterIndex)
  const [direction, setDirection] = useState<1 | -1>(1)
  const [entryEdge, setEntryEdge] = useState<ChapterEntryEdge>('top')
  const [resetSignal, setResetSignal] = useState(0)
  const [coverRevealed, setCoverRevealed] = useState(false)
  const [topBarVisible, setTopBarVisible] = useState(true)
  const [pullingPrevActive, setPullingPrevActive] = useState(false)
  const [satchelTouches, setSatchelTouches] = useState(0)
  const [collectedFeathers, setCollectedFeathers] = useState<string[]>([])
  const [showFeatherAchievement, setShowFeatherAchievement] = useState(false)

  const featherAchievementUnlockedRef = useRef(false)
  const scrollAccumRef = useRef(0)

  useEffect(() => {
    if (
      collectedFeathers.length >= FEATHER_COUNT &&
      !featherAchievementUnlockedRef.current
    ) {
      featherAchievementUnlockedRef.current = true
      setShowFeatherAchievement(true)
    }
  }, [collectedFeathers.length])

  // Gentle desktop convenience: hovering near the top viewport edge reveals the hidden top bar
  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      if (e.clientY <= 20 && !document.querySelector('[role="dialog"]')) {
        setTopBarVisible(true)
      }
    }

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    return () => window.removeEventListener('pointermove', handlePointerMove)
  }, [])

  const handleDismissAchievement = useCallback(() => {
    setShowFeatherAchievement(false)
  }, [])

  const handleScrollActivity = useCallback(
    ({ chapterIndex, scrollTop, deltaY }: ChapterScrollActivity) => {
      if (chapterIndex === 0 && scrollTop <= 16) {
        scrollAccumRef.current = 0
        setTopBarVisible(true)
        return
      }

      if (
        (deltaY > 0 && scrollAccumRef.current < 0) ||
        (deltaY < 0 && scrollAccumRef.current > 0)
      ) {
        scrollAccumRef.current = 0
      }

      scrollAccumRef.current += deltaY

      if (deltaY > 0 && scrollTop > 24 && scrollAccumRef.current >= 14) {
        scrollAccumRef.current = 0
        setTopBarVisible(false)
      } else if (deltaY < 0 && scrollAccumRef.current <= -28) {
        scrollAccumRef.current = 0
        setTopBarVisible(true)
      }
    },
    [],
  )

  const goToChapter = useCallback(
    (nextIndex: number, edge: ChapterEntryEdge = 'top') => {
      if (nextIndex < 0 || nextIndex >= CHAPTER_IDS.length) return
      scrollAccumRef.current = 0

      if (nextIndex === activeChapter) {
        setResetSignal((n) => n + 1)
        if (nextIndex === 0) {
          setTopBarVisible(true)
        }
        return
      }

      setDirection(nextIndex >= activeChapter ? 1 : -1)
      setEntryEdge(edge)
      setActiveChapter(nextIndex)

      if (nextIndex === 0 && edge === 'top') {
        setCoverRevealed(false)
        setTopBarVisible(true)
      } else if (nextIndex > activeChapter) {
        setTopBarVisible(false)
      }
    },
    [activeChapter],
  )

  const handleCoverInteraction = useCallback((zone: CrowHotspot) => {
    if (zone === 'satchel') {
      setSatchelTouches((n) => n + 1)
    }
  }, [])

  const handleCoverProgress = useCallback((progress: number) => {
    const revealed = progress > 0.65
    setCoverRevealed((prev) => (prev === revealed ? prev : revealed))
  }, [])

  const handleCollectFeather = useCallback((id: string) => {
    setCollectedFeathers((prev) => (prev.includes(id) ? prev : [...prev, id]))
  }, [])

  const handleBackToCover = useCallback(() => {
    goToChapter(0, 'top')
  }, [goToChapter])

  const renderChapter = useCallback(
    (index: number, scrollContainerRef: RefObject<HTMLDivElement | null>) => {
      switch (index) {
        case 0:
          return (
            <CrowIntroStage
              scrollContainerRef={scrollContainerRef}
              initialAtBottom={entryEdge === 'bottom'}
              onInteractionRecord={handleCoverInteraction}
              onCoverProgress={handleCoverProgress}
              onTurnToFirstPage={() => goToChapter(1, 'top')}
            />
          )
        case 1:
          return (
            <div>
              <EndpaperInterlude />
              <PlancheAbout
                featherCollected={collectedFeathers.includes('feather-1')}
                onCollectFeather={handleCollectFeather}
                prevChapter={{
                  label: navChapters[0].label,
                  onNavigate: () => goToChapter(0, 'bottom'),
                }}
                nextChapter={{
                  label: navChapters[2].label,
                  onNavigate: () => goToChapter(2, 'top'),
                }}
              />
            </div>
          )
        case 2:
          return (
            <PlancheProjects
              scrollContainerRef={scrollContainerRef}
              featherCollected={collectedFeathers.includes('feather-2')}
              onCollectFeather={handleCollectFeather}
              onNavigateChapter={(target) => goToChapter(target, 'top')}
              prevChapter={{
                label: navChapters[1].label,
                onNavigate: () => goToChapter(1, 'bottom'),
              }}
              nextChapter={{
                label: navChapters[3].label,
                onNavigate: () => goToChapter(3, 'top'),
              }}
            />
          )
        case 3:
          return (
            <div>
              <MidAlbumInterlude
                satchelTouches={satchelTouches}
                scrollContainerRef={scrollContainerRef}
              />
              <PlancheSatchel
                featherCollected={collectedFeathers.includes('feather-3')}
                onCollectFeather={handleCollectFeather}
                prevChapter={{
                  label: navChapters[2].label,
                  onNavigate: () => goToChapter(2, 'bottom'),
                }}
                nextChapter={{
                  label: navChapters[4].label,
                  onNavigate: () => goToChapter(4, 'top'),
                }}
              />
            </div>
          )
        case 4:
        default:
          return (
            <PlancheEpilogue
              collectedFeathers={collectedFeathers}
              onCollectFeather={handleCollectFeather}
              onBackToCover={handleBackToCover}
              prevChapter={{
                label: navChapters[3].label,
                onNavigate: () => goToChapter(3, 'bottom'),
              }}
            />
          )
      }
    },
    [
      collectedFeathers,
      entryEdge,
      goToChapter,
      handleBackToCover,
      handleCollectFeather,
      handleCoverInteraction,
      handleCoverProgress,
      navChapters,
      satchelTouches,
    ],
  )

  return (
    <div className="relative h-dvh w-full overflow-hidden">
      <PaperBackdrop />

      <BdTopBar
        visible={topBarVisible && !pullingPrevActive}
        onGoHome={handleBackToCover}
      />

      <BdSideNav
        activeIndex={activeChapter}
        visible={activeChapter > 0 || coverRevealed}
        collectedCount={collectedFeathers.length}
        onSelectChapter={(idx) => goToChapter(idx, 'top')}
      />

      <main className="relative z-10 h-full w-full">
        <ChapterDeck
          activeIndex={activeChapter}
          direction={direction}
          entryEdge={entryEdge}
          resetSignal={resetSignal}
          onChangeChapter={goToChapter}
          onScrollActivity={handleScrollActivity}
          onPullPrevActiveChange={setPullingPrevActive}
          renderChapter={renderChapter}
        />
      </main>

      <FeatherAchievementToast
        visible={showFeatherAchievement}
        canJumpToEpilogue={activeChapter !== 4}
        onDismiss={handleDismissAchievement}
        onViewEpilogue={() => goToChapter(4, 'top')}
      />
    </div>
  )
}
