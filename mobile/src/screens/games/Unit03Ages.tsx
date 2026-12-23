import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { AgeCakeSvg, FlagSvg, type CountryCode } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const STRESS = [
  { a: 13, aSyl: ['Thir', 'TEEN'], aS: 1, b: 30, bSyl: ['THIR', 'ty'], bS: 0 },
  { a: 14, aSyl: ['Four', 'TEEN'], aS: 1, b: 40, bSyl: ['FOR', 'ty'], bS: 0 },
  { a: 15, aSyl: ['Fif', 'TEEN'], aS: 1, b: 50, bSyl: ['FIF', 'ty'], bS: 0 },
  { a: 16, aSyl: ['Six', 'TEEN'], aS: 1, b: 60, bSyl: ['SIX', 'ty'], bS: 0 },
];

const ORIGINS: Array<{ code: CountryCode; country: string; nat: string }> = [
  { code: 'es', country: 'Spain', nat: 'Spanish' },
  { code: 'it', country: 'Italy', nat: 'Italian' },
  { code: 'in', country: 'India', nat: 'Indian' },
  { code: 'jp', country: 'Japan', nat: 'Japanese' },
];

export const Unit03Ages: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [age, setAge] = useState(25);
  const [subject, setSubject] = useState<'I' | 'She' | 'They'>('I');
  const [pickedAge, setPickedAge] = useState<number | null>(null);
  const [mode, setMode] = useState<'from' | 'nat'>('from');
  const [oIdx, setOIdx] = useState(0);

  const verb = subject === 'I' ? 'am' : subject === 'She' ? 'is' : 'are';
  const ageLine = `${subject} ${verb} ${age} years old.`;
  const origin = ORIGINS[oIdx];
  const originLine = mode === 'from' ? `I am from ${origin.country}.` : `I am ${origin.nat}.`;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['3.1 Age Cake', '3.2 Stress Lab', '3.3 Origins'].map((lbl, idx) => (
          <Pressable key={lbl} style={[ui.chip, stage === idx && ui.chipActive]} onPress={() => setStage(idx)}>
            <Text style={[ui.chipText, stage === idx && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={styles.cakeBox}>
            <AgeCakeSvg age={age} size={116} />
            <Text style={styles.bigLine}>{ageLine}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(ageLine)}>
              <IconVolume size={13} color={COLORS.questions} />
              <Text style={ui.chipText}>Speak</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            {[18, 25, 34, 50].map((v) => (
              <Pressable key={v} style={[styles.pillBtn, age === v && styles.pillActive]} onPress={() => { setAge(v); tapHaptic('light'); }}>
                <Text style={[styles.pillText, age === v && { color: COLORS.inkInverse }]}>{v}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {(['I', 'She', 'They'] as const).map((s) => (
              <Pressable key={s} style={[styles.pillBtn, subject === s && styles.pillOk]} onPress={() => { setSubject(s); tapHaptic('light'); }}>
                <Text style={styles.pillText}>{s} {s === 'I' ? 'am' : s === 'She' ? 'is' : 'are'}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Stress Lab</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.heading}>13 vs 30 Syllable Stress</Text>
          {STRESS.map((p) => (
            <View key={p.a} style={styles.row}>
              {[
                { num: p.a, syl: p.aSyl, s: p.aS },
                { num: p.b, syl: p.bSyl, s: p.bS },
              ].map((item) => (
                <Pressable key={item.num} style={styles.stressCard} onPress={() => { tapHaptic('light'); speakText(String(item.num)); }}>
                  <Text style={styles.stressNum}>{item.num}</Text>
                  <View style={{ flexDirection: 'row', gap: 3 }}>
                    {item.syl.map((sy, i) => (
                      <View key={sy} style={[styles.syl, i === item.s && styles.sylStrong]}>
                        <Text style={[styles.sylText, i === item.s && { color: '#FFFFFF' }]}>{sy}</Text>
                      </View>
                    ))}
                  </View>
                </Pressable>
              ))}
            </View>
          ))}
          <View style={styles.row}>
            {[15, 50].map((n) => (
              <Pressable
                key={n}
                style={[styles.pillBtn, pickedAge === n && (n === 15 ? styles.pillOk : styles.pillBad)]}
                onPress={() => {
                  setPickedAge(n);
                  speakText(String(n));
                  tapHaptic(n === 15 ? 'success' : 'light');
                }}
              >
                <Text style={styles.pillText}>Hear {n}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Origins</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <FlagSvg code={origin.code} width={78} height={52} />
            <View style={{ flex: 1 }}>
              <Text style={styles.heading}>{originLine}</Text>
              <Pressable style={[ui.chip, { alignSelf: 'flex-start', marginTop: 6 }]} onPress={() => speakText(originLine)}>
                <IconVolume size={13} color={COLORS.foundations} />
                <Text style={ui.chipText}>Speak</Text>
              </Pressable>
            </View>
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.pillBtn, mode === 'from' && styles.pillOk]} onPress={() => setMode('from')}>
              <Text style={styles.pillText}>from + Country</Text>
            </Pressable>
            <Pressable style={[styles.pillBtn, mode === 'nat' && styles.pillOk]} onPress={() => setMode('nat')}>
              <Text style={styles.pillText}>Nationality</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            {ORIGINS.map((o, idx) => (
              <Pressable key={o.code} style={[styles.flagPick, oIdx === idx && styles.pillOk]} onPress={() => { setOIdx(idx); speakText(mode === 'from' ? `I am from ${o.country}` : `I am ${o.nat}`); }}>
                <FlagSvg code={o.code} width={44} height={30} />
              </Pressable>
            ))}
          </View>
          <View style={ui.feedbackOk}>
            <IconCheck size={14} color={COLORS.foundations} />
            <Text style={ui.feedbackTextOk}>Drop "from" before a nationality adjective.</Text>
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 03</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  cakeBox: { alignItems: 'center', gap: 8, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  bigLine: { fontSize: 19, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  heading: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', gap: 7 },
  pillBtn: { flex: 1, height: 40, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  pillActive: { backgroundColor: COLORS.ink, borderColor: COLORS.ink },
  pillOk: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  pillBad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  pillText: { fontSize: 13, fontWeight: '600', color: COLORS.ink },
  stressCard: { flex: 1, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  stressNum: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  syl: { paddingHorizontal: 5, paddingVertical: 2, borderRadius: 5, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  sylStrong: { backgroundColor: COLORS.questions, borderColor: COLORS.questions },
  sylText: { fontSize: 10, fontWeight: '700', color: COLORS.inkTertiary },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  flagPick: { flex: 1, alignItems: 'center', paddingVertical: 8, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.canvas },
});
