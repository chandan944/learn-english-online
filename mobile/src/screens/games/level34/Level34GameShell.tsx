import React, { useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { IllustratedWordSvg, type WordIconRef } from '../../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel34BaseLocale } from '../../../i18n/curriculum/level34.base';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

export interface L34Question {
  icon: WordIconRef;
  prompt: string;
  clue?: string;
  speakSample: string;
  opts: string[];
  ans: string;
}

export interface L34SnapStep {
  label: string;
  tokens: string[];
  correctOrder: string[];
}

interface Level34GameShellProps {
  badge: string;
  title: string;
  heroSpeak: string;
  playground: React.ReactNode;
  snap?: L34SnapStep;
  questions: L34Question[];
  finishLabel: string;
  onFinish: () => void;
}

/** Shared interactive engine for all 10 Level 3 (B1) and Level 4 (C1) visual games. */
export const Level34GameShell: React.FC<Level34GameShellProps> = ({
  badge,
  title,
  heroSpeak,
  playground,
  snap,
  questions,
  finishLabel,
  onFinish,
}) => {
  const { shell } = useLevel34BaseLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [ans, setAns] = useState<Record<number, string>>({});
  const [built, setBuilt] = useState<string[]>([]);

  const snapSolved = snap
    ? built.length === snap.correctOrder.length &&
      built.every((w, idx) => w === snap.correctOrder[idx])
    : true;

  const qSolved = questions.every((q, i) => ans[i] === q.ans);
  const allComplete = snapSolved && qSolved;
  const doneCount = questions.filter((q, i) => ans[i] === q.ans).length;

  return (
    <View style={[ui.card, { gap: 13 }]}>
      <View style={styles.headRow}>
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={styles.eyebrow}>{badge}</Text>
          <Text style={styles.title}>{title}</Text>
        </View>
        <Pressable
          style={styles.speakBtn}
          onPress={() => {
            tapHaptic('light');
            speakText(heroSpeak);
          }}
        >
          <IconVolume size={17} color={COLORS.hobbies} />
        </Pressable>
      </View>

      {playground}

      {snap && (
        <View style={styles.snapCard}>
          <View style={styles.headRow}>
            <Text style={[styles.eyebrow, { flex: 1, flexShrink: 1 }]}>{shell.step1Header}</Text>
            {built.length > 0 && (
              <Pressable onPress={() => setBuilt([])}>
                <Text style={styles.resetTxt}>{shell.resetBtn}</Text>
              </Pressable>
            )}
          </View>
          <Text style={styles.bold}>{snap.label}</Text>
          <View style={styles.slotBox}>
            <Text style={styles.slotTxt}>
              {built.length > 0 ? built.join(' ') : shell.slotHint}
            </Text>
          </View>
          <View style={styles.tokenWrap}>
            {snap.tokens.map((tok, i) => {
              const usedCount = built.filter((b) => b === tok).length;
              const availCount = snap.tokens.slice(0, i + 1).filter((b) => b === tok).length;
              const used = usedCount >= availCount;
              return (
                <Pressable
                  key={`${tok}-${i}`}
                  disabled={used}
                  style={[styles.tokBtn, used && { opacity: 0.32 }]}
                  onPress={() => {
                    const next = [...built, tok];
                    setBuilt(next);
                    const done =
                      next.length === snap.correctOrder.length &&
                      next.every((w, k) => w === snap.correctOrder[k]);
                    tapHaptic(done ? 'success' : 'light');
                    if (done) speakText(next.join(' '));
                  }}
                >
                  <Text style={styles.tokTxt}>{tok}</Text>
                </Pressable>
              );
            })}
          </View>
          {snapSolved && (
            <View style={ui.feedbackOk}>
              <IconCheck size={13} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{shell.orderCorrect}</Text>
            </View>
          )}
        </View>
      )}

      <View style={styles.qHeader}>
        <Text style={[styles.eyebrow, { flex: 1, flexShrink: 1 }]}>{shell.step2Header}</Text>
        <Text style={[styles.countTxt, { flexShrink: 0 }]}>
          {shell.solvedCountFmt(doneCount, questions.length)}
        </Text>
      </View>

      {questions.map((q, i) => (
        <View key={q.prompt} style={styles.vCard}>
          <IllustratedWordSvg icon={q.icon} size={46} />
          <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
            <View style={styles.headRow}>
              <Text style={[styles.bold, { flex: 1, flexShrink: 1 }]}>{q.prompt}</Text>
              <Pressable onPress={() => speakText(q.speakSample)} hitSlop={8}>
                <IconVolume size={14} color={COLORS.hobbies} />
              </Pressable>
            </View>
            {sourceLang !== 'en' && showNativeHints && q.clue ? (
              <Text style={styles.clueTxt}>{q.clue}</Text>
            ) : null}
            <View style={styles.optRow}>
              {q.opts.map((opt) => {
                const isSel = ans[i] === opt;
                return (
                  <Pressable
                    key={opt}
                    style={[styles.btn, isSel && (opt === q.ans ? styles.ok : styles.bad)]}
                    onPress={() => {
                      setAns((p) => ({ ...p, [i]: opt }));
                      tapHaptic(opt === q.ans ? 'success' : 'light');
                    }}
                  >
                    <Text style={[styles.bold, { textAlign: 'center', flexShrink: 1 }]}>{opt}</Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        </View>
      ))}

      {allComplete && (
        <View style={ui.feedbackOk}>
          <IconCheck size={14} color={COLORS.foundations} />
          <Text style={ui.feedbackTextOk}>{shell.allFinishedMsg}</Text>
        </View>
      )}

      <Pressable
        style={[ui.btnPrimary, !allComplete && { opacity: 0.45 }]}
        disabled={!allComplete}
        onPress={onFinish}
      >
        <Text style={ui.btnPrimaryText}>{finishLabel}</Text>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  headRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  eyebrow: { fontSize: 10, fontWeight: '800', color: COLORS.hobbies, letterSpacing: 0.6 },
  title: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clueTxt: { fontSize: 12, fontWeight: '600', color: COLORS.town, lineHeight: 17 },
  countTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkTertiary },
  speakBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: COLORS.hobbiesSoft,
    borderWidth: 1,
    borderColor: COLORS.hobbiesBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  snapCard: {
    gap: 8,
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  resetTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.abilities },
  slotBox: {
    padding: 10,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  slotTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  tokenWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  tokBtn: {
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.hobbiesBorder,
  },
  tokTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  qHeader: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  vCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  optRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: {
    flex: 1,
    minWidth: 96,
    minHeight: 37,
    paddingHorizontal: 10,
    paddingVertical: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
