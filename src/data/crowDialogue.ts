import type { Locale } from '../i18n/LocaleContext'

export type CrowHotspot = 'limiter-left' | 'limiter-right' | 'satchel' | 'body'

export interface DialogueLine {
  text: string
  kind: 'speech' | 'action'
}

interface DialogueBank {
  limiterStage0: DialogueLine[]
  limiterStage1: DialogueLine[]
  limiterStage2: DialogueLine[]
  satchelLines: DialogueLine[]
  bodyLines: DialogueLine[]
}

const DIALOGUE_BY_LOCALE: Record<Locale, DialogueBank> = {
  zh: {
    // 第一次碰手环：有点慌，但很客气
    limiterStage0: [
      { text: '诶诶，那个不能拉啦！', kind: 'speech' },
      { text: '这个是我的手环，摘不下来的～', kind: 'speech' },
    ],
    // 第二次：开始嘴硬
    limiterStage1: [
      { text: '没、没坏啦，就是戴着好看！', kind: 'speech' },
      { text: '你的手手……能稍微挪开一点吗？', kind: 'speech' },
    ],
    // 第三次及以后：小小地炸毛
    limiterStage2: [
      { text: '（炸毛）再拉我就要生气了哦！', kind: 'speech' },
      { text: '（鼓起脸颊，把翅膀藏到身后）', kind: 'action' },
      { text: '哼，不理你了……就一分钟。', kind: 'speech' },
    ],
    satchelLines: [
      { text: '是、是零食啦，不给你看！', kind: 'speech' },
      { text: '里面都是路上捡的亮晶晶～', kind: 'speech' },
      { text: '（赶紧用翅膀捂住包包）', kind: 'action' },
      { text: '不许乱翻哦，会掉出来的！', kind: 'speech' },
    ],
    bodyLines: [
      { text: '啾？', kind: 'speech' },
      { text: '嘎！', kind: 'speech' },
      { text: '（歪头）你在看我吗？', kind: 'speech' },
      { text: '（蓬松地抖了抖羽毛）', kind: 'action' },
      { text: '啊，掉毛了……不许笑！', kind: 'speech' },
      { text: '嘿嘿，好痒～', kind: 'speech' },
      { text: '（原地蹦了两下）', kind: 'action' },
    ],
  },
  fr: {
    limiterStage0: [
      { text: 'Hé, hé ! On ne tire pas là-dessus !', kind: 'speech' },
      { text: 'C’est mon bracelet, impossible de l’enlever ~', kind: 'speech' },
    ],
    limiterStage1: [
      { text: 'Non, il n’est pas cassé ! Je le porte parce qu’il est joli !', kind: 'speech' },
      { text: 'Tu pourrais… éloigner un peu ta main ?', kind: 'speech' },
    ],
    limiterStage2: [
      { text: '(Ébouriffé) Encore une fois et je me fâche, hein !', kind: 'speech' },
      { text: '(Gonfle les joues et cache ses ailes derrière son dos)', kind: 'action' },
      { text: 'Hmph, je ne te parle plus… pendant une minute.', kind: 'speech' },
    ],
    satchelLines: [
      { text: 'C-c’est juste des goûters, pas touche !', kind: 'speech' },
      { text: 'Il n’y a que des petits trucs brillants trouvés en chemin ~', kind: 'speech' },
      { text: '(Couvre vite la sacoche de ses ailes)', kind: 'action' },
      { text: 'Interdit de fouiller, tout va tomber !', kind: 'speech' },
    ],
    bodyLines: [
      { text: 'Cui ?', kind: 'speech' },
      { text: 'Croa !', kind: 'speech' },
      { text: '(Penche la tête) Tu me regardes ?', kind: 'speech' },
      { text: '(Ébouriffe doucement ses plumes)', kind: 'action' },
      { text: 'Ah, une plume est tombée… défense de rire !', kind: 'speech' },
      { text: 'Héhé, ça chatouille ~', kind: 'speech' },
      { text: '(Sautille deux fois sur place)', kind: 'action' },
    ],
  },
}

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
  locale: Locale = 'zh',
): DialogueLine | null {
  const bank = DIALOGUE_BY_LOCALE[locale]

  if (zone === 'limiter-left' || zone === 'limiter-right') {
    if (limiterTouchCount <= 1) {
      return pickWithoutRepeat(bank.limiterStage0, lastText)
    }
    if (limiterTouchCount === 2) {
      return pickWithoutRepeat(bank.limiterStage1, lastText)
    }
    return pickWithoutRepeat(bank.limiterStage2, lastText)
  }

  if (zone === 'satchel') {
    return pickWithoutRepeat(bank.satchelLines, lastText)
  }

  // 话多又黏人：点身体几乎每次都会回应
  if (Math.random() > 0.9) {
    return null
  }
  return pickWithoutRepeat(bank.bodyLines, lastText)
}
