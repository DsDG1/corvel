import type { Locale } from '../i18n/LocaleContext'

/**
 * Corvel — le Corbeau 个人主页多语言内容数据 (中文 / Français)
 * 所有文案与顶栏外链站点配置集中在此，后续可直接替换或扩充。
 */

export interface SiteTabLink {
  id: string
  label: Record<Locale, string>
  /** 目标站点地址；暂未上线时留空，点击会给出轻量「筹备中」提示 */
  href?: string
  /** 是否为外部站点（默认新标签页打开） */
  external?: boolean
}

/**
 * 顶栏「其他站点」跳转列表
 * 后续站点上线后，直接给对应项填上 href（例如 'https://blog.example.com'）即可跳转。
 */
export const OTHER_SITES: SiteTabLink[] = [
  {
    id: 'blog',
    label: { zh: '博客', fr: 'Blog' },
  },
  {
    id: 'vocab',
    label: { zh: '单词', fr: 'Mots' },
  },
  {
    id: 'bricolage',
    label: { zh: 'Bricolage', fr: 'Bricolage' },
  },
]

export interface SocialStamp {
  id: string
  label: string
  frenchHint: string
  handle: string
  href?: string
  copyValue?: string
  accent: 'ink' | 'satchel' | 'crimson'
}

export interface AboutVisualBeat {
  id: 'lexicon' | 'craft'
  frenchTag: string
  label: string
  sfx: string
  crowWhisper: string
}

export interface ProfileData {
  name: string
  alias: string
  role: string
  location: string
  status: string
  bioParagraphs: string[]
  crowAside: string
  visualBeats: AboutVisualBeat[]
  toolkit: {
    group: string
    items: string[]
  }[]
  socials: SocialStamp[]
}

export type ProjectIllustrationId =
  | 'turna'
  | 'ppt'
  | 'endless'
  | 'atelier'
  | 'ombres'
  | 'resonance'
  | 'herbier'

export interface ProjectCase {
  id: string
  caseNumber: string
  year: string
  title: string
  frenchSubtitle: string
  summary: string
  story: string[]
  role: string
  status: string
  tags: string[]
  accent: 'satchel' | 'crimson' | 'limiter' | 'ink'
  wash: 'cream' | 'parchment' | 'mist' | 'warm'
  illustration: ProjectIllustrationId
  links: {
    label: string
    href: string
  }[]
}

export interface NowEntry {
  id: string
  category: string
  frenchCategory: string
  title: string
  note: string
}

export interface FeatherArtifact {
  id: string
  planche: string
  label: string
  locationHint: string
  whisper: string
}

export interface NavChapter {
  id: string
  roman: string
  label: string
  frenchTitle: string
}

export interface AlbumMeta {
  seriesTitle: string
  edition: string
  colophonTitle: string
  email: string
}

export interface UiCopy {
  topBar: {
    navAriaLabel: string
    homeTabLabel: string
    homeTabTitle: string
    comingSoonHint: string
    langGroupAriaLabel: string
    langButtonTitle: string
    switchToZhLabel: string
    switchToFrLabel: string
  }
  cover: {
    turnCueMain: string
    turnCueSub: string
    replayLabel: string
    replayAriaLabel: string
    crowBodyAria: string
    crowLimiterLeftAria: string
    crowLimiterRightAria: string
    crowSatchelAria: string
  }
  chapterDeck: {
    formatPageTitle: (roman: string, title: string) => string
    prevNearReady: string
    prevTouchHint: string
    prevWheelHint: string
    nextNearReady: string
    nextTouchHint: string
    nextWheelHint: string
  }
  sideNav: {
    desktopAriaLabel: string
    mobileAriaLabel: string
    heading: string
    featherUnit: string
    featherButtonTitle: string
    featherCountAria: (collected: number, total: number) => string
  }
  planche: {
    formatPageLabel: (roman: string) => string
    defaultFeatherLabel: string
    featherTitle: string
    featherSfx: string
  }
  interludes: {
    satchelTouched: string
    satchelDefault: string
  }
  about: {
    titleMain: string
    titleSub: string
    whispers: string[]
    crowAlt: string
    deskAlt: string
    lexiconAlt: string
    craftAlt: string
    socialsHeading: string
    postmarkLabel: string
    featherLabel: string
    copiedStamp: string
    emptyStampTag: string
    emptyStampNote: string
    quoteWrap: (text: string) => string
  }
  projects: {
    titleMain: string
    titleSub: string
    peekCrowAlt: string
    featherLabel: string
    modalAria: (title: string) => string
    closeModalAria: string
    turnaAlt: string
    pptAlt: string
    endlessAlt: string
  }
  satchel: {
    titleMain: string
    titleSub: string
    nowHeading: string
    foundHeading: string
    featherLabel: string
  }
  epilogue: {
    titleMain: string
    titleSub: string
    feathersHeading: string
    allCollectedBadge: string
    writeMeButton: string
    backToCoverButton: string
    copiedMailPrefix: string
    featherLabel: string
  }
  achievement: {
    ariaLabel: string
    dismissAriaLabel: string
    badge: string
    sfx: string
    title: string
    description: string
    viewButton: string
  }
}

export interface LocalizedAlbumContent {
  albumMeta: AlbumMeta
  profile: ProfileData
  projects: ProjectCase[]
  nowEntries: NowEntry[]
  feathers: FeatherArtifact[]
  navChapters: readonly NavChapter[]
  ui: UiCopy
}

export const NOW_UPDATED_LABEL = '2026 · 11'
export const CHAPTER_IDS = [
  'couverture',
  'planche-1',
  'planche-2',
  'planche-3',
  'planche-4',
] as const
export const FEATHER_COUNT = 4

const EMAIL_ADDRESS = 'mgicdb@foxmail.com'
/** B 站主页链接（后续可替换为你的个人空间地址，例如 https://space.bilibili.com/你的UID） */
const BILIBILI_URL = 'https://www.bilibili.com/'

const ZH_CONTENT: LocalizedAlbumContent = {
  albumMeta: {
    seriesTitle: 'Corvel 的小本本',
    edition: '2026 · 手绘版',
    colophonTitle: '看完啦，谢谢你！',
    email: EMAIL_ADDRESS,
  },
  profile: {
    name: 'Corvel',
    alias: '一只爱学外语的小乌鸦',
    role: '计算词典学 · 语言与技术',
    location: 'UTC+8',
    status: '今天也在背单词 & 修 bug',
    bioParagraphs: [
      '外应计算词典学在读的学生一枚～平时喜欢瞎折腾各种技术，也超喜欢学外语！',
    ],
    crowAside: '你好呀！我是 Corvel～',
    visualBeats: [
      {
        id: 'lexicon',
        frenchTag: '背单词',
        label: '英语 · 日语 · 法语',
        sfx: '哗啦哗啦～',
        crowWhisper: '三门语言的书签都夹满啦！',
      },
      {
        id: 'craft',
        frenchTag: '瞎折腾',
        label: '各种技术小玩具',
        sfx: '叮叮当当！',
        crowWhisper: '嘿嘿，又发现好玩的新东西了！',
      },
    ],
    toolkit: [
      {
        group: '在学的语言',
        items: ['English', '日本語', 'Français'],
      },
      {
        group: '在搞的东西',
        items: ['计算词典学', '各类技术'],
      },
    ],
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        frenchHint: '代码小窝',
        handle: '@DsDG1',
        href: 'https://github.com/DsDG1',
        accent: 'ink',
      },
      {
        id: 'email',
        label: '邮箱',
        frenchHint: '写信给我',
        handle: EMAIL_ADDRESS,
        copyValue: EMAIL_ADDRESS,
        accent: 'crimson',
      },
    ],
  },
  projects: [
    {
      id: 'turna',
      caseNumber: '01',
      year: '2026',
      title: 'Turna',
      frenchSubtitle: '本地优先的土耳其语学习应用',
      summary:
        '无需注册的离线二语学习应用。内置 FSRS 记忆算法、Anki 牌组内核和离线土汉词典。',
      story: [
        '主打离线和无干扰。没有账号系统、广告或排行榜。学习进度、错题本和土汉词典都保存在本地设备里。',
        '内置 FSRS 间隔重复算法。支持直接导入 Anki (.apkg) 牌组。配套桌面端课程编辑器和可选 AI 助教。',
      ],
      role: '设计 · 开发 · 课程编排工具',
      status: 'v0.9.1',
      tags: ['Flutter', 'Rust', 'FSRS · Anki', 'Local-First'],
      accent: 'crimson',
      wash: 'cream',
      illustration: 'turna',
      links: [
        { label: '官网', href: 'https://turnalangua.xyz/' },
        { label: 'GitHub', href: 'https://github.com/DsDG1/turna' },
      ],
    },
    {
      id: 'this-site',
      caseNumber: '02',
      year: '2026',
      title: '这个网站',
      frenchSubtitle: '法比漫画风手绘交互个人主页',
      summary:
        '就是你现在正在翻的这本手绘小本本！里面住着会看鼠标的小乌鸦 Corvel，还有藏在角落里的四片羽毛。',
      story: [
        '想做一个不像传统简历、更像翻法比手绘漫画书的个人主页。整本画册用 React、Motion 和手绘蜡笔质地搭起来，还给封面小乌鸦拆了骨骼和眼神追踪。',
        '除了能戳戳乌鸦、收集散落在四页里的羽毛，顶栏还支持中法双语切换，之后也会陆续挂上博客、单词和 Bricolage 等其他小站。',
      ],
      role: '视觉风格 · 骨骼动效 · 前端实现',
      status: '就在眼前',
      tags: ['React', 'Motion', 'SVG · Crayon', 'BD'],
      accent: 'satchel',
      wash: 'parchment',
      illustration: 'atelier',
      links: [{ label: '回到封面', href: '#couverture' }],
    },
    {
      id: 'turna-endless',
      caseNumber: '03',
      year: '2026',
      title: 'TurnaENDLESS',
      frenchSubtitle: 'AI 导演驱动的无尽语言内容流',
      summary:
        '离线可玩的无尽语言内容流实验。用 AI 导演结合世界状态和 FSRS / BKT 持续生成学习剧集。',
      story: [
        '跳出传统词卡和固定题型。用 AI 导演持续生成鸭侦探事务所、不可能商店、暖心烘焙坊等八个系列的短剧内容。自带三集试播和本地续写。',
        '底层包含 ESL 剧集校验器、双时态世界状态、ts-fsrs 记忆算法和 BKT 能力估计。默认离线 PWA 运行。词义和例句均来自本地词库。',
      ],
      role: '架构设计 · 导演实验 · PWA',
      status: '实验原型',
      tags: ['TypeScript', 'PWA', 'AI Director', 'FSRS · BKT'],
      accent: 'limiter',
      wash: 'mist',
      illustration: 'endless',
      links: [{ label: 'GitHub', href: 'https://github.com/DsDG1/TurnaENDLESS' }],
    },
    {
      id: 'slide-motion',
      caseNumber: '04',
      year: '日常',
      title: '喜欢画 PPT',
      frenchSubtitle: 'OS / UI / UX 复刻 · AE 与 MG 动效',
      summary:
        '喜欢用 PPT 画各种 OS / UI / UX 界面，平时也会做 AE 和 MG 动效。可以去 B 站看看～',
      story: [
        '喜欢把 PPT 当作画图和原型工具。用形状、图层和平滑切换去模仿各类桌面 OS 和移动端 UI / UX 交互细节。',
        '除了画界面外也会用 After Effects 调动效曲线和关键帧，制作一些节奏轻快的动效和 MG 动画。想看成品演示可以去 B 站逛逛！',
      ],
      role: 'PPT 绘制 · UI/UX 复刻 · AE / MG',
      status: '去 B 站看看',
      tags: ['PPT', 'OS / UI / UX', 'After Effects', 'MG 动画'],
      accent: 'ink',
      wash: 'warm',
      illustration: 'ppt',
      links: [{ label: '去 B 站看看', href: BILIBILI_URL }],
    },
  ],
  nowEntries: [
    {
      id: 'thesis',
      category: '挣扎中',
      frenchCategory: '(；´Д`)',
      title: '毕业论文',
      note: '还在一点点抠，慢慢往前挪～',
    },
    {
      id: 'dogfood',
      category: '发展中',
      frenchCategory: '٩(ˊᗜˋ)و',
      title: 'Dogfood 土耳其语',
      note: '一边打磨工具，一边自己用它学！',
    },
    {
      id: 'listening',
      category: '循环中',
      frenchCategory: '♪～',
      title: '简单的音乐',
      note: '不用动脑子，当背景放着就很舒服。',
    },
    {
      id: 'mjj',
      category: '沉迷',
      frenchCategory: '(☆▽☆)',
      title: '黑五的 MJJ',
      note: '刷闪购、看配置、顺手测测线路，停不下来！',
    },
  ],
  feathers: [
    {
      id: 'feather-1',
      planche: '1',
      label: '软软的羽毛',
      locationHint: '「你好呀」页角落',
      whisper: '掉在桌角的那一片～',
    },
    {
      id: 'feather-2',
      planche: '2',
      label: '沾墨的羽毛',
      locationHint: '作品格子之间',
      whisper: '看作品看入迷时掉的。',
    },
    {
      id: 'feather-3',
      planche: '3',
      label: '旅行的羽毛',
      locationHint: '包包旁边',
      whisper: '翻包包时蹭掉的！',
    },
    {
      id: 'feather-4',
      planche: '4',
      label: '晚安羽毛',
      locationHint: '最后一页',
      whisper: '四片都找齐啦，好厉害！',
    },
  ],
  navChapters: [
    { id: 'couverture', roman: '0', label: '封面', frenchTitle: '封面' },
    { id: 'planche-1', roman: '1', label: '关于我', frenchTitle: '你好呀！' },
    { id: 'planche-2', roman: '2', label: '作品', frenchTitle: '做过的东西' },
    { id: 'planche-3', roman: '3', label: '小玩意', frenchTitle: '包里的小玩意' },
    { id: 'planche-4', roman: '4', label: '下次见', frenchTitle: '下次见～' },
  ],
  ui: {
    topBar: {
      navAriaLabel: '站点与语言切换',
      homeTabLabel: 'Corvel',
      homeTabTitle: '回到首页封面',
      comingSoonHint: '筹备中～',
      langGroupAriaLabel: '切换语言',
      langButtonTitle: '切换语言',
      switchToZhLabel: '切换到中文',
      switchToFrLabel: '切换到法语',
    },
    cover: {
      turnCueMain: '翻开看看吧',
      turnCueSub: '往下滑～',
      replayLabel: '重播',
      replayAriaLabel: '重播开场动效',
      crowBodyAria: '轻点小乌鸦 Corvel',
      crowLimiterLeftAria: '左翼手腕装置',
      crowLimiterRightAria: '右翼手腕装置',
      crowSatchelAria: '棕色斜挎包',
    },
    chapterDeck: {
      formatPageTitle: (roman, title) => `第 ${roman} 页 · ${title}`,
      prevNearReady: '即将返回上一话',
      prevTouchHint: '继续下拉返回上一话',
      prevWheelHint: '继续向上滚动返回上一话',
      nextNearReady: '即将进入下一话',
      nextTouchHint: '继续上拉进入下一话',
      nextWheelHint: '继续向下滚动进入下一话',
    },
    sideNav: {
      desktopAriaLabel: '画册目录',
      mobileAriaLabel: '画册章节导航',
      heading: '目录',
      featherUnit: '羽',
      featherButtonTitle: '看看捡到的羽毛',
      featherCountAria: (collected, total) => `已收集 ${collected} / ${total} 根羽毛`,
    },
    planche: {
      formatPageLabel: (roman) => `第 ${roman} 页`,
      defaultFeatherLabel: '拾起掉落的羽毛',
      featherTitle: '捡起这根羽毛',
      featherSfx: '飘呀飘～',
    },
    interludes: {
      satchelTouched: '不、不许乱翻哦！',
      satchelDefault: '要看看我包里有什么吗？',
    },
    about: {
      titleMain: '你好呀！',
      titleSub: '关于我',
      whispers: [
        '英语、日语、法语的单词卡快把包包塞满啦！',
        '嘿嘿，今天也在折腾新东西～',
      ],
      crowAlt: '侧身静立在窗台边的小乌鸦 Corvel',
      deskAlt: '蜡笔手绘台灯、摊开的速写本、炭笔、蜡笔与冒热气的陶瓷杯',
      lexiconAlt: '蜡笔手绘厚词典、红色书签、钢笔尖与飘浮的 A、あ、é 纸片气泡',
      craftAlt: '蜡笔手绘黄铜发条钥匙、齿轮与起飞的纸飞机',
      socialsHeading: '来找我玩呀',
      postmarkLabel: 'HELLO',
      featherLabel: '捡起「你好呀」页角落的羽毛',
      copiedStamp: '复制好啦！',
      emptyStampTag: '空位',
      emptyStampNote: '还没想好贴什么～',
      quoteWrap: (text) => `「${text}」`,
    },
    projects: {
      titleMain: '做过的东西',
      titleSub: '作品',
      peekCrowAlt: '俯身趴在作品画格上边框往下看的小乌鸦 Corvel',
      featherLabel: '捡起作品格子之间的羽毛',
      modalAria: (title) => `${title} 详情画格`,
      closeModalAria: '关闭特写画格',
      turnaAlt: '蜡笔手绘词典、土耳其郁金香茶杯、记忆曲线闪卡与展翅起飞的纸鹤',
      pptAlt:
        '蜡笔手绘层叠 OS 与 PPT 窗口界面、手绘光标、贝塞尔关键帧曲线与几何 MG 动效图形',
      endlessAlt:
        '蜡笔手绘戴着猎鹿帽与围巾的鸭侦探、场记板与漂浮着故事分镜页的无穷大虚线轨迹',
    },
    satchel: {
      titleMain: '包里的小玩意',
      titleSub: '最近在干嘛',
      nowHeading: '最近在干嘛',
      foundHeading: '包里翻出来的',
      featherLabel: '捡起包包旁边的羽毛',
    },
    epilogue: {
      titleMain: '下次见～',
      titleSub: '尾声',
      feathersHeading: '捡到的羽毛',
      allCollectedBadge: '全齐啦！',
      writeMeButton: '给我写信',
      backToCoverButton: '↑ 回到封面',
      copiedMailPrefix: '复制好啦 · ',
      featherLabel: '捡起最后一页的羽毛',
    },
    achievement: {
      ariaLabel: '成就达成：羽毛全部捡齐啦',
      dismissAriaLabel: '关闭成就提示',
      badge: '成就达成',
      sfx: '叮！',
      title: '羽毛全部捡齐啦！',
      description: '四片羽毛都找到啦，你好厉害～',
      viewButton: '去看看 →',
    },
  },
}

const FR_CONTENT: LocalizedAlbumContent = {
  albumMeta: {
    seriesTitle: 'Carnet de Corvel',
    edition: '2026 · Édition dessinée',
    colophonTitle: 'Merci d’avoir feuilleté !',
    email: EMAIL_ADDRESS,
  },
  profile: {
    name: 'Corvel',
    alias: 'Un petit corbeau fou de langues',
    role: 'Lexicographie computationnelle · Langues & Tech',
    location: 'UTC+8',
    status: 'Apprend du vocabulaire & chasse des bugs',
    bioParagraphs: [
      'Étudiant en lexicographie computationnelle appliquée. J’adore bidouiller des projets tech dans tous les sens et apprendre des langues étrangères !',
    ],
    crowAside: 'Coucou ! Moi c’est Corvel ~',
    visualBeats: [
      {
        id: 'lexicon',
        frenchTag: 'Vocabulaire',
        label: 'Anglais · Japonais · Français',
        sfx: 'Frou-frou ~',
        crowWhisper: 'Mes marque-pages débordent dans trois langues !',
      },
      {
        id: 'craft',
        frenchTag: 'Bricolage',
        label: 'Petits jouets techniques',
        sfx: 'Cling-clang !',
        crowWhisper: 'Héhé, encore un nouveau truc sympa à tester !',
      },
    ],
    toolkit: [
      {
        group: 'Langues',
        items: ['English', '日本語', 'Français'],
      },
      {
        group: 'En cours',
        items: ['Lexicographie comp.', 'Bidouille tech'],
      },
    ],
    socials: [
      {
        id: 'github',
        label: 'GitHub',
        frenchHint: 'Atelier code',
        handle: '@DsDG1',
        href: 'https://github.com/DsDG1',
        accent: 'ink',
      },
      {
        id: 'email',
        label: 'Courriel',
        frenchHint: 'M’écrire',
        handle: EMAIL_ADDRESS,
        copyValue: EMAIL_ADDRESS,
        accent: 'crimson',
      },
    ],
  },
  projects: [
    {
      id: 'turna',
      caseNumber: '01',
      year: '2026',
      title: 'Turna',
      frenchSubtitle: 'Application locale pour apprendre le turc',
      summary:
        'Application hors-ligne sans inscription pour apprendre une langue. Moteur FSRS, paquets Anki et dictionnaire turc-chinois intégrés.',
      story: [
        'Pensée pour le hors-ligne et le calme : aucun compte, aucune publicité ni classement. La progression, le carnet d’erreurs et le dictionnaire restent stockés localement sur votre appareil.',
        'Algorithme de répétition espacée FSRS intégré, import direct de paquets Anki (.apkg), éditeur de cours sur ordinateur et tuteur IA optionnel.',
      ],
      role: 'Design · Développement · Éditeur de cours',
      status: 'v0.9.1',
      tags: ['Flutter', 'Rust', 'FSRS · Anki', 'Local-First'],
      accent: 'crimson',
      wash: 'cream',
      illustration: 'turna',
      links: [
        { label: 'Site web', href: 'https://turnalangua.xyz/' },
        { label: 'GitHub', href: 'https://github.com/DsDG1/turna' },
      ],
    },
    {
      id: 'this-site',
      caseNumber: '02',
      year: '2026',
      title: 'Ce site',
      frenchSubtitle: 'Carnet interactif façon BD franco-belge',
      summary:
        'Ce petit carnet illustré que vous feuilletez en ce moment ! Habité par Corvel, qui suit le curseur, et quatre plumes cachées.',
      story: [
        'J’avais envie d’un site personnel qui ressemble moins à un CV classique qu’à un album de BD franco-belge. Construit avec React, Motion et des textures pastel/encre, avec un corbeau articulé sur la couverture.',
        'On peut taquiner Corvel, ramasser les quatre plumes cachées au fil des planches et basculer en un clic entre le chinois et le français.',
      ],
      role: 'Direction visuelle · Animation · Développement',
      status: 'Vous y êtes',
      tags: ['React', 'Motion', 'SVG · Crayon', 'BD'],
      accent: 'satchel',
      wash: 'parchment',
      illustration: 'atelier',
      links: [{ label: 'Retour à la couverture', href: '#couverture' }],
    },
    {
      id: 'turna-endless',
      caseNumber: '03',
      year: '2026',
      title: 'TurnaENDLESS',
      frenchSubtitle: 'Flux infini d’histoires guidé par un réalisateur IA',
      summary:
        'Expérience hors-ligne d’apprentissage par récits infinis : un réalisateur IA génère des épisodes en continu selon l’état du monde et FSRS / BKT.',
      story: [
        'Sortir des cartes mémoire classiques et des exercices figés : un réalisateur IA écrit en continu huit séries courtes (Agence du Canard Détective, Boutique de l’Impossible, Boulangerie Chaleureuse…), avec trois pilotes intégrés et suite générée en local.',
        'Sous le capot : validateur d’épisodes ESL, état du monde bitemporel, mémorisation ts-fsrs et estimation BKT. Fonctionne par défaut en PWA hors-ligne avec lexique et exemples locaux.',
      ],
      role: 'Architecture · Expérience IA · PWA',
      status: 'Prototype',
      tags: ['TypeScript', 'PWA', 'AI Director', 'FSRS · BKT'],
      accent: 'limiter',
      wash: 'mist',
      illustration: 'endless',
      links: [{ label: 'GitHub', href: 'https://github.com/DsDG1/TurnaENDLESS' }],
    },
    {
      id: 'slide-motion',
      caseNumber: '04',
      year: 'Quotidien',
      title: 'Dessiner sur PPT',
      frenchSubtitle: 'Maquettes OS / UI / UX · Motion AE & MG',
      summary:
        'Je recrée des interfaces OS / UI / UX sur PowerPoint et réalise des animations AE / MG. Venez voir sur Bilibili ~',
      story: [
        'PowerPoint me sert d’atelier de dessin et de prototypage : formes, calques et transitions Morphose pour reproduire les détails d’interfaces desktop et mobiles.',
        'En parallèle, j’ajuste des courbes d’animation et des images-clés sur After Effects pour créer des séquences rythmées et du motion design (MG). Rendez-vous sur Bilibili pour voir les vidéos !',
      ],
      role: 'Illustration PPT · UI/UX · AE / MG',
      status: 'Sur Bilibili',
      tags: ['PPT', 'OS / UI / UX', 'After Effects', 'Motion Design'],
      accent: 'ink',
      wash: 'warm',
      illustration: 'ppt',
      links: [{ label: 'Voir sur Bilibili', href: BILIBILI_URL }],
    },
  ],
  nowEntries: [
    {
      id: 'thesis',
      category: 'En lutte',
      frenchCategory: '(；´Д`)',
      title: 'Mémoire de fin d’études',
      note: 'Je le peaufine petit à petit, doucement mais sûrement ~',
    },
    {
      id: 'dogfood',
      category: 'En cours',
      frenchCategory: '٩(ˊᗜˋ)و',
      title: 'Dogfooding en turc',
      note: 'J’améliore mon outil tout en apprenant le turc avec !',
    },
    {
      id: 'listening',
      category: 'En boucle',
      frenchCategory: '♪～',
      title: 'Musique toute simple',
      note: 'Rien de compliqué, juste une douce mélodie en fond sonore.',
    },
    {
      id: 'mjj',
      category: 'Obsession',
      frenchCategory: '(☆▽☆)',
      title: 'Chasse aux VPS (Black Friday)',
      note: 'Guetter les offres flash, comparer les specs, tester les routes… impossible d’arrêter !',
    },
  ],
  feathers: [
    {
      id: 'feather-1',
      planche: '1',
      label: 'Plume toute douce',
      locationHint: 'Coin de « Salut ! »',
      whisper: 'Celle qui s’est posée au coin du bureau ~',
    },
    {
      id: 'feather-2',
      planche: '2',
      label: 'Plume tachée d’encre',
      locationHint: 'Entre les projets',
      whisper: 'Tombée en admirant les cases de trop près.',
    },
    {
      id: 'feather-3',
      planche: '3',
      label: 'Plume de voyage',
      locationHint: 'Près de la sacoche',
      whisper: 'Échappée en fouillant dans la sacoche !',
    },
    {
      id: 'feather-4',
      planche: '4',
      label: 'Plume du soir',
      locationHint: 'Dernière planche',
      whisper: 'Les quatre plumes sont réunies, bravo !',
    },
  ],
  navChapters: [
    { id: 'couverture', roman: '0', label: 'Couverture', frenchTitle: 'Couverture' },
    { id: 'planche-1', roman: '1', label: 'À propos', frenchTitle: 'Salut !' },
    { id: 'planche-2', roman: '2', label: 'Projets', frenchTitle: 'Mes créations' },
    { id: 'planche-3', roman: '3', label: 'Sacoche', frenchTitle: 'Dans ma sacoche' },
    { id: 'planche-4', roman: '4', label: 'Épilogue', frenchTitle: 'À bientôt ~' },
  ],
  ui: {
    topBar: {
      navAriaLabel: 'Navigation des sites et langues',
      homeTabLabel: 'Corvel',
      homeTabTitle: 'Retour à la couverture',
      comingSoonHint: 'Bientôt ~',
      langGroupAriaLabel: 'Changer de langue',
      langButtonTitle: 'Changer de langue',
      switchToZhLabel: 'Passer en chinois',
      switchToFrLabel: 'Passer en français',
    },
    cover: {
      turnCueMain: 'Ouvrir le carnet',
      turnCueSub: 'Défiler ~',
      replayLabel: 'Rejouer',
      replayAriaLabel: 'Rejouer l’animation d’ouverture',
      crowBodyAria: 'Tapoter le petit corbeau Corvel',
      crowLimiterLeftAria: 'Bracelet de l’aile gauche',
      crowLimiterRightAria: 'Bracelet de l’aile droite',
      crowSatchelAria: 'Sacoche en cuir brun',
    },
    chapterDeck: {
      formatPageTitle: (roman, title) => `Planche ${roman} · ${title}`,
      prevNearReady: 'Planche précédente imminente',
      prevTouchHint: 'Tirez encore pour remonter',
      prevWheelHint: 'Continuez vers le haut pour revenir',
      nextNearReady: 'Planche suivante imminente',
      nextTouchHint: 'Tirez encore pour tourner la page',
      nextWheelHint: 'Continuez vers le bas pour avancer',
    },
    sideNav: {
      desktopAriaLabel: 'Sommaire du carnet',
      mobileAriaLabel: 'Navigation des planches',
      heading: 'Sommaire',
      featherUnit: 'Pl.',
      featherButtonTitle: 'Voir les plumes ramassées',
      featherCountAria: (collected, total) =>
        `${collected} sur ${total} plumes ramassées`,
    },
    planche: {
      formatPageLabel: (roman) => `Planche ${roman}`,
      defaultFeatherLabel: 'Ramasser la plume tombée',
      featherTitle: 'Ramasser cette plume',
      featherSfx: 'Frou-frou ~',
    },
    interludes: {
      satchelTouched: 'I-interdit de fouiller !',
      satchelDefault: 'Tu veux voir ce qu’il y a dans ma sacoche ?',
    },
    about: {
      titleMain: 'Salut !',
      titleSub: 'À propos',
      whispers: [
        'Mes fiches d’anglais, de japonais et de français débordent du sac !',
        'Héhé, je bricole encore un nouveau truc aujourd’hui ~',
      ],
      crowAlt: 'Le petit corbeau Corvel posé de profil sur le rebord de fenêtre',
      deskAlt:
        'Illustration au pastel gras d’une lampe, d’un carnet ouvert, de fusains, de crayons et d’une tasse fumante',
      lexiconAlt:
        'Illustration au pastel gras d’un gros dictionnaire, d’un ruban rouge, d’une plume et de petits papiers A, あ, é',
      craftAlt:
        'Illustration au pastel gras d’une clé à ressort en laiton, d’engrenages et d’un avion en papier',
      socialsHeading: 'Venez me faire coucou',
      postmarkLabel: 'SALUT',
      featherLabel: 'Ramasser la plume dans le coin de la planche « Salut ! »',
      copiedStamp: 'Copié !',
      emptyStampTag: 'Libre',
      emptyStampNote: 'Pas encore décidé ~',
      quoteWrap: (text) => `« ${text} »`,
    },
    projects: {
      titleMain: 'Mes créations',
      titleSub: 'Projets',
      peekCrowAlt:
        'Le petit corbeau Corvel penché sur la bordure supérieure de la planche des projets',
      featherLabel: 'Ramasser la plume entre les cases des projets',
      modalAria: (title) => `Détails de ${title}`,
      closeModalAria: 'Fermer la vue détaillée',
      turnaAlt:
        'Illustration au pastel gras d’un dictionnaire, d’un verre de thé turc, de cartes mémoire et d’une grue en papier',
      pptAlt:
        'Illustration au pastel gras de fenêtres OS et PPT superposées, d’un curseur dessiné, de courbes de Bézier et de formes animées',
      endlessAlt:
        'Illustration au pastel gras d’un canard détective à chapeau et écharpe, d’un clap et de pages de storyboard sur une boucle infinie',
    },
    satchel: {
      titleMain: 'Dans ma sacoche',
      titleSub: 'En ce moment',
      nowHeading: 'En ce moment',
      foundHeading: 'Trouvé dans le sac',
      featherLabel: 'Ramasser la plume près de la sacoche',
    },
    epilogue: {
      titleMain: 'À bientôt ~',
      titleSub: 'Épilogue',
      feathersHeading: 'Plumes ramassées',
      allCollectedBadge: 'Complet !',
      writeMeButton: 'M’écrire',
      backToCoverButton: '↑ Retour à la couverture',
      copiedMailPrefix: 'Copié · ',
      featherLabel: 'Ramasser la plume de la dernière planche',
    },
    achievement: {
      ariaLabel: 'Succès débloqué : toutes les plumes sont réunies',
      dismissAriaLabel: 'Fermer la notification',
      badge: 'Succès',
      sfx: 'Ding !',
      title: 'Toutes les plumes réunies !',
      description: 'Les quatre plumes sont au complet, bravo ~',
      viewButton: 'Voir →',
    },
  },
}

const CONTENT_BY_LOCALE: Record<Locale, LocalizedAlbumContent> = {
  zh: ZH_CONTENT,
  fr: FR_CONTENT,
}

export function getAlbumContent(locale: Locale): LocalizedAlbumContent {
  return CONTENT_BY_LOCALE[locale]
}
