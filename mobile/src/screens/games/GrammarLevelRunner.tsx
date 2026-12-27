import React, { useMemo, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import {
  IconBook,
  IconCheck,
  IconMessage,
  IconPuzzle,
  IconRefresh,
  IconVolume,
} from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import type { FormulaTone, GrammarDrill, GrammarLevelUnit } from '../../data/path120/types';
import { GRAMMAR_120_CHAPTER_MAP } from '../../data/path120';
import { useI18n } from '../../i18n/I18nContext';
import { COLORS, RADIUS } from '../../theme/tokens';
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

const TONE_COLORS: Record<FormulaTone, { bg: string; bd: string; fg: string }> = {
  subj: { bg: '#ECFDF5', bd: '#A7F3D0', fg: '#065F46' },
  aux: { bg: '#EEF2FF', bd: '#C7D2FE', fg: '#3730A3' },
  verb: { bg: '#FFF7ED', bd: '#FED7AA', fg: '#9A3412' },
  obj: { bg: '#F0F9FF', bd: '#BAE6FD', fg: '#075985' },
  time: { bg: '#FEF3C7', bd: '#FDE68A', fg: '#92400E' },
  mod: { bg: '#FAF5FF', bd: '#E9D5FF', fg: '#6B21A8' },
};

function deterministicShuffle(words: string[], seedStr: string): string[] {
  if (words.length <= 1) return [...words];
  const arr = [...words];
  let seed = 0;
  for (let i = 0; i < seedStr.length; i++) {
    seed = (seed * 31 + seedStr.charCodeAt(i)) >>> 0;
  }
  for (let i = arr.length - 1; i > 0; i--) {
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
  const [selectedOpts, setSelectedOpts] = useState<Record<number, string>>({});
  const [orderedWords, setOrderedWords] = useState<Record<number, string[]>>({});
  const [finishedNow, setFinishedNow] = useState(false);

  const chapter = GRAMMAR_120_CHAPTER_MAP[unit.chapterId];
  const palette = resolveChapterColor(unit.chapterId);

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

  const uiHints = useMemo(() => {
    if (sourceLang === 'hi') {
      return {
        ruleLabel: 'व्याकरण का नियम (Grammar Rule)',
        formulaLabel: 'वाक्य की बनावट',
        examplesLabel: 'सही उदाहरण और आम गलतियाँ',
        bridgeLabel: 'हिन्दी -> अंग्रेज़ी तुलना',
        practiceLabel: 'अभ्यास (Practice Drills)',
        tapWordsHint: 'सही क्रम बनाने के लिए नीचे दिए गए शब्दों पर टैप करें:',
        completeCta: completed ? 'दोबारा पूरा करें (Review Done)' : `स्तर ${unit.code} पूरा करें (+50 XP)`,
        bonusScene: 'बोनस विज़ुअल गेम खेलें',
        nextLevel: 'अगले स्तर पर जाएँ',
        backToPath: 'सीखने के पथ पर लौटें',
      };
    }
    if (sourceLang === 'de') {
      return {
        ruleLabel: 'Grammatikregel (Rule)',
        formulaLabel: 'Satzbau-Muster',
        examplesLabel: 'Beispiele & häufige Fehler',
        bridgeLabel: 'Deutsch -> Englisch Brücke',
        practiceLabel: 'Interaktive Übungen',
        tapWordsHint: 'Tippe die Wörter der Reihe nach an:',
        completeCta: completed ? 'Wiederholung abschließen' : `Level ${unit.code} abschließen (+50 XP)`,
        bonusScene: 'Bonus-Szenenspiel öffnen',
        nextLevel: 'Nächstes Level',
        backToPath: 'Zurück zum Lernpfad',
      };
    }
    if (sourceLang === 'zh') {
      return {
        ruleLabel: '语法规则 (Grammar Rule)',
        formulaLabel: '句型结构',
        examplesLabel: '正确例句与常见误区',
        bridgeLabel: '中文 -> 英语对照',
        practiceLabel: '互动练习',
        tapWordsHint: '按正确语序点击下方单词组句：',
        completeCta: completed ? '再次复习本关' : `完成第 ${unit.code} 关 (+50 XP)`,
        bonusScene: '打开趣味场景小游戏',
        nextLevel: '进入下一关',
        backToPath: '返回 120 关学习路径',
      };
    }
    if (sourceLang === 'es') {
      return {
        ruleLabel: 'REGLA GRAMATICAL',
        formulaLabel: 'ESTRUCTURA DE LA ORACIÓN',
        examplesLabel: 'EJEMPLOS Y ERRORES COMUNES',
        bridgeLabel: 'PUENTE ESPAÑOL -> INGLÉS',
        practiceLabel: 'PRÁCTICA INTERACTIVA',
        tapWordsHint: 'Toca las palabras en orden para formar la frase:',
        completeCta: completed ? 'Repasar de nuevo' : `Completar ${unit.code} (+50 XP)`,
        bonusScene: 'Abrir escena visual extra',
        nextLevel: 'Siguiente nivel',
        backToPath: 'Volver a la ruta de 120 niveles',
      };
    }
    if (sourceLang === 'ar') {
      return {
        ruleLabel: 'القاعدة النحوية (Grammar Rule)',
        formulaLabel: 'بنية الجملة',
        examplesLabel: 'أمثلة صحيحة وأخطاء شائعة',
        bridgeLabel: 'مقارنة: العربية -> الإنجليزية',
        practiceLabel: 'تدريبات تفاعلية',
        tapWordsHint: 'اضغط على الكلمات بالترتيب الصحيح لتكوين الجملة:',
        completeCta: completed ? 'إعادة مراجعة المستوى' : `إتمام المستوى ${unit.code} (+50 XP)`,
        bonusScene: 'تشغيل لعبة المشهد الإضافية',
        nextLevel: 'الانتقال إلى المستوى التالي',
        backToPath: 'العودة إلى مسار 120 مستوى',
      };
    }
    if (sourceLang === 'fr') {
      return {
        ruleLabel: 'RÈGLE DE GRAMMAIRE',
        formulaLabel: 'STRUCTURE DE LA PHRASE',
        examplesLabel: 'EXEMPLES ET PIÈGES COURANTS',
        bridgeLabel: 'PONT FRANÇAIS -> ANGLAIS',
        practiceLabel: 'EXERCICES INTERACTIFS',
        tapWordsHint: 'Touchez les mots dans le bon ordre pour former la phrase :',
        completeCta: completed ? 'Refaire la révision' : `Terminer ${unit.code} (+50 XP)`,
        bonusScene: 'Ouvrir le jeu visuel bonus',
        nextLevel: 'Niveau suivant',
        backToPath: 'Retour au parcours (120 niveaux)',
      };
    }
    return {
      ruleLabel: 'GRAMMAR RULE',
      formulaLabel: 'SENTENCE PATTERN',
      examplesLabel: 'EXAMPLES & COMMON PITFALLS',
      bridgeLabel: 'LANGUAGE BRIDGE',
      practiceLabel: 'PRACTICE DRILLS',
      tapWordsHint: 'Tap words in order to assemble the sentence:',
      completeCta: completed ? 'Complete Review Again' : `Complete ${unit.code} (+50 XP)`,
      bonusScene: 'Play Bonus Visual Scene',
      nextLevel: 'Continue to Next Level',
      backToPath: 'Back to 120-Level Path',
    };
  }, [sourceLang, completed, unit.code]);

  if (finishedNow) {
    return (
      <View style={styles.doneCard}>
        <View style={[styles.doneCircle, { backgroundColor: palette.fg }]}>
          <IconCheck size={28} color="#FFFFFF" strokeWidth={2.7} />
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
              style={[ui.btnPrimary, { backgroundColor: palette.fg }]}
              onPress={() => {
                tapHaptic('light');
                setFinishedNow(false);
                setSelectedOpts({});
                setOrderedWords({});
                onNextLevel();
              }}
            >
              <Text style={ui.btnPrimaryText}>{uiHints.nextLevel}</Text>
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
              <Text style={[ui.btnSecondaryText, { color: palette.fg }]}>{uiHints.bonusScene}</Text>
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
              <Text style={ui.btnSecondaryText}>{uiHints.backToPath}</Text>
            </Pressable>
          ) : null}
        </View>
      </View>
    );
  }

  return (
    <View style={{ gap: 14 }}>
      {/* Hero Discovery Header */}
      <View style={[styles.heroCard, { borderColor: palette.bd }]}>
        <View style={styles.metaRow}>
          <View style={[styles.pillBadge, { backgroundColor: palette.bg, borderColor: palette.bd }]}>
            <Text style={[styles.pillBadgeTxt, { color: palette.fg }]}>
              LEVEL {String(unit.num).padStart(3, '0')} / 120
            </Text>
          </View>
          <View style={styles.cefrBadge}>
            <Text style={styles.cefrTxt}>{unit.cefr}</Text>
          </View>
          <Text style={styles.pageMeta} numberOfLines={1}>
            {chapter ? `${chapter.shortTitle} · ${unit.pdfPages}` : unit.pdfPages}
          </Text>
          <Pressable
            style={[styles.speakBtn, { borderColor: palette.bd, backgroundColor: palette.bg }]}
            onPress={() => {
              tapHaptic('light');
              speakText(unit.examples[0]?.ok ?? unit.title);
            }}
            hitSlop={8}
          >
            <IconVolume size={17} color={palette.fg} />
          </Pressable>
        </View>

        <Text style={styles.title}>{unit.title}</Text>
        <Text style={styles.subtitle}>{unit.subtitle}</Text>

        {showNativeHints && sourceLang !== 'en' && localized ? (
          <View style={[styles.nativeBanner, { backgroundColor: palette.bg }]}>
            <Text style={[styles.nativeTitle, nativeTextStyle, { color: palette.fg }]}>{localized.title}</Text>
            <Text style={[styles.nativeSub, nativeTextStyle]}>{localized.subtitle}</Text>
          </View>
        ) : null}

        {/* Rule block */}
        <View style={styles.ruleBox}>
          <Text style={[styles.kicker, { color: palette.fg }]}>{uiHints.ruleLabel}</Text>
          <Text style={styles.ruleTxt}>{unit.ruleSummary}</Text>
          {showNativeHints && sourceLang !== 'en' && localized?.ruleSummary ? (
            <Text style={[styles.nativeRule, nativeTextStyle]}>{localized.ruleSummary}</Text>
          ) : null}
        </View>

        {/* Visual Syntax Pattern */}
        <View style={{ gap: 6 }}>
          <Text style={styles.kicker}>{uiHints.formulaLabel}</Text>
          <View style={styles.formulaWrap}>
            {unit.formulaTiles.map((tile, i) => {
              const tc = TONE_COLORS[tile.tone];
              return (
                <View key={`${tile.label}-${i}`} style={[styles.formulaPill, { backgroundColor: tc.bg, borderColor: tc.bd }]}>
                  <Text style={[styles.formulaTxt, { color: tc.fg }]}>{tile.label}</Text>
                </View>
              );
            })}
          </View>
        </View>

        {/* Examples */}
        <View style={{ gap: 8 }}>
          <Text style={styles.kicker}>{uiHints.examplesLabel}</Text>
          {unit.examples.map((ex, i) => (
            <View key={i} style={styles.exCard}>
              <View style={styles.exRow}>
                <IconCheck size={14} color={COLORS.foundations} />
                <Text style={styles.exOk}>{ex.ok}</Text>
                <Pressable
                  style={styles.miniSpeak}
                  onPress={() => {
                    tapHaptic('light');
                    speakText(ex.ok);
                  }}
                  hitSlop={6}
                >
                  <IconVolume size={13} color={palette.fg} />
                </Pressable>
              </View>
              {ex.bad ? (
                <Text style={styles.exBad}>✕ {ex.bad}</Text>
              ) : null}
              <Text style={styles.exNote}>{ex.note}</Text>
            </View>
          ))}
        </View>

        {/* Native Language Bridge */}
        {showNativeHints && sourceLang !== 'en' && localized?.bridgeNote ? (
          <View style={styles.bridgeBox}>
            <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
              <IconBook size={14} color={palette.fg} />
              <Text style={[styles.kicker, { color: palette.fg }]}>
                {localized.bridgeTitle ?? uiHints.bridgeLabel}
              </Text>
            </View>
            <Text style={[styles.bridgeTxt, nativeTextStyle]}>{localized.bridgeNote}</Text>
          </View>
        ) : null}

        {unit.linkedSceneCode && onOpenLinkedScene ? (
          <Pressable
            style={[styles.linkedBtn, { backgroundColor: palette.bg, borderColor: palette.bd }]}
            onPress={() => {
              tapHaptic('light');
              onOpenLinkedScene(unit.linkedSceneCode!);
            }}
          >
            <IconPuzzle size={16} color={palette.fg} />
            <Text style={[styles.linkedBtnTxt, { color: palette.fg }]}>{uiHints.bonusScene}</Text>
          </Pressable>
        ) : null}
      </View>

      {/* Interactive Practice Drills */}
      <View style={styles.drillsCard}>
        <View style={styles.drillHeadRow}>
          <Text style={[styles.kicker, { color: palette.fg, flex: 1 }]}>{uiHints.practiceLabel}</Text>
          <View style={[styles.progressChip, allSolved && { backgroundColor: '#D1FAE5', borderColor: '#A7F3D0' }]}>
            <Text style={[styles.progressChipTxt, allSolved && { color: '#065F46' }]}>
              {solvedCount} / {unit.drills.length}
            </Text>
          </View>
        </View>

        {unit.drills.map((d, idx) => {
          const solved = isDrillSolved(d, idx);
          if (d.kind === 'order') {
            const tokens = shuffledMap[idx] ?? d.words;
            const built = orderedWords[idx] ?? [];
            const wrongFull = built.length === d.words.length && !solved;
            return (
              <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
                <View style={styles.drillTop}>
                  <Text style={styles.drillNum}>Q{idx + 1} · Word Order</Text>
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
                <Text style={styles.drillPrompt}>{uiHints.tapWordsHint}</Text>
                <Pressable
                  style={[
                    styles.slotBox,
                    solved && styles.slotBoxOk,
                    wrongFull && styles.slotBoxBad,
                  ]}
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
                    <Text style={ui.feedbackTextWarn}>Not quite—tap Reset or tap the box to adjust word order.</Text>
                  </View>
                ) : null}
              </View>
            );
          }

          const picked = selectedOpts[idx];
          const isWrong = Boolean(picked && picked !== d.answer);

          return (
            <View key={idx} style={[styles.drillItem, solved && styles.drillItemOk]}>
              <View style={styles.drillTop}>
                <Text style={styles.drillNum}>
                  Q{idx + 1} · {d.kind === 'gap' ? 'Fill the Gap' : d.kind === 'fix' ? 'Spot & Fix' : 'Choose Correct'}
                </Text>
              </View>

              {d.kind === 'gap' ? (
                <Text style={styles.drillPrompt}>
                  {d.before ? `${d.before} ` : ''}
                  <Text style={[styles.gapHighlight, solved && { color: COLORS.foundations }]}>
                    [{picked ?? ' ______ '}]
                  </Text>
                  {d.after ? ` ${d.after}` : ''}
                </Text>
              ) : d.kind === 'fix' ? (
                <View style={{ gap: 4 }}>
                  <Text style={styles.drillPrompt}>
                    Fix highlighted mistake:{' '}
                    <Text style={styles.fixStrike}>{d.highlight}</Text>
                  </Text>
                  <Text style={styles.fixSentence}>{d.buggy}</Text>
                </View>
              ) : (
                <Text style={styles.drillPrompt}>{d.prompt}</Text>
              )}

              <View style={styles.optCol}>
                {d.options.map((opt) => {
                  const chosen = picked === opt;
                  const optOk = chosen && opt === d.answer;
                  const optBad = chosen && opt !== d.answer;
                  return (
                    <Pressable
                      key={opt}
                      style={[
                        styles.optBtn,
                        optOk && styles.optBtnOk,
                        optBad && styles.optBtnBad,
                      ]}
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
                  <Text style={ui.feedbackTextWarn}>Try another option—check the formula pattern above!</Text>
                </View>
              ) : null}
            </View>
          );
        })}

        <Pressable
          style={[
            ui.btnPrimary,
            { backgroundColor: palette.fg, marginTop: 4 },
            !allSolved && { opacity: 0.45 },
          ]}
          disabled={!allSolved}
          onPress={() => {
            tapHaptic('success');
            onComplete(unit.code);
            setFinishedNow(true);
          }}
        >
          <Text style={ui.btnPrimaryText}>{uiHints.completeCta}</Text>
        </Pressable>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  heroCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    padding: 16,
    gap: 12,
  },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 7, flexWrap: 'wrap' },
  pillBadge: {
    paddingHorizontal: 9,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    borderWidth: 1,
  },
  pillBadgeTxt: { fontSize: 10.5, fontWeight: '800', letterSpacing: 0.4 },
  cefrBadge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  cefrTxt: { fontSize: 10.5, fontWeight: '800', color: COLORS.ink },
  pageMeta: { flex: 1, minWidth: 60, fontSize: 11.5, fontWeight: '600', color: COLORS.inkTertiary },
  speakBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  title: { fontSize: 20, lineHeight: 26, fontWeight: '800', color: COLORS.ink, letterSpacing: -0.3 },
  subtitle: { fontSize: 13.5, lineHeight: 19, fontWeight: '500', color: COLORS.inkSecondary },
  nativeBanner: { borderRadius: RADIUS.md, padding: 10, gap: 2 },
  nativeTitle: { fontSize: 14, fontWeight: '700' },
  nativeSub: { fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary },
  ruleBox: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 5,
  },
  kicker: { fontSize: 10, fontWeight: '800', letterSpacing: 0.8, color: COLORS.inkTertiary },
  ruleTxt: { fontSize: 13.5, lineHeight: 20, color: COLORS.ink, fontWeight: '500' },
  nativeRule: { fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary, marginTop: 2 },
  formulaWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  formulaPill: {
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  formulaTxt: { fontSize: 12, fontWeight: '700' },
  exCard: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 10,
    gap: 4,
  },
  exRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 7 },
  exOk: { flex: 1, fontSize: 13.5, lineHeight: 19, fontWeight: '700', color: COLORS.ink },
  miniSpeak: { padding: 3 },
  exBad: { fontSize: 12, lineHeight: 17, color: COLORS.questions, fontWeight: '600', paddingLeft: 21 },
  exNote: { fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary, paddingLeft: 21 },
  bridgeBox: {
    backgroundColor: COLORS.subtle,
    borderRadius: RADIUS.md,
    padding: 11,
    gap: 4,
  },
  bridgeTxt: { fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary },
  linkedBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
    borderWidth: 1,
  },
  linkedBtnTxt: { fontSize: 13, fontWeight: '700' },
  drillsCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 16,
    gap: 14,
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
  progressChipTxt: { fontSize: 11.5, fontWeight: '800', color: COLORS.ink },
  drillItem: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 12,
    gap: 10,
  },
  drillItemOk: { borderColor: COLORS.foundationsBorder },
  drillTop: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  drillNum: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkTertiary, textTransform: 'uppercase', letterSpacing: 0.5 },
  resetTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkSecondary },
  drillPrompt: { fontSize: 14.5, lineHeight: 21, fontWeight: '700', color: COLORS.ink },
  gapHighlight: { color: COLORS.town, fontWeight: '800' },
  fixStrike: { color: COLORS.questions, textDecorationLine: 'line-through' },
  fixSentence: { fontSize: 13.5, lineHeight: 19, color: COLORS.inkSecondary, fontStyle: 'italic' },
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
  slotTxt: { fontSize: 13.5, lineHeight: 19, fontWeight: '700', color: COLORS.ink },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  wordChip: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  wordChipTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  optCol: { gap: 7 },
  optBtn: {
    paddingHorizontal: 13,
    paddingVertical: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  optBtnOk: { borderColor: COLORS.foundations, backgroundColor: '#ECFDF5' },
  optBtnBad: { borderColor: COLORS.questions, backgroundColor: '#FFF1F2' },
  optTxt: { fontSize: 13.5, lineHeight: 19, fontWeight: '600', color: COLORS.ink },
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
    width: 58,
    height: 58,
    borderRadius: 29,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 4,
  },
  doneTitle: { fontSize: 19, lineHeight: 25, fontWeight: '800', color: COLORS.ink, textAlign: 'center' },
  nativeTitleCenter: { fontSize: 14.5, fontWeight: '700', color: COLORS.foundations, textAlign: 'center' },
  doneSub: { fontSize: 13.5, lineHeight: 19, color: COLORS.inkSecondary, textAlign: 'center' },
});
