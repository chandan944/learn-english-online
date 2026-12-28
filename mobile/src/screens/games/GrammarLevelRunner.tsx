import React, { useMemo, useState } from 'react';
import { Image, Pressable, StyleSheet, Text, View } from 'react-native';
import {
  IconBook,
  IconCheck,
  IconChevronRight,
  IconMessage,
  IconPuzzle,
  IconRefresh,
  IconTarget,
  IconVolume,
} from '../../components/Icons';
import {
  EpisodeVisualArt,
  MechanicTagChip,
} from '../../components/path/EpisodeVisualArt';
import {
  FormulaJigsawStrip,
  HighlightedSentence,
  InteractiveVisualLab,
  ReadingArtifactCard,
  type LabUiLabels,
} from '../../components/path/GrammarVisualLabs';
import { speakText, tapHaptic } from '../../core/adapters';
import { GRAMMAR_120_CHAPTER_MAP } from '../../data/path120';
import { PATH_CHAPTER_BANNERS } from '../../data/path120/pathArt';
import type { GrammarDrill, GrammarLevelUnit, PicMatchChoice } from '../../data/path120/types';
import { useI18n } from '../../i18n/I18nContext';
import type { SourceLanguage } from '../../i18n/types';
import { CEFR_PALETTE, COLORS, FONTS, RADIUS } from '../../theme/tokens';
import { resolveChapterColor, ui } from '../../theme/ui';

export interface LocalizedPath120UnitHint {
  title: string;
  subtitle: string;
  ruleSummary?: string;
  bridgeTitle?: string;
  bridgeNote?: string;
  chatPrompt?: string;
}

interface GrammarLevelRunnerProps {
  unit: GrammarLevelUnit;
  completed: boolean;
  localized?: LocalizedPath120UnitHint | null;
  onComplete: (code: string) => void;
  onPracticeInChat: (prompt: string) => void;
  onOpenLinkedScene?: (sceneCode: string) => void;
  onNextLevel?: () => void;
  onBackToPath?: () => void;
}

function shouldStackChoices(choices: PicMatchChoice[]): boolean {
  return choices.length === 3 || choices.some((c) => c.text.length > 22);
}

function deterministicShuffle(words: string[], seedStr: string): string[] {
  if (words.length <= 1) return [...words];
  const arr = [...words];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i += 1) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i -= 1) {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    const j = seed % (i + 1);
    const tmp = arr[i];
    arr[i] = arr[j];
    arr[j] = tmp;
  }
  if (arr.join(' ') === words.join(' ') && arr.length >= 2) {
    const tmp = arr[0];
    arr[0] = arr[arr.length - 1];
    arr[arr.length - 1] = tmp;
  }
  return arr;
}

interface RunnerHints {
  tabDiscover: string;
  tabLab: string;
  tabPractice: string;
  goToLab: string;
  goToPractice: string;
  ruleLabel: string;
  formulaLabel: string;
  examplesLabel: string;
  bridgeLabel: string;
  practiceLabel: string;
  tapWordsHint: string;
  completeCta: string;
  bonusScene: string;
  nextLevel: string;
  backToPath: string;
  listenPrompt: string;
  wrongHint: string;
  kindLabels: {
    pic_match: string;
    word_spot: string;
    gap: string;
    fix: string;
    choice: string;
    transform: string;
    pair_check: string;
    listen_pick: string;
    order: string;
  };
  labLabels: LabUiLabels;
}

function resolveRunnerHints(
  lang: SourceLanguage,
  completed: boolean,
  code: string
): RunnerHints {
  if (lang === 'hi') {
    return {
      tabDiscover: '1. समझें (Visuals)',
      tabLab: '2. विज़ुअल लैब',
      tabPractice: '3. अभ्यास',
      goToLab: 'इंटरैक्टिव विज़ुअल लैब खोलें ->',
      goToPractice: 'अभ्यास शुरू करें ->',
      ruleLabel: 'व्याकरण का नियम (Grammar Rule)',
      formulaLabel: 'जigsaw वाक्य बनावट',
      examplesLabel: 'सचित्र उदाहरण और आम गलतियाँ',
      bridgeLabel: 'हिन्दी -> अंग्रेज़ी तुलना',
      practiceLabel: 'इंटरैक्टिव अभ्यास',
      tapWordsHint: 'सही वाक्य बनाने के लिए शब्दों पर टैप करें:',
      completeCta: completed ? 'दोबारा पूरा करें (Review Done)' : `स्तर ${code} पूरा करें (+50 XP)`,
      bonusScene: 'बोनस विज़ुअल गेम खेलें',
      nextLevel: 'अगले स्तर पर जाएँ',
      backToPath: 'सीखने के पथ पर लौटें',
      listenPrompt: 'सुनकर सही चित्र चुनें:',
      wrongHint: 'फिर से कोशिश करें — चित्र और नियम देखें!',
      kindLabels: {
        pic_match: 'चित्र मिलान',
        word_spot: 'गलत शब्द सुधारें',
        gap: 'रिक्त स्थान भरें',
        fix: 'गलती सुधारें',
        choice: 'सही चुनें',
        transform: 'वाक्य बदलें',
        pair_check: 'सही/गलत जोड़ी',
        listen_pick: 'सुनकर चुनें',
        order: 'शब्द क्रम',
      },
      labLabels: {
        tapToListen: 'सुनने के लिए टैप करें',
        tapNodeHint: 'टाइमलाइन के हर बिंदु पर टैप करें',
        flipBtnLabel: 'रूपांतरण बदलें (Flip)',
        combosBuiltLabel: 'बने वाक्य',
        tapCardHint: 'सुनने के लिए किसी भी कार्ड पर टैप करें',
        readingTag: 'असली संदर्भ (Context)',
      },
    };
  }
  if (lang === 'de') {
    return {
      tabDiscover: '1. Entdecken',
      tabLab: '2. Visual-Labor',
      tabPractice: '3. Üben',
      goToLab: 'Zum interaktiven Labor ->',
      goToPractice: 'Jetzt üben ->',
      ruleLabel: 'Grammatikregel',
      formulaLabel: 'Satzbau-Puzzle',
      examplesLabel: 'Bildbeispiele & typische Fehler',
      bridgeLabel: 'Deutsch -> Englisch Brücke',
      practiceLabel: 'Interaktive Übungen',
      tapWordsHint: 'Tippe die Wörter in der richtigen Reihenfolge an:',
      completeCta: completed ? 'Wiederholung abschließen' : `Level ${code} abschließen (+50 XP)`,
      bonusScene: 'Bonus-Szenenspiel öffnen',
      nextLevel: 'Nächstes Level',
      backToPath: 'Zurück zum Lernpfad',
      listenPrompt: 'Anhören und passendes Bild wählen:',
      wrongHint: 'Noch nicht ganz — prüfe Bild und Satzmuster!',
      kindLabels: {
        pic_match: 'Bild-Match',
        word_spot: 'Fehler antippen',
        gap: 'Lücke füllen',
        fix: 'Fehler korrigieren',
        choice: 'Richtig wählen',
        transform: 'Satz umformen',
        pair_check: 'Satz-Check',
        listen_pick: 'Hören & Wählen',
        order: 'Wortstellung',
      },
      labLabels: {
        tapToListen: 'Zum Anhören tippen',
        tapNodeHint: 'Tippe jeden Zeitmarker an',
        flipBtnLabel: 'Form wechseln',
        combosBuiltLabel: 'Gehörte Sätze',
        tapCardHint: 'Tippe eine Szene zum Anhören an',
        readingTag: 'KONTEXT',
      },
    };
  }
  if (lang === 'zh') {
    return {
      tabDiscover: '1. 图解规则',
      tabLab: '2. 互动实验室',
      tabPractice: '3. 闯关练习',
      goToLab: '进入互动语法实验室 ->',
      goToPractice: '开始视觉闯关 ->',
      ruleLabel: '语法核心规则',
      formulaLabel: '拼图句型结构',
      examplesLabel: '图解例句与误区对照',
      bridgeLabel: '中文 -> 英语对比提示',
      practiceLabel: '多样互动练习',
      tapWordsHint: '按正确语序点击下方单词组句：',
      completeCta: completed ? '再次复习本关' : `完成第 ${code} 关 (+50 XP)`,
      bonusScene: '打开趣味场景小游戏',
      nextLevel: '进入下一关',
      backToPath: '返回 120 关学习路径',
      listenPrompt: '点击播放录音，选出匹配场景：',
      wrongHint: '再想一想，参考图片和公式再试一次！',
      kindLabels: {
        pic_match: '看图选句',
        word_spot: '点击纠错',
        gap: '看图填空',
        fix: '修改病句',
        choice: '选择正确',
        transform: '句型转换',
        pair_check: '正误辨析',
        listen_pick: '听音选图',
        order: '连词成句',
      },
      labLabels: {
        tapToListen: '点击朗读',
        tapNodeHint: '点击时间轴节点查看',
        flipBtnLabel: '一键切换句式',
        combosBuiltLabel: '已组合句子',
        tapCardHint: '点击任意场景卡片发音',
        readingTag: '真实语境',
      },
    };
  }
  if (lang === 'es') {
    return {
      tabDiscover: '1. Descubrir',
      tabLab: '2. Lab Visual',
      tabPractice: '3. Práctica',
      goToLab: 'Abrir laboratorio visual ->',
      goToPractice: 'Ir a la práctica ->',
      ruleLabel: 'REGLA GRAMATICAL',
      formulaLabel: 'ESTRUCTURA EN BLOQUES',
      examplesLabel: 'EJEMPLOS ILUSTRADOS Y ERRORES',
      bridgeLabel: 'PUENTE ESPAÑOL -> INGLÉS',
      practiceLabel: 'RETO INTERACTIVO',
      tapWordsHint: 'Toca las palabras en orden para formar la frase:',
      completeCta: completed ? 'Repasar de nuevo' : `Completar ${code} (+50 XP)`,
      bonusScene: 'Abrir escena visual extra',
      nextLevel: 'Siguiente nivel',
      backToPath: 'Volver a la ruta de 120 niveles',
      listenPrompt: 'Escucha y elige la escena correcta:',
      wrongHint: 'Casi — revisa la imagen y el patrón de color.',
      kindLabels: {
        pic_match: 'Imagen y frase',
        word_spot: 'Corrige el error',
        gap: 'Completa el hueco',
        fix: 'Detecta el fallo',
        choice: 'Elige la correcta',
        transform: 'Transformar frase',
        pair_check: 'Doble chequeo',
        listen_pick: 'Escucha y elige',
        order: 'Ordenar palabras',
      },
      labLabels: {
        tapToListen: 'Toca para escuchar',
        tapNodeHint: 'Toca cada marcador temporal',
        flipBtnLabel: 'Cambiar forma',
        combosBuiltLabel: 'Frases creadas',
        tapCardHint: 'Toca cada escena para oírla',
        readingTag: 'LECTURA REAL',
      },
    };
  }
  if (lang === 'ar') {
    return {
      tabDiscover: '1. استكشف',
      tabLab: '2. المختبر المرئي',
      tabPractice: '3. التدريب',
      goToLab: 'افتح المختبر التفاعلي ->',
      goToPractice: 'ابدأ التحديات الآن ->',
      ruleLabel: 'القاعدة النحوية',
      formulaLabel: 'بنية الجملة بالتركيب',
      examplesLabel: 'أمثلة مصورة وأخطاء شائعة',
      bridgeLabel: 'مقارنة: العربية -> الإنجليزية',
      practiceLabel: 'تدريبات تفاعلية متنوعة',
      tapWordsHint: 'اضغط على الكلمات بالترتيب الصحيح لتكوين الجملة:',
      completeCta: completed ? 'إعادة مراجعة المستوى' : `إتمام المستوى ${code} (+50 XP)`,
      bonusScene: 'تشغيل لعبة المشهد الإضافية',
      nextLevel: 'الانتقال إلى المستوى التالي',
      backToPath: 'العودة إلى مسار 120 مستوى',
      listenPrompt: 'استمع واختر المشهد المطابق:',
      wrongHint: 'حاول مجدداً — راجع الصورة ونمط الألوان أعلاه!',
      kindLabels: {
        pic_match: 'طابق الصورة',
        word_spot: 'أصلح الكلمة',
        gap: 'أكمل الفراغ',
        fix: 'صحح الخطأ',
        choice: 'اختر الصحيح',
        transform: 'حوّل الجملة',
        pair_check: 'فحص سريع',
        listen_pick: 'استمع واختر',
        order: 'ترتيب الكلمات',
      },
      labLabels: {
        tapToListen: 'اضغط للاستماع',
        tapNodeHint: 'اضغط على نقاط الخط الزمني',
        flipBtnLabel: 'اقلب الصيغة',
        combosBuiltLabel: 'جمل تم تكوينها',
        tapCardHint: 'اضغط على أي مشهد للاستماع',
        readingTag: 'سياق واقعي',
      },
    };
  }
  if (lang === 'fr') {
    return {
      tabDiscover: '1. Découvrir',
      tabLab: '2. Labo Visuel',
      tabPractice: '3. Pratique',
      goToLab: 'Ouvrir le labo visuel ->',
      goToPractice: 'Lancer les défis ->',
      ruleLabel: 'RÈGLE DE GRAMMAIRE',
      formulaLabel: 'STRUCTURE EN PUZZLE',
      examplesLabel: 'EXEMPLES ILLUSTRÉS ET PIÈGES',
      bridgeLabel: 'PONT FRANÇAIS -> ANGLAIS',
      practiceLabel: 'ARÈNE INTERACTIVE',
      tapWordsHint: 'Touchez les mots dans le bon ordre pour former la phrase :',
      completeCta: completed ? 'Refaire la révision' : `Terminer ${code} (+50 XP)`,
      bonusScene: 'Ouvrir le jeu visuel bonus',
      nextLevel: 'Niveau suivant',
      backToPath: 'Retour au parcours (120 niveaux)',
      listenPrompt: 'Écoutez puis choisissez la scène :',
      wrongHint: 'Pas tout à fait — regardez l’image et les blocs.',
      kindLabels: {
        pic_match: 'Image & phrase',
        word_spot: 'Corrigez l’erreur',
        gap: 'Compléter',
        fix: 'Corriger',
        choice: 'Choisir',
        transform: 'Transformer',
        pair_check: 'Vrai ou faux',
        listen_pick: 'Écouter & choisir',
        order: 'Ordre des mots',
      },
      labLabels: {
        tapToListen: 'Touchez pour écouter',
        tapNodeHint: 'Touchez chaque point temporel',
        flipBtnLabel: 'Basculer la forme',
        combosBuiltLabel: 'Phrases créées',
        tapCardHint: 'Touchez chaque carte pour écouter',
        readingTag: 'TEXTE RÉEL',
      },
    };
  }
  return {
    tabDiscover: '1. Discover',
    tabLab: '2. Visual Lab',
    tabPractice: '3. Practice',
    goToLab: 'Explore Visual Lab ->',
    goToPractice: 'Start Interactive Challenges ->',
    ruleLabel: 'GRAMMAR RULE',
    formulaLabel: 'HOW TO FORM (JIGSAW PATTERN)',
    examplesLabel: 'ILLUSTRATED EXAMPLES & CONTRASTS',
    bridgeLabel: 'LANGUAGE BRIDGE',
    practiceLabel: 'PRACTICE ARENA',
    tapWordsHint: 'Tap words in order to assemble the sentence:',
    completeCta: completed ? 'Complete Review Again' : `Complete ${code} (+50 XP)`,
    bonusScene: 'Play Interactive Scene Mini-Game',
    nextLevel: 'Continue to Next Level',
    backToPath: 'Back to 120-Level Path',
    listenPrompt: 'Listen & match the right visual:',
    wrongHint: 'Try another option — check the picture clue & rule!',
    kindLabels: {
      pic_match: 'Picture Match',
      word_spot: 'Tap & Fix Error',
      gap: 'Visual Gap-Fill',
      fix: 'Spot Mistake',
      choice: 'Quick Check',
      transform: 'Morph Sentence',
      pair_check: 'Compare Pair',
      listen_pick: 'Listen & Pick',
      order: 'Build Sentence',
    },
    labLabels: {
      tapToListen: 'Tap to hear audio',
      tapNodeHint: 'Tap any marker along the timeline',
      flipBtnLabel: 'Flip Transform',
      combosBuiltLabel: 'Combos heard',
      tapCardHint: 'Tap any picture card to listen',
      readingTag: 'REAL-WORLD CONTEXT',
    },
  };
}

export const GrammarLevelRunner: React.FC<GrammarLevelRunnerProps> = ({
  unit,
  completed,
  localized,
  onComplete,
  onPracticeInChat,
  onOpenLinkedScene,
  onNextLevel,
  onBackToPath,
}) => {
  const { sourceLang, showNativeHints, nativeTextStyle, t } = useI18n();
  const [phase, setPhase] = useState<'discover' | 'lab' | 'practice'>('discover');
  const [practiceSet, setPracticeSet] = useState<'part1' | 'part2' | 'all'>('part1');
  const [selectedOpts, setSelectedOpts] = useState<Record<number, string>>({});
  const [orderedWords, setOrderedWords] = useState<Record<number, string[]>>({});
  const [finishedNow, setFinishedNow] = useState(false);

  const chapter = GRAMMAR_120_CHAPTER_MAP[unit.chapterId];
  const palette = resolveChapterColor(unit.chapterId);
  const cefrCol = CEFR_PALETTE[unit.cefr];
  const hints = useMemo(
    () => resolveRunnerHints(sourceLang, completed, unit.code),
    [sourceLang, completed, unit.code]
  );

  const shuffledMap = useMemo(() => {
    const m: Record<number, string[]> = {};
    unit.drills.forEach((d, idx) => {
      if (d.kind === 'order') {
        m[idx] = deterministicShuffle(d.words, `${unit.code}-${idx}`);
      }
    });
    return m;
  }, [unit.code, unit.drills]);

  const isDrillSolved = (d: GrammarDrill, idx: number): boolean => {
    if (d.kind === 'order') {
      const built = orderedWords[idx] ?? [];
      return built.join(' ') === d.answer;
    }
    return selectedOpts[idx] === d.answer;
  };

  const solvedCount = unit.drills.filter((d, idx) => isDrillSolved(d, idx)).length;
  const allSolved = solvedCount === unit.drills.length;
  const practicePct = Math.round((solvedCount / Math.max(1, unit.drills.length)) * 100);

  if (finishedNow) {
    return (
      <View style={styles.doneCard}>
        <EpisodeVisualArt visual={unit.heroVisual} size={86} borderRadius={24} />
        <View style={[styles.doneCircle, { backgroundColor: palette.fg }]}>
          <IconCheck size={24} color="#FFFFFF" strokeWidth={3} />
        </View>
        <Text style={[styles.kicker, { color: palette.fg }]}>{t('unitWellDone')}</Text>
        <Text style={styles.doneTitle}>
          {unit.code}: {unit.title}
        </Text>
        {showNativeHints && sourceLang !== 'en' && localized ? (
          <Text style={[styles.nativeTitleCenter, nativeTextStyle]}>{localized.title}</Text>
        ) : null}
        <Text style={styles.doneSub}>{t('unitEarnedPoints')}</Text>

        <View style={{ width: '100%', gap: 9, marginTop: 8 }}>
          {onNextLevel ? (
            <Pressable
              style={[ui.btnPrimary, { backgroundColor: palette.fg, borderBottomColor: COLORS.forestDark }]}
              onPress={() => {
                tapHaptic('light');
                setFinishedNow(false);
                setPhase('discover');
                setPracticeSet('part1');
                setSelectedOpts({});
                setOrderedWords({});
                onNextLevel();
              }}
            >
              <Text style={ui.btnPrimaryText}>{hints.nextLevel}</Text>
            </Pressable>
          ) : null}

          {unit.linkedSceneCode && onOpenLinkedScene ? (
            <Pressable
              style={ui.btnSecondary}
              onPress={() => {
                tapHaptic('light');
                onOpenLinkedScene(unit.linkedSceneCode!);
              }}
            >
              <IconPuzzle size={16} color={palette.fg} />
              <Text style={[ui.btnSecondaryText, { color: palette.fg }]}>{hints.bonusScene}</Text>
            </Pressable>
          ) : null}

          <Pressable
            style={ui.btnSecondary}
            onPress={() => {
              tapHaptic('light');
              onPracticeInChat(unit.chatPrompt);
            }}
          >
            <IconMessage size={16} color={COLORS.ink} />
            <Text style={ui.btnSecondaryText}>{t('unitSayHiFriend')}</Text>
          </Pressable>

          {onBackToPath ? (
            <Pressable
              style={ui.btnSecondary}
              onPress={() => {
                tapHaptic('light');
                onBackToPath();
              }}
            >
              <Text style={ui.btnSecondaryText}>{hints.backToPath}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View style={{ gap: 14 }}>
      {/* Top Illustrated Episode Header Card */}
      <View style={[styles.heroCard, { borderColor: palette.bd }]}>
        <Image
          source={PATH_CHAPTER_BANNERS[unit.chapterId]}
          style={styles.heroChapterStrip}
          resizeMode="cover"
        />

        <View style={styles.heroInnerPad}>
          <View style={styles.metaRow}>
            <View style={[styles.pillBadge, { backgroundColor: palette.bg, borderColor: palette.bd }]}>
              <Text style={[styles.pillBadgeTxt, { color: palette.fg }]}>
                {unit.code} · {String(unit.num).padStart(3, '0')}/120
              </Text>
            </View>
            <View style={[styles.cefrBadge, { backgroundColor: cefrCol.bg, borderColor: cefrCol.bd }]}>
              <Text style={[styles.cefrTxt, { color: cefrCol.fg }]}>{unit.cefr}</Text>
            </View>
            <MechanicTagChip mechanic={unit.mechanic} />
            <Text style={styles.pageMeta} numberOfLines={1}>
              {chapter ? `${chapter.shortTitle} · ${unit.pdfPages}` : unit.pdfPages}
            </Text>
          </View>

          <View style={styles.heroTitleRow}>
            <EpisodeVisualArt visual={unit.heroVisual} size={68} borderRadius={18} />
            <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
              <Text style={styles.title}>{unit.title}</Text>
              <Text style={styles.subtitle}>{unit.subtitle}</Text>
            </View>
            <Pressable
              style={[styles.speakBtn, { borderColor: palette.bd, backgroundColor: palette.bg }]}
              onPress={() => {
                tapHaptic('light');
                speakText(unit.examples[0]?.ok ?? unit.title);
              }}
              hitSlop={8}
            >
              <IconVolume size={18} color={palette.fg} />
            </Pressable>
          </View>

          {showNativeHints && sourceLang !== 'en' && localized ? (
            <View style={[styles.nativeBanner, { backgroundColor: palette.bg }]}>
              <Text style={[styles.nativeTitle, nativeTextStyle, { color: palette.fg }]}>{localized.title}</Text>
              <Text style={[styles.nativeSub, nativeTextStyle]}>{localized.subtitle}</Text>
            </View>
          ) : null}

          {/* 3-Stage Episode Stepper Bar */}
          <View style={styles.phaseBar}>
            {(
              [
                ['discover', hints.tabDiscover],
                ['lab', hints.tabLab],
                ['practice', `${hints.tabPractice} (${solvedCount}/${unit.drills.length})`],
              ] as const
            ).map(([pid, lbl]) => {
              const active = phase === pid;
              return (
                <Pressable
                  key={pid}
                  style={[
                    styles.phaseBtn,
                    active && { backgroundColor: palette.fg, borderColor: palette.fg },
                  ]}
                  onPress={() => {
                    tapHaptic('light');
                    setPhase(pid);
                  }}
                >
                  <Text style={[styles.phaseBtnTxt, active && { color: '#FFFFFF' }]} numberOfLines={1}>
                    {lbl}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      </View>

      {/* PHASE 1: DISCOVER (Visual Rule + Jigsaw Blocks + Illustrated Examples + Reading + Native Bridge) */}
      {phase === 'discover' ? (
        <View style={{ gap: 14 }}>
          <View style={styles.sectionCard}>
            <Text style={[styles.kicker, { color: palette.fg }]}>{hints.ruleLabel}</Text>
            <Text style={styles.ruleTxt}>{unit.ruleSummary}</Text>
            {showNativeHints && sourceLang !== 'en' && localized?.ruleSummary ? (
              <Text style={[styles.nativeRule, nativeTextStyle]}>{localized.ruleSummary}</Text>
            ) : null}

            <View style={{ gap: 6, marginTop: 4 }}>
              <Text style={styles.kicker}>{hints.formulaLabel}</Text>
              <FormulaJigsawStrip tiles={unit.formulaTiles} />
            </View>
          </View>

          {/* Illustrated Examples Stack */}
          <View style={styles.sectionCard}>
            <Text style={[styles.kicker, { color: palette.fg }]}>{hints.examplesLabel}</Text>
            <View style={{ gap: 10 }}>
              {unit.examples.map((ex, i) => (
                <Pressable
                  key={`${ex.ok}-${i}`}
                  style={styles.exCard}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(ex.ok);
                  }}
                >
                  <EpisodeVisualArt
                    visual={{
                      scene: ex.scene ?? (i === 0 ? unit.heroVisual?.scene : undefined),
                      svg: ex.svg ?? unit.heroVisual?.svg ?? 'obj:book',
                      cdnImg: ex.cdnImg,
                    }}
                    size={54}
                    borderRadius={14}
                  />
                  <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                    <View style={styles.exRow}>
                      <HighlightedSentence text={ex.ok} highlight={ex.highlight} accent={palette.fg} fontSize={14.2} />
                      <IconVolume size={14} color={palette.fg} />
                    </View>
                    {ex.bad ? (
                      <Text style={styles.exBad}>✕ {ex.bad}</Text>
                    ) : null}
                    <Text style={styles.exNote}>{ex.note}</Text>
                  </View>
                </Pressable>
              ))}
            </View>
          </View>

          {unit.readingCard ? (
            <ReadingArtifactCard
              reading={unit.readingCard}
              accent={palette.fg}
              labels={hints.labLabels}
            />
          ) : null}

          {showNativeHints && sourceLang !== 'en' && localized?.bridgeNote ? (
            <View style={[styles.bridgeBox, { borderColor: palette.bd, backgroundColor: palette.bg }]}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <IconBook size={14} color={palette.fg} />
                <Text style={[styles.kicker, { color: palette.fg }]}>
                  {localized.bridgeTitle ?? hints.bridgeLabel}
                </Text>
              </View>
              <Text style={[styles.bridgeTxt, nativeTextStyle]}>{localized.bridgeNote}</Text>
            </View>
          ) : null}

          <Pressable
            style={[ui.btnPrimary, { backgroundColor: palette.fg, borderBottomColor: COLORS.forestDark }]}
            onPress={() => {
              tapHaptic('light');
              setPhase('lab');
            }}
          >
            <IconTarget size={16} color="#FFFFFF" />
            <Text style={ui.btnPrimaryText}>{hints.goToLab}</Text>
          </Pressable>
        </View>
      ) : null}

      {/* PHASE 2: INTERACTIVE VISUAL GRAMMAR LAB */}
      {phase === 'lab' ? (
        <View style={{ gap: 14 }}>
          {unit.visualLab ? (
            <InteractiveVisualLab
              key={`${unit.code}-${unit.visualLab.kind}`}
              lab={unit.visualLab}
              accent={palette.fg}
              accentSoft={palette.bg}
              labels={hints.labLabels}
            />
          ) : (
            <View style={styles.sectionCard}>
              <Text style={[styles.kicker, { color: palette.fg }]}>{hints.formulaLabel}</Text>
              <FormulaJigsawStrip tiles={unit.formulaTiles} />
            </View>
          )}

          {unit.linkedSceneCode && onOpenLinkedScene ? (
            <Pressable
              style={[styles.linkedBtn, { backgroundColor: palette.bg, borderColor: palette.bd }]}
              onPress={() => {
                tapHaptic('light');
                onOpenLinkedScene(unit.linkedSceneCode!);
              }}
            >
              <IconPuzzle size={16} color={palette.fg} />
              <Text style={[styles.linkedBtnTxt, { color: palette.fg }]}>{hints.bonusScene}</Text>
              <IconChevronRight size={16} color={palette.fg} />
            </Pressable>
          ) : null}

          <Pressable
            style={[ui.btnPrimary, { backgroundColor: palette.fg, borderBottomColor: COLORS.forestDark }]}
            onPress={() => {
              tapHaptic('light');
              setPhase('practice');
            }}
          >
            <Text style={ui.btnPrimaryText}>{hints.goToPractice}</Text>
          </Pressable>
        </View>
      ) : null}

          {/* PHASE 3: PRACTICE ARENA (Up to 16 Visual Drills) */}
      {phase === 'practice' ? (() => {
        const hasSplit = unit.drills.length > 8;
        const splitIdx = 8;
        const part1Total = hasSplit ? splitIdx : unit.drills.length;
        const part2Total = hasSplit ? unit.drills.length - splitIdx : 0;
        const part1Solved = unit.drills.slice(0, part1Total).filter((d, k) => isDrillSolved(d, k)).length;
        const part2Solved = hasSplit
          ? unit.drills.slice(splitIdx).filter((d, k) => isDrillSolved(d, splitIdx + k)).length
          : 0;

        const visibleIndices = unit.drills
          .map((_, k) => k)
          .filter((k) => {
            if (!hasSplit || practiceSet === 'all') return true;
            return practiceSet === 'part1' ? k < splitIdx : k >= splitIdx;
          });

        return (
        <View style={styles.drillsCard}>
          <View style={styles.drillHeadRow}>
            <Text style={[styles.kicker, { color: palette.fg, flex: 1 }]}>{hints.practiceLabel}</Text>
            <View style={[styles.progressChip, allSolved && { backgroundColor: '#DCFCE7', borderColor: '#86EFAC' }]}>
              <Text style={[styles.progressChipTxt, allSolved && { color: '#047857' }]}>
                {solvedCount} / {unit.drills.length}
              </Text>
            </View>
          </View>

          <View style={styles.progTrack}>
            <View style={[styles.progFill, { width: `${Math.max(5, practicePct)}%`, backgroundColor: palette.fg }]} />
          </View>

          {/* Question Status Dots Strip */}
          <View style={styles.dotsStrip}>
            {unit.drills.map((d, k) => {
              const ok = isDrillSolved(d, k);
              const inView = visibleIndices.includes(k);
              return (
                <Pressable
                  key={`dot-${k}`}
                  style={[
                    styles.qDot,
                    inView && { borderColor: palette.fg },
                    ok && { backgroundColor: COLORS.foundations, borderColor: COLORS.foundations },
                  ]}
                  onPress={() => {
                    if (!hasSplit) return;
                    tapHaptic('light');
                    setPracticeSet(k < splitIdx ? 'part1' : 'part2');
                  }}
                >
                  <Text style={[styles.qDotTxt, ok && { color: '#FFFFFF' }]}>{k + 1}</Text>
                </Pressable>
              );
            })}
          </View>

          {/* Clean Paged Round Tabs for 16-Question Episodes */}
          {hasSplit ? (
            <View style={styles.setTabsRow}>
              <Pressable
                style={[styles.setTabBtn, practiceSet === 'part1' && { backgroundColor: palette.fg, borderColor: palette.fg }]}
                onPress={() => {
                  tapHaptic('light');
                  setPracticeSet('part1');
                }}
              >
                <Text style={[styles.setTabTxt, practiceSet === 'part1' && { color: '#FFFFFF' }]}>
                  Q1–Q{splitIdx} ({part1Solved}/{part1Total})
                </Text>
              </Pressable>
              <Pressable
                style={[styles.setTabBtn, practiceSet === 'part2' && { backgroundColor: palette.fg, borderColor: palette.fg }]}
                onPress={() => {
                  tapHaptic('light');
                  setPracticeSet('part2');
                }}
              >
                <Text style={[styles.setTabTxt, practiceSet === 'part2' && { color: '#FFFFFF' }]}>
                  Q{splitIdx + 1}–Q{unit.drills.length} ({part2Solved}/{part2Total})
                </Text>
              </Pressable>
              <Pressable
                style={[styles.setTabBtn, { flex: 0.72 }, practiceSet === 'all' && { backgroundColor: palette.fg, borderColor: palette.fg }]}
                onPress={() => {
                  tapHaptic('light');
                  setPracticeSet('all');
                }}
              >
                <Text style={[styles.setTabTxt, practiceSet === 'all' && { color: '#FFFFFF' }]}>
                  All ({unit.drills.length})
                </Text>
              </Pressable>
            </View>
          ) : null}

          {visibleIndices.map((idx) => {
            const d = unit.drills[idx];
            const solved = isDrillSolved(d, idx);
            const picked = selectedOpts[idx];
            const isWrong = Boolean(picked && picked !== d.answer);

            if (d.kind === 'order') {
              const tokens = shuffledMap[idx] ?? d.words;
              const built = orderedWords[idx] ?? [];
              const wrongFull = built.length === d.words.length && !solved;
              return (
                <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
                  <View style={styles.drillTop}>
                    <Text style={[styles.drillNum, { color: palette.fg }]}>Q{idx + 1} · {hints.kindLabels.order}</Text>
                    {built.length > 0 && !solved ? (
                      <Pressable
                        onPress={() => {
                          tapHaptic('light');
                          setOrderedWords((p) => ({ ...p, [idx]: [] }));
                        }}
                        style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}
                        hitSlop={6}
                      >
                        <IconRefresh size={13} color={COLORS.inkSecondary} />
                        <Text style={styles.resetTxt}>Reset</Text>
                      </Pressable>
                    ) : null}
                  </View>

                  <View style={styles.drillPromptWithArt}>
                    {d.visual ? <EpisodeVisualArt visual={d.visual} size={44} borderRadius={12} /> : null}
                    <Text style={[styles.drillPrompt, { flex: 1 }]}>{hints.tapWordsHint}</Text>
                  </View>

                  <Pressable
                    style={[styles.slotBox, solved && styles.slotBoxOk, wrongFull && styles.slotBoxBad]}
                    onPress={() => {
                      if (built.length === 0 || solved) return;
                      tapHaptic('light');
                      setOrderedWords((p) => ({ ...p, [idx]: built.slice(0, -1) }));
                    }}
                  >
                    <Text style={[styles.slotTxt, built.length === 0 && { color: COLORS.inkTertiary }]}>
                      {built.length > 0 ? built.join(' ') : 'Tap chips below (tap box to undo last)'}
                    </Text>
                  </Pressable>

                  <View style={styles.chipWrap}>
                    {tokens.map((tok, ti) => {
                      const usedCount = built.filter((b) => b === tok).length;
                      const availCount = tokens.slice(0, ti + 1).filter((b) => b === tok).length;
                      const used = usedCount >= availCount;
                      return (
                        <Pressable
                          key={`${tok}-${ti}`}
                          disabled={used || solved}
                          style={[styles.wordChip, used && { opacity: 0.3 }]}
                          onPress={() => {
                            const next = [...built, tok];
                            setOrderedWords((p) => ({ ...p, [idx]: next }));
                            const ok = next.join(' ') === d.answer;
                            tapHaptic(ok ? 'success' : 'light');
                            if (ok) speakText(d.answer);
                          }}
                        >
                          <Text style={styles.wordChipTxt}>{tok}</Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {solved ? (
                    <View style={ui.feedbackOk}>
                      <IconCheck size={14} color={COLORS.foundations} />
                      <Text style={ui.feedbackTextOk}>{d.explain}</Text>
                    </View>
                  ) : wrongFull ? (
                    <View style={ui.feedbackWarn}>
                      <Text style={ui.feedbackTextWarn}>{hints.wrongHint}</Text>
                    </View>
                  ) : null}
                </View>
              );
            }

            if (d.kind === 'pic_match' || d.kind === 'listen_pick') {
              return (
                <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
                  <View style={styles.drillTop}>
                    <Text style={[styles.drillNum, { color: palette.fg }]}>
                      Q{idx + 1} · {d.kind === 'pic_match' ? hints.kindLabels.pic_match : hints.kindLabels.listen_pick}
                    </Text>
                  </View>

                  {d.kind === 'listen_pick' ? (
                    <Pressable
                      style={[styles.audioBarBtn, { backgroundColor: palette.bg, borderColor: palette.bd }]}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(d.spokenText);
                      }}
                    >
                      <View style={[styles.roundSpeakMini, { backgroundColor: palette.fg }]}>
                        <IconVolume size={16} color="#FFFFFF" />
                      </View>
                      <View style={{ flex: 1, minWidth: 0 }}>
                        <Text style={[styles.drillPrompt, { fontSize: 13.5 }]}>{d.prompt || hints.listenPrompt}</Text>
                      </View>
                    </Pressable>
                  ) : (
                    <View style={styles.drillPromptWithArt}>
                      {d.promptVisual ? <EpisodeVisualArt visual={d.promptVisual} size={56} borderRadius={14} /> : null}
                      <Text style={[styles.drillPrompt, { flex: 1 }]}>{d.prompt}</Text>
                    </View>
                  )}

                  <View style={shouldStackChoices(d.choices) ? styles.picRowList : styles.picGrid}>
                    {d.choices.map((ch) => {
                      const rowMode = shouldStackChoices(d.choices);
                      const chosen = picked === ch.text;
                      const ok = chosen && ch.text === d.answer;
                      const bad = chosen && ch.text !== d.answer;
                      return (
                        <Pressable
                          key={ch.text}
                          style={[
                            rowMode ? styles.picChoiceRowCard : styles.picChoiceCard,
                            ok && styles.optBtnOk,
                            bad && styles.optBtnBad,
                          ]}
                          onPress={() => {
                            setSelectedOpts((p) => ({ ...p, [idx]: ch.text }));
                            tapHaptic(ch.text === d.answer ? 'success' : 'light');
                            if (ch.text === d.answer) speakText(ch.text);
                          }}
                        >
                          <EpisodeVisualArt
                            visual={{ scene: ch.scene, svg: ch.svg ?? 'obj:book', cdnImg: ch.cdnImg }}
                            size={rowMode ? 50 : 54}
                            borderRadius={12}
                          />
                          <Text
                            style={[
                              rowMode ? styles.picChoiceRowTxt : styles.picChoiceTxt,
                              ok && { color: COLORS.foundations },
                              bad && { color: COLORS.questions },
                            ]}
                          >
                            {ch.text}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {solved ? (
                    <View style={ui.feedbackOk}>
                      <IconCheck size={14} color={COLORS.foundations} />
                      <Text style={ui.feedbackTextOk}>{d.explain}</Text>
                    </View>
                  ) : isWrong ? (
                    <View style={ui.feedbackWarn}>
                      <Text style={ui.feedbackTextWarn}>{hints.wrongHint}</Text>
                    </View>
                  ) : null}
                </View>
              );
            }

            if (d.kind === 'word_spot') {
              return (
                <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
                  <View style={styles.drillTop}>
                    <Text style={[styles.drillNum, { color: palette.fg }]}>Q{idx + 1} · {hints.kindLabels.word_spot}</Text>
                  </View>

                  <View style={styles.drillPromptWithArt}>
                    {d.visual ? <EpisodeVisualArt visual={d.visual} size={46} borderRadius={12} /> : null}
                    <Text style={[styles.drillPrompt, { flex: 1 }]}>{d.prompt}</Text>
                  </View>

                  <View style={styles.tokenSentenceWrap}>
                    {d.tokens.map((tok, ti) => {
                      const isBug = ti === d.bugIndex;
                      return (
                        <View
                          key={`${tok}-${ti}`}
                          style={[
                            styles.tokPill,
                            isBug && (solved ? styles.tokPillFixed : styles.tokPillBug),
                          ]}
                        >
                          <Text
                            style={[
                              styles.tokPillTxt,
                              isBug && (solved ? { color: COLORS.foundations } : { color: COLORS.abilities, textDecorationLine: 'line-through' }),
                            ]}
                          >
                            {isBug && solved ? d.answer : tok}
                          </Text>
                        </View>
                      );
                    })}
                  </View>

                  <View style={styles.optRowWrap}>
                    {d.options.map((opt) => {
                      const chosen = picked === opt;
                      const ok = chosen && opt === d.answer;
                      const bad = chosen && opt !== d.answer;
                      return (
                        <Pressable
                          key={opt}
                          style={[styles.optPillBtn, ok && styles.optBtnOk, bad && styles.optBtnBad]}
                          onPress={() => {
                            setSelectedOpts((p) => ({ ...p, [idx]: opt }));
                            tapHaptic(opt === d.answer ? 'success' : 'light');
                            if (opt === d.answer) {
                              const corrected = d.tokens.map((tTok, k) => (k === d.bugIndex ? opt : tTok)).join(' ');
                              speakText(corrected);
                            }
                          }}
                        >
                          <Text style={[styles.optTxt, { textAlign: 'center' }, ok && { color: COLORS.foundations }, bad && { color: COLORS.questions }]}>
                            {opt}
                          </Text>
                        </Pressable>
                      );
                    })}
                  </View>

                  {solved ? (
                    <View style={ui.feedbackOk}>
                      <IconCheck size={14} color={COLORS.foundations} />
                      <Text style={ui.feedbackTextOk}>{d.explain}</Text>
                    </View>
                  ) : isWrong ? (
                    <View style={ui.feedbackWarn}>
                      <Text style={ui.feedbackTextWarn}>{hints.wrongHint}</Text>
                    </View>
                  ) : null}
                </View>
              );
            }

            // Remaining interactive drills: 'gap' | 'fix' | 'choice' | 'transform' | 'pair_check'
            const labelKind =
              d.kind === 'gap'
                ? hints.kindLabels.gap
                : d.kind === 'fix'
                  ? hints.kindLabels.fix
                  : d.kind === 'transform'
                    ? hints.kindLabels.transform
                    : d.kind === 'pair_check'
                      ? hints.kindLabels.pair_check
                      : hints.kindLabels.choice;

            return (
              <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
                <View style={styles.drillTop}>
                  <Text style={[styles.drillNum, { color: palette.fg }]}>Q{idx + 1} · {labelKind}</Text>
                </View>

                {d.kind === 'transform' ? (
                  <View style={{ gap: 7 }}>
                    <View style={styles.drillPromptWithArt}>
                      {d.visual ? <EpisodeVisualArt visual={d.visual} size={46} borderRadius={12} /> : null}
                      <Text style={[styles.drillPrompt, { flex: 1 }]}>{d.prompt}</Text>
                    </View>
                    <View style={[styles.transformSource, { backgroundColor: palette.bg, borderColor: palette.bd }]}>
                      <Text style={[styles.kicker, { color: palette.fg }]}>{d.sourceTag} → {d.targetTag}</Text>
                      <Text style={styles.slotTxt}>{d.sourceSentence}</Text>
                    </View>
                  </View>
                ) : (
                  <View style={styles.drillPromptWithArt}>
                    {d.visual ? <EpisodeVisualArt visual={d.visual} size={46} borderRadius={12} /> : null}
                    <View style={{ flex: 1, minWidth: 0 }}>
                      {d.kind === 'gap' ? (
                        <Text style={styles.drillPrompt}>
                          {d.before ? `${d.before} ` : ''}
                          <Text style={[styles.gapHighlight, solved && { color: COLORS.foundations }]}>
                            [{picked ?? ' ______ '}]
                          </Text>
                          {d.after ? ` ${d.after}` : ''}
                        </Text>
                      ) : d.kind === 'fix' ? (
                        <View style={{ gap: 3 }}>
                          <Text style={styles.drillPrompt}>
                            Fix: <Text style={styles.fixStrike}>{d.highlight}</Text>
                          </Text>
                          <Text style={styles.fixSentence}>{d.buggy}</Text>
                        </View>
                      ) : (
                        <Text style={styles.drillPrompt}>{d.prompt}</Text>
                      )}
                    </View>
                  </View>
                )}

                <View style={styles.optCol}>
                  {d.options.map((opt) => {
                    const chosen = picked === opt;
                    const optOk = chosen && opt === d.answer;
                    const optBad = chosen && opt !== d.answer;
                    return (
                      <Pressable
                        key={opt}
                        style={[styles.optBtn, optOk && styles.optBtnOk, optBad && styles.optBtnBad]}
                        onPress={() => {
                          setSelectedOpts((p) => ({ ...p, [idx]: opt }));
                          tapHaptic(opt === d.answer ? 'success' : 'light');
                          if (opt === d.answer) {
                            const spoken =
                              d.kind === 'gap'
                                ? `${d.before} ${opt} ${d.after}`.trim()
                                : d.kind === 'fix'
                                  ? d.buggy.replace(d.highlight, opt)
                                  : opt;
                            speakText(spoken);
                          }
                        }}
                      >
                        <Text
                          style={[
                            styles.optTxt,
                            optOk && { color: COLORS.foundations },
                            optBad && { color: COLORS.questions },
                          ]}
                        >
                          {opt}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {solved ? (
                  <View style={ui.feedbackOk}>
                    <IconCheck size={14} color={COLORS.foundations} />
                    <Text style={ui.feedbackTextOk}>{d.explain}</Text>
                  </View>
                ) : isWrong ? (
                  <View style={ui.feedbackWarn}>
                    <Text style={ui.feedbackTextWarn}>{hints.wrongHint}</Text>
                  </View>
                ) : null}
              </View>
            );
          })}

          {hasSplit && practiceSet === 'part1' ? (
            <Pressable
              style={[ui.btnSecondary, { borderColor: palette.bd, backgroundColor: palette.bg, marginTop: 2 }]}
              onPress={() => {
                tapHaptic('light');
                setPracticeSet('part2');
              }}
            >
              <Text style={[ui.btnSecondaryText, { color: palette.fg }]}>
                Continue to Q{splitIdx + 1}–Q{unit.drills.length} ({part2Solved}/{part2Total})
              </Text>
              <IconChevronRight size={16} color={palette.fg} />
            </Pressable>
          ) : null}

          <Pressable
            style={[
              ui.btnPrimary,
              { backgroundColor: palette.fg, borderBottomColor: COLORS.forestDark, marginTop: 4 },
              !allSolved && { opacity: 0.45 },
            ]}
            disabled={!allSolved}
            onPress={() => {
              tapHaptic('success');
              onComplete(unit.code);
              setFinishedNow(true);
            }}
          >
            <Text style={ui.btnPrimaryText}>{hints.completeCta}</Text>
          </Pressable>
        </View>
        );
      })() : null}
    </View>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    overflow: 'hidden',
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.06,
    shadowRadius: 9,
    elevation: 3,
  },
  heroChapterStrip: { width: '100%', height: 74 },
  heroInnerPad: { padding: 15, gap: 11 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flexWrap: 'wrap' },
  pillBadge: { paddingHorizontal: 9, paddingVertical: 3.5, borderRadius: RADIUS.pill, borderWidth: 1 },
  pillBadgeTxt: { fontFamily: FONTS.monoBold, fontSize: 10.5 },
  cefrBadge: { paddingHorizontal: 8, paddingVertical: 3.5, borderRadius: RADIUS.pill, borderWidth: 1 },
  cefrTxt: { fontFamily: FONTS.monoBold, fontSize: 10 },
  pageMeta: { flex: 1, minWidth: 50, fontFamily: FONTS.sansSemi, fontSize: 11, color: COLORS.inkTertiary },
  heroTitleRow: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  speakBtn: { width: 38, height: 38, borderRadius: 19, borderWidth: 1, alignItems: 'center', justifyContent: 'center', flexShrink: 0 },
  title: { fontFamily: FONTS.display, fontSize: 21, lineHeight: 27, color: COLORS.inkHeading, letterSpacing: -0.2 },
  subtitle: { fontFamily: FONTS.sansMed, fontSize: 13, lineHeight: 18, color: COLORS.inkSecondary },
  nativeBanner: { borderRadius: RADIUS.md, padding: 10, gap: 2 },
  nativeTitle: { fontFamily: FONTS.sansBold, fontSize: 14 },
  nativeSub: { fontFamily: FONTS.sans, fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary },

  phaseBar: { flexDirection: 'row', gap: 7, marginTop: 2 },
  phaseBtn: {
    flex: 1,
    minHeight: 36,
    borderRadius: RADIUS.pill,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  phaseBtnTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: COLORS.inkHeading, textAlign: 'center' },

  sectionCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 15,
    gap: 11,
  },
  kicker: { fontFamily: FONTS.monoBold, fontSize: 10, letterSpacing: 0.7, textTransform: 'uppercase', color: COLORS.inkTertiary },
  ruleTxt: { fontFamily: FONTS.sansSemi, fontSize: 14, lineHeight: 21, color: COLORS.inkHeading },
  nativeRule: { fontFamily: FONTS.sans, fontSize: 13, lineHeight: 19, color: COLORS.inkSecondary },

  exCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 11,
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 11,
  },
  exRow: { flexDirection: 'row', alignItems: 'flex-start', justifyContent: 'space-between', gap: 7 },
  exBad: { fontFamily: FONTS.sansSemi, fontSize: 12, lineHeight: 17, color: COLORS.abilities },
  exNote: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },

  bridgeBox: { borderRadius: RADIUS.lg, borderWidth: 1, padding: 13, gap: 5 },
  bridgeTxt: { fontFamily: FONTS.sansMed, fontSize: 12.8, lineHeight: 19, color: COLORS.inkBody },
  linkedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 12,
    paddingHorizontal: 14,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
  },
  linkedBtnTxt: { fontFamily: FONTS.sansExtra, fontSize: 13.5 },

  drillsCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 15,
    gap: 13,
  },
  drillHeadRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  progressChip: {
    paddingHorizontal: 10,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  progressChipTxt: { fontFamily: FONTS.monoBold, fontSize: 11.5, color: COLORS.ink },
  progTrack: { height: 7, borderRadius: 4, backgroundColor: COLORS.subtle, overflow: 'hidden' },
  progFill: { height: 7, borderRadius: 4 },

  drillItem: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.lg,
    borderWidth: 1.2,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 10,
  },
  drillItemOk: { borderColor: COLORS.foundationsBorder },
  drillTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  drillNum: { fontFamily: FONTS.monoBold, fontSize: 10.5, textTransform: 'uppercase', letterSpacing: 0.5 },
  resetTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: COLORS.inkSecondary },
  dotsStrip: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  qDot: {
    minWidth: 26,
    height: 24,
    paddingHorizontal: 4,
    borderRadius: 8,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  qDotTxt: { fontFamily: FONTS.monoBold, fontSize: 10, color: COLORS.inkSecondary },
  setTabsRow: { flexDirection: 'row', gap: 6 },
  setTabBtn: {
    flex: 1,
    minHeight: 34,
    borderRadius: RADIUS.md,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 6,
    alignItems: 'center',
    justifyContent: 'center',
  },
  setTabTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: COLORS.inkHeading, textAlign: 'center' },

  drillPromptWithArt: { flexDirection: 'row', alignItems: 'flex-start', gap: 10 },
  drillPrompt: { fontFamily: FONTS.sansBold, fontSize: 14.5, lineHeight: 21, color: COLORS.inkHeading },
  gapHighlight: { fontFamily: FONTS.sansExtra, color: COLORS.town },
  fixStrike: { fontFamily: FONTS.sansExtra, color: COLORS.abilities, textDecorationLine: 'line-through' },
  fixSentence: { fontFamily: FONTS.sansMed, fontSize: 13.5, lineHeight: 19, color: COLORS.inkSecondary, fontStyle: 'italic' },

  picRowList: { gap: 8 },
  picChoiceRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 11,
    borderRadius: RADIUS.md,
    borderWidth: 1.3,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    padding: 10,
  },
  picChoiceRowTxt: {
    flex: 1,
    minWidth: 0,
    fontFamily: FONTS.sansBold,
    fontSize: 13.2,
    lineHeight: 19,
    color: COLORS.inkHeading,
  },
  picGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 8 },
  picChoiceCard: {
    width: '48.2%',
    flexGrow: 0,
    minHeight: 106,
    borderRadius: RADIUS.md,
    borderWidth: 1.3,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    padding: 10,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 7,
  },
  picChoiceTxt: { fontFamily: FONTS.sansBold, fontSize: 12.2, lineHeight: 16, color: COLORS.inkHeading, textAlign: 'center' },

  audioBarBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADIUS.md,
    borderWidth: 1.2,
    padding: 10,
  },
  roundSpeakMini: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },

  tokenSentenceWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, paddingVertical: 2 },
  tokPill: {
    paddingHorizontal: 9,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  tokPillBug: { backgroundColor: '#FFE4E6', borderColor: '#FDA4AF' },
  tokPillFixed: { backgroundColor: '#DCFCE7', borderColor: '#86EFAC' },
  tokPillTxt: { fontFamily: FONTS.sansBold, fontSize: 13.5, color: COLORS.inkHeading },
  optRowWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  optPillBtn: {
    flex: 1,
    minWidth: '30%',
    paddingHorizontal: 10,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.3,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },

  transformSource: { borderRadius: RADIUS.md, borderWidth: 1, padding: 10, gap: 4 },

  slotBox: {
    minHeight: 46,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.elevated,
    paddingHorizontal: 12,
    paddingVertical: 10,
    justifyContent: 'center',
  },
  slotBoxOk: { borderStyle: 'solid', borderColor: COLORS.foundations, backgroundColor: '#ECFDF5' },
  slotBoxBad: { borderStyle: 'solid', borderColor: COLORS.questions, backgroundColor: '#FFF1F2' },
  slotTxt: { fontFamily: FONTS.sansBold, fontSize: 13.5, lineHeight: 19, color: COLORS.inkHeading },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  wordChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
  },
  wordChipTxt: { fontFamily: FONTS.sansBold, fontSize: 13, color: COLORS.inkHeading },

  optCol: { gap: 7 },
  optBtn: {
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
  },
  optBtnOk: { borderColor: COLORS.foundations, backgroundColor: '#ECFDF5' },
  optBtnBad: { borderColor: COLORS.questions, backgroundColor: '#FFF1F2' },
  optTxt: { fontFamily: FONTS.sansBold, fontSize: 13.5, lineHeight: 19, color: COLORS.inkHeading },

  doneCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    padding: 22,
    alignItems: 'center',
    gap: 10,
  },
  doneCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#FFFFFF',
  },
  doneTitle: { fontFamily: FONTS.display, fontSize: 20, lineHeight: 26, color: COLORS.inkHeading, textAlign: 'center' },
  nativeTitleCenter: { fontFamily: FONTS.sansBold, fontSize: 14.5, color: COLORS.foundations, textAlign: 'center' },
  doneSub: { fontFamily: FONTS.sans, fontSize: 13.5, lineHeight: 19, color: COLORS.inkSecondary, textAlign: 'center' },
});
