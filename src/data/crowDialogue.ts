export type CrowHotspot = 'limiter-left' | 'limiter-right' | 'satchel' | 'body'

export interface DialogueLine {
  text: string
  kind: 'speech' | 'action'
}

const LIMITER_STAGE_0: DialogueLine[] = [
  { text: '……别碰那个。', kind: 'speech' },
  { text: '这个，不能摘。', kind: 'speech' },
]

const LIMITER_STAGE_1: DialogueLine[] = [
  { text: '……没坏。只是戴着。', kind: 'speech' },
  { text: '手拿开一点……', kind: 'speech' },
]

const LIMITER_STAGE_2: DialogueLine[] = [
  { text: '……够了。', kind: 'speech' },
  { text: '（它迅速把翅膀往身侧收紧，退开了半步）', kind: 'action' },
  { text: '……别再拉它了。', kind: 'speech' },
]

const SATCHEL_LINES: DialogueLine[] = [
  { text: '……里面没什么。', kind: 'speech' },
  { text: '只是路上捡的零碎。', kind: 'speech' },
  { text: '（它轻轻按住了皮包上的扣子）', kind: 'action' },
  { text: '……别翻乱了。', kind: 'speech' },
]

const BODY_LINES: DialogueLine[] = [
  { text: '……嗯？', kind: 'speech' },
  { text: '（抖了抖羽毛，没说话）', kind: 'action' },
  { text: '……羽毛掉了。', kind: 'speech' },
  { text: '……别离太近。', kind: 'speech' },
]

function pickWithoutRepeat(
  pool: DialogueLine[],
  lastText: string | null,
): DialogueLine {
  const candidates = pool.filter((item) => item.text !== lastText)
  const list = candidates.length > 0 ? candidates : pool
  return list[Math.floor(Math.random() * list.length)]
}

export function pickCrowDialogue(
  zone: CrowHotspot,
  limiterTouchCount: number,
  lastText: string | null,
): DialogueLine | null {
  if (zone === 'limiter-left' || zone === 'limiter-right') {
    if (limiterTouchCount <= 1) {
      return pickWithoutRepeat(LIMITER_STAGE_0, lastText)
    }
    if (limiterTouchCount === 2) {
      return pickWithoutRepeat(LIMITER_STAGE_1, lastText)
    }
    return pickWithoutRepeat(LIMITER_STAGE_2, lastText)
  }

  if (zone === 'satchel') {
    return pickWithoutRepeat(SATCHEL_LINES, lastText)
  }

  // Introverted & quiet: body hops only speak ~45% of the time
  if (Math.random() > 0.48) {
    return null
  }
  return pickWithoutRepeat(BODY_LINES, lastText)
}
