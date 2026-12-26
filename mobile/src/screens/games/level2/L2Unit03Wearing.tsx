import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ClothingSvg, type ClothingId } from '../../../components/ClothesShopVisuals';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const SPELL_FIX = [
  { base: 'use (drop silent -e)', opts: ['useing', 'using'], ans: 'using' },
  { base: 'cut (double final t)', opts: ['cuting', 'cutting'], ans: 'cutting' },
  { base: 'win (double final n)', opts: ['winning', 'wining'], ans: 'winning' },
  { base: 'come (drop silent -e)', opts: ['comeing', 'coming'], ans: 'coming' },
];

const MIX_QS = [
  { id: 'coat' as ClothingId, color: '#0284C7', s: 'Today Emma is ___ a blue coat.', opts: ['wear', 'wearing'], ans: 'wearing' },
  { id: 'dress' as ClothingId, color: '#DC2626', s: "Julie doesn't usually ___ red dresses.", opts: ['wear', 'wearing'], ans: 'wear' },
  { id: 'pants' as ClothingId, color: '#C2410C', s: 'Sam ___ wearing orange pants right now.', opts: ['is', 'are'], ans: 'is' },
  { id: 'hat' as ClothingId, color: '#6D28D9', s: 'They ___ wearing purple hats today.', opts: ['is', 'are'], ans: 'are' },
];

export const L2Unit03Wearing: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u03 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [garment, setGarment] = useState<ClothingId>('dress');
  const [color, setColor] = useState({ name: 'red', hex: '#DC2626' });
  const [spell, setSpell] = useState<Record<number, string>>({});
  const [ans, setAns] = useState<Record<number, string>>({});

  const liveLine = `Today she is wearing a ${color.name} ${garment}.`;
  const spellOk = SPELL_FIX.every((x, i) => spell[i] === x.ans);
  const allOk = MIX_QS.every((m, i) => ans[i] === m.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u03.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{u03.title}</Text>
          <View style={styles.hero}>
            <ClothingSvg id={garment} tint={color.hex} size={74} />
            <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
              <Text style={styles.eyebrow}>{u03.eyebrow}</Text>
              <Text style={styles.big}>{liveLine}</Text>
              <Text style={ui.screenSub}>{u03.contrast}</Text>
            </View>
            <Pressable onPress={() => speakText(liveLine)}>
              <IconVolume size={18} color={COLORS.routines} />
            </Pressable>
          </View>

          <View style={styles.row}>
            {[
              { name: 'red' as const, hex: '#DC2626' },
              { name: 'blue' as const, hex: '#0284C7' },
              { name: 'green' as const, hex: '#15803D' },
              { name: 'purple' as const, hex: '#7C3AED' },
            ].map((c) => (
              <Pressable key={c.name} style={[styles.btn, { minWidth: 68 }, color.name === c.name && styles.ok]} onPress={() => { setColor(c); tapHaptic('light'); }}>
                <Text style={styles.btnTxt}>{u03.colors[c.name]}</Text>
              </Pressable>
            ))}
          </View>

          <View style={styles.row}>
            {(['dress', 'coat', 'jacket', 'shirt'] as const).map((g) => (
              <Pressable key={g} style={[styles.btn, { minWidth: 68 }, garment === g && styles.ok]} onPress={() => { setGarment(g); speakText(`She is wearing a ${color.name} ${g}`); }}>
                <Text style={styles.btnTxt}>{u03.garments[g]}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u03.next1}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          {SPELL_FIX.map((s, i) => (
            <View key={s.base} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {u03.spellHints[i] ?? s.base}</Text>
              <View style={styles.row}>
                {s.opts.map((opt) => (
                  <Pressable key={opt} style={[styles.btn, spell[i] === opt && (opt === s.ans ? styles.ok : styles.bad)]} onPress={() => { setSpell((p) => ({ ...p, [i]: opt })); tapHaptic(opt === s.ans ? 'success' : 'light'); }}>
                    <Text style={styles.btnTxt}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !spellOk && { opacity: 0.45 }]} disabled={!spellOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{u03.next2}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          {MIX_QS.map((m, i) => (
            <View key={m.s} style={styles.vCard}>
              <ClothingSvg id={m.id} tint={m.color} size={48} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{m.s}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u03.mixHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {m.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === m.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === m.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u03.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u03.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6 },
  big: { fontSize: 16, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.town },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 74, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 13, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
