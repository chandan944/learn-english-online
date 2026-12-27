import type { GrammarChapterId } from '../../data/pathTypes';

export interface LocalizedPath120ChapterText {
  title: string;
  shortTitle: string;
  summary: string;
}

export const PATH120_CHAPTERS_ZH: Record<GrammarChapterId, LocalizedPath120ChapterText> = {
  g_present: {
    title: '现在时态与祈使句',
    shortTitle: '现在时',
    summary: '日常习惯、客观事实、否定与疑问转换、正在进行动作及祈使指令。',
  },
  g_past: {
    title: '过去时态与往昔习惯',
    shortTitle: '过去时',
    summary: '明确过去动作、现在完成与现在的关联、过去完成时间线及 used to / would。',
  },
  g_future: {
    title: '将来表达与时间线',
    shortTitle: '将来时',
    summary: 'going to 既定计划、will 临场决定与承诺、时刻表现在时、将来完成与过去将来。',
  },
  g_passive: {
    title: '被动语态全方位掌握',
    shortTitle: '被动语态',
    summary: '现在、过去、将来、情态动词被动及新闻客观报道和使役结构。',
  },
  g_conditionals: {
    title: '条件句、愿望与遗憾',
    shortTitle: '条件与假设',
    summary: '零类、第一、第二、第三及混合条件句，可能性探讨与 wish / if only 懊悔。',
  },
  g_questions: {
    title: '疑问句、反意附问与简答',
    shortTitle: '疑问与简答',
    summary: '助动词倒装、核心疑问词、主语 vs 宾语问句、委婉间接问句与回声附问。',
  },
  g_reported: {
    title: '间接引语与转述问句',
    shortTitle: '间接引语',
    summary: '时态回退规律、时空与代词转换、精准转述动词、否定叮嘱及转述问句。',
  },
  g_verbs_modals: {
    title: '动词类型、短语与情态动词',
    shortTitle: '动词与情态',
    summary: '动态与状态动词、动名词与不定式搭配、可拆短语动词、义务禁止与逻辑推断。',
  },
  g_nouns_det: {
    title: '冠词、限定词与名词体系',
    shortTitle: '冠词与名词',
    summary: 'a / an / the 冠词法则、指示代词、可数与不可数计量、主谓一致与数量概数。',
  },
  g_pronouns_rel: {
    title: '代词、定语从句与强调倒装',
    shortTitle: '代词与从句',
    summary: '反身与不定代词、限定/非限定定语从句、It 强调句、正式倒装、省略与替代。',
  },
  g_adj_adv: {
    title: '形容词、副词与程度比较',
    shortTitle: '形副与比较',
    summary: '多项形容词排序、极限形容词、比较级与最高级、方式/频率副词、so/such 与 too/enough。',
  },
  g_prep_discourse: {
    title: '介词、连词与高阶话语衔接',
    shortTitle: '介词与语篇',
    summary: '时空与固定依存介词、并列与从属连词、词缀构词、缓冲委婉与自然地道对话。',
  },
};
