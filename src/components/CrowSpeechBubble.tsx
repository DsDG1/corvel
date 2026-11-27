import { AnimatePresence, motion } from 'motion/react'
import type { DialogueLine } from '../data/crowDialogue'

export interface ActiveBubble {
  id: number
  line: DialogueLine
}

interface CrowSpeechBubbleProps {
  bubble: ActiveBubble | null
}

export function CrowSpeechBubble({ bubble }: CrowSpeechBubbleProps) {
  return (
    <div
      className="pointer-events-none absolute -top-9 left-1/2 z-30 w-max max-w-[min(80vw,260px)] -translate-x-1/2 sm:-top-4 sm:left-[72%] sm:translate-x-0"
      aria-live="polite"
    >
      <AnimatePresence mode="wait">
        {bubble && (
          <motion.div
            key={bubble.id}
            initial={{ opacity: 0, y: 7, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.97 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-2xl border border-[#2b2621]/18 bg-[#f8f5ee]/92 px-3.5 py-2 shadow-[0_6px_22px_rgba(38,35,32,0.06)] backdrop-blur-[2px]"
          >
            <p
              className={
                bubble.line.kind === 'action'
                  ? 'm-0 text-[12.5px] leading-relaxed tracking-[0.04em] text-[#6d655b] italic'
                  : 'm-0 text-[13px] leading-relaxed tracking-[0.05em] text-[#282420]'
              }
            >
              {bubble.line.text}
            </p>

            {/* Subtle sketchbook ink dot pointer toward the crow */}
            <span
              aria-hidden="true"
              className="absolute -bottom-1.5 left-1/2 h-2 w-2 -translate-x-1/2 rotate-45 border-r border-b border-[#2b2621]/18 bg-[#f8f5ee]/95 sm:left-4 sm:translate-x-0"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
