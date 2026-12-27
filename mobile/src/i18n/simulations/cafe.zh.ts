import type { CafeLocalePack } from './cafe.localized';

export const ZH_CAFE_LOCALE: CafeLocalePack = {
  stepLabels: ['问候', '饮品', '杯型', '甜点', '结账', '完成'],
  roleTitle: 'MAYA · 咖啡师',
  youSpeakLabel: '轮到你说了（点击英文练习）',
  initialPromptNative: '点击柜台小铃铛，或选择下方英文问候开始点单。',
  actionPrompts: {
    step0: '第1步：按响柜台铃铛或向咖啡师问好',
    step1: '第2步：在吧台选一杯现调咖啡、冰茶或果汁',
    step2: '第3步：尝试不同杯型尺寸并点击确认',
    step3: '第4步：从橱窗选择手工可颂、玛芬或甜甜圈（+$2）',
    step4: '第5步：选择堂食或外带，再用银行卡或现金付款',
  },
  greetCards: [
    { title: '摇铃并热情问早安', english: 'Hi Maya! Good morning!' },
    { title: '礼貌示意可以点单', english: 'Hello! I am ready to order, please.' },
  ],
  drinks: {
    coffee: { label: 'Hot Coffee', native: '热美式咖啡' },
    tea: { label: 'Iced Tea', native: '柠檬冰红茶' },
    juice: { label: 'Orange Juice', native: '鲜榨橙汁' },
  },
  sizes: {
    small: { label: 'Small · $3', confirm: '确定小杯 (Small)' },
    medium: { label: 'Medium · $4', confirm: '确定中杯 (Medium)' },
    large: { label: 'Large · $5', confirm: '确定大杯 (Large)' },
  },
  snacks: {
    croissant: { label: 'Croissant', native: '黄油牛角可颂' },
    muffin: { label: 'Muffin', native: '蓝莓松饼玛芬' },
    donut: { label: 'Donut', native: '糖霜甜甜圈' },
    none: { label: 'No Snack', native: '暂不加甜点' },
  },
  dine: {
    here: '在店里喝 (For Here)',
    togo: '打包带走 (To Go)',
  },
  pay: {
    tapCard: '刷卡感应支付',
    payCash: '用现金付款 (Cash)',
    totalLabel: '应付总额',
    handedLabel: '已付现金',
    changeLabel: '应找零钱',
    needMoreLabel: '还差金额',
    clear: '清零重选',
    handCashBtn: '递出纸币付款',
    addMoreBtn: '补足应付总额',
  },
  baristaGuides: {
    afterGreet: '欢迎光临！现在点击咖啡机、冰茶或鲜橙汁，为你现做饮品吧。',
    afterDrink: '正在为你倾倒美味饮品！请选择 Small（小杯）、Medium（中杯）或 Large（大杯）。',
    afterSize: '杯型记好啦！要不要再搭配一个现烤点心？不吃可以点 No Snack。',
    afterSnack: '马上就好！选堂食（For Here）还是打包（To Go），然后刷卡或付现。',
    done: '太棒了！你用自然地道的英语完成了整套点单和结账流程。',
  },
  completeBanner: '实景模拟顺利通关！学会全流程地道英语点单 (+50 XP)。',
  replayHeading: '整段对话复听（点击任意台词跟读）',
  newSimBtn: '再来一轮点单',
  shareChatBtn: '分享到聊天练口语',
};
