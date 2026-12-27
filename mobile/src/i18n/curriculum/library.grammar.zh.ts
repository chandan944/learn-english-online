import type {
  GrammarStudioLocale,
  LocalizedGrammarBlueprint,
  LocalizedGrammarSection,
} from './library.grammar';

export const ZH_GRAMMAR_UI: GrammarStudioLocale = {
  cardsTabFmt: (solved, total) => `语法卡片 (${solved}/${total})`,
  mapTabFmt: (count) => `全部主题 (${count})`,
  allBlueprintsFmt: (count) => `全部语法蓝图 (${count})`,
  deductionTitle: '你有多确定？(情态动词推测)',
  deductionModes: {
    cant: "0% Can't be",
    might: '50% Might be',
    must: '99% Must be',
  },
  deductionHints: {
    cant: '0% 绝对不可能：那不可能是山姆（他在东京呢！）——否定推测用 "can\'t be"，绝不用 "mustn\'t be"。',
    might: '50% 不太确定：她此刻也许正在火车上（用 "might be" 表猜测）。',
    must: '99% 极有把握：工位灯亮着，他肯定在办公室加班（用 "must be" 表高确定推测）。',
  },
  checkPrefix: '自测：',
};

export const ZH_GRAMMAR_BLUEPRINTS: Record<string, LocalizedGrammarBlueprint> = {
  g1: {
    title: '现在进行时 (Present Continuous)',
    tip: '描述此时此刻正在进行的动作或暂时的穿着状态，英语必须使用 am/is/are + 动词-ing，不能只用“在”加原形。',
    exampleNative: '她今天正穿着一件鲜艳的黄色外套。',
  },
  g2: {
    title: '比较级构成 (-er / more)',
    tip: '短形容词直接加 -er (faster)，多音节长词前加 more (more comfortable)；切忌同时堆砌“more faster”！',
    exampleNative: '火车比公交车既更快又更舒适。',
  },
  g3: {
    title: '过去式一般疑问句 (Did + 动词原形)',
    tip: '一旦句首借用了助动词 Did 表示过去，后面的实义动词必须恢复原形（Did you visit，绝不说 visited）。',
    exampleNative: '你昨天去参观科学博物馆了吗？',
  },
  g4: {
    title: '将来时对比：Going to 与 Will',
    tip: '早已安排妥当的计划用 going to；说话当场临时起意、顺手帮忙决定用 will (\'ll)。',
    exampleNative: '我打算周五飞往罗马。——等等，我这就去拿我的大衣！',
  },
  g5: {
    title: '第一条件句 (真实将来可能)',
    tip: '紧记“主将从现”法则：if 条件从句中用一般现在时（如 rains），绝不用 will；主句才用 will。',
    exampleNative: '如果明天下雨，我们就改去参观艺术博物馆。',
  },
  g6: {
    title: '现在完成时：生活经历 (have/has + V3)',
    tip: '强调截至目前为止的人生经历（不写具体过去几点）；“去过且已回来”用 been，不能用 gone。',
    exampleNative: '你曾经乘过潜水艇吗？',
  },
  g7: {
    title: '被动语态聚焦 (Passive Voice)',
    tip: '当承受动作的事物比执行者更重要（或执行者未知/无需说明）时，用 be + 过去分词 (V3)。',
    exampleNative: '这些木椅都是在京都手工制作的。',
  },
  g8: {
    title: '第二条件句与 C1 否定倒装 (Inversion)',
    tip: '与现在事实相反的假设用 If + 过去式 ... would；以 Rarely/Seldom 等否定词开头时，助动词要倒装到主语前面！',
    exampleNative: '要是我能流利地讲五门语言，我就会去联合国工作。',
  },
  g9: {
    title: '过去的习惯 (Used to)',
    tip: '指过去常做而现在已不再做的事；改否定或疑问时去掉词尾 d：didn\'t use to / Did you use to。',
    exampleNative: '我以前每天晚上都玩电子游戏，但现在改学英语了。',
  },
  g10: {
    title: '逻辑推测情态动词 (Deduction)',
    tip: '有证据的 99% 肯定推测用 must be；它的反义（0% 绝不可能）固定是 can\'t be，切勿误用 mustn\'t be。',
    exampleNative: '敲门的绝对不可能是山姆——他今天人还在京都呢！',
  },
  g11: {
    title: '定语从句关系词 (Who / Which / Where)',
    tip: '修饰人用 who，修饰物用 which/that；如果先行词是地点且从句在其中发生动作（缺少地点状语），改用 where。',
    exampleNative: '这就是那家我们买过新鲜牛角包的面包店。',
  },
  g12: {
    title: '间接引语与时态后移 (Reported Speech)',
    tip: '动词 tell 后面必须跟听话人 (told me)，而 say 后面不能直接加人名或宾格 (只能说 said that / said to me)。',
    exampleNative: '“我正忙着呢。” -> 他告诉我他那会儿很忙。',
  },
  g13: {
    title: '第三条件句：对过去的遗憾 (Third Conditional)',
    tip: '设想已无法改变的过去另一番结果：If + had + V3 ... would have + V3（从句中绝不能加 would）。',
    exampleNative: '要是我们当时早点出发，早就赶上那班轮渡了。',
  },
  g14: {
    title: '强调句式 (What-Cleft Sentences)',
    tip: '对应 U87：用 "What ... is/was ..." 把句尾最核心的信息凸现出来，表达更有力度。',
    exampleNative: '让视觉学习事半功倍的秘诀，正是即时的语境画面。',
  },
  g15: {
    title: '将来完成时 (Future Perfect)',
    tip: '描述截止到将来某个时间点（如 by Friday）之前必定已完成的事：will have + 过去分词 (V3)。',
    exampleNative: '到周五晚上为止，我们将已经完成全部关卡。',
  },
  g16: {
    title: '愿望与懊悔 (Wish + Past / had + V3)',
    tip: '表达与现在现实不符的心愿用 Wish + 过去式；后悔过去做错或没做的事用 Wish + had + V3。',
    exampleNative: '真希望我能流利说日语！昨天我真后悔当时没带伞。',
  },
  g17: {
    title: '反意疑问句 (Question Tags)',
    tip: '英文不能一律用 "right?"：遵循“前肯后否、前否后肯”，并重复前句同款助动词（如 have / don\'t / is）。',
    exampleNative: '你以前去过伦敦，对吧？',
  },
  g18: {
    title: '可拆分的短语动词 (Separable Phrasals)',
    tip: '宾语是代词（it / them）时，必须严格插在动词与介副词中间：只能说 "Turn it off"，绝不说 "Turn off it"！',
    exampleNative: '睡觉前记得关灯，也就是 "Turn it off"。',
  },
  g19: {
    title: '同级比较 (as ... as)',
    tip: '两个 as 中间只放形容词或副词原级（cold / clear），千万不可多加 -er 或 more。',
    exampleNative: '这条音频轨道听起来和专业录音棚录制的一样清晰。',
  },
  g20: {
    title: 'Too 与 Enough 的语序差异',
    tip: '核心位置法则：enough 置于形容词/副词之后（warm enough），却置于名词之前（enough time）！',
    exampleNative: '包确实太重了，不过我们力气够大，而且还有充足的时间。',
  },
  g21: {
    title: '现在与过去被动语态',
    tip: '对应 U24：当焦点是受事物品而非动作人时，用物体作主语接 is/was/were + V3。',
    exampleNative: '这些精致的插画由手工绘制，并于昨天上传。',
  },
  g22: {
    title: 'Used to 的否定与疑问变形',
    tip: '对应 U15：借助了 did 之后，use 末尾的 -d 一定要去掉：Did she use to...? / didn\'t use to。',
    exampleNative: '过去每个下雨的早晨，我常常走路去上小学。',
  },
  g23: {
    title: '情态推测三阶 (Must / Might / Can\'t)',
    tip: '对应 U61：线索充足几乎肯定用 must be；五五开不确定用 might be；依据证据判定绝无可能用 can\'t be。',
    exampleNative: '他的雨伞一直在滴水——外面现在肯定在下雨！',
  },
  g24: {
    title: '关系副词辨析 (Who / Which / Where)',
    tip: '对应 U81：表示“在那个地方做某事”要用 where，而不是 which（除非句尾保留了介词 in）。',
    exampleNative: '这就是那座我曾学会 1,500 个单词的安静图书馆。',
  },
  g25: {
    title: '委婉间接问句 (切记陈述语序)',
    tip: '对应 U38：接在 "Could you tell me..." 后面的从句不倒装，必须保持“主语 + 动词”语序（where the station is）。',
    exampleNative: '请问您能告诉我火车站在哪里吗？',
  },
  g26: {
    title: '将来里程碑句式 (will have + V3)',
    tip: '对应 U21：无论主语是单数还是复数，will 后面永远跟原形 have，切莫误写成 will has！',
    exampleNative: '到了十二月，我们就已经掌握超过 1,500 个英语单词了。',
  },
};

export const ZH_GRAMMAR_SECTIONS: LocalizedGrammarSection[] = [
  { title: '现在与过去时态根基', summary: '一般现在/进行时、祈使句、一般过去时、现在完成时与 used to。' },
  { title: '将来时、被动语态与条件句', summary: 'Going to / Will、将来完成时、被动转换及三大条件从句。' },
  { title: '各类问句构造与间接引语', summary: '主宾疑问句、反意疑问句、礼貌间接提问与时态后移。' },
  { title: '动词类别、短语动词与情态推测', summary: '动作与状态动词、可拆短语动词及证据推测强弱度。' },
  { title: '限定词、从句网络与高阶句法', summary: '冠词与量词、定语从句、强调句式与否定词倒装。' },
  { title: '形容词副词、语篇连接与交际流利度', summary: '比较等级、方式副词、高频介词与自然对话承接。' },
];
