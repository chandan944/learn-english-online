import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const GAPS = [
  { s: 'They ___ a car.', opts: ['have', 'has'], ans: 'have' },
  { s: 'You ___ a chair.', opts: ['have', 'has'], ans: 'have' },
  { s: 'He ___ a dog.', opts: ['have', 'has'], ans: 'has' },
  { s: 'We ___ a daughter.', opts: ['have', 'has'], ans: 'have' },
  { s: 'It ___ a door.', opts: ['have', 'has'], ans: 'has' },
];

const NEG_DRILL = [
  { s: "Kaleh ___ a dog.", opts: ["doesn't have", "doesn't has"], ans: "doesn't have" },
  { s: "Alyssa and Logan ___ a garage.", opts: ['do not have', 'does not have'], ans: 'do not have' },
  { s: "Greendale ___ a church.", opts: ["don't have", "doesn't have"], ans: "doesn't have" },
];

const RENTALS = [
  {
    name: 'Riverside Apartment',
    price: '$800/month',
    desc: 'Three bedrooms and two bathrooms. Beautiful park next door.',
  },
  {
    name: 'Lake View',
    price: '$900/month',
    desc: 'Two bedrooms and a kitchen in the basement. Yard, but no garage.',
  },
  {
    name: 'Stone Hill',
    price: '$1,500/month',
    desc: 'Four bedrooms and a bathroom with a bathtub and a shower.',
  },
];

const AD_QS = [
  { q: 'Riverside Apartment has one bathroom.', ans: false, note: 'It has two bathrooms.' },
  { q: 'Lake View has a yard.', ans: true, note: 'Yes, it has a beautiful yard.' },
  { q: 'Lake View has a garage.', ans: false, note: 'No garage at Lake View.' },
  { q: 'Stone Hill has a shower.', ans: true, note: 'It has a bathtub and a shower.' },
];

export const Unit28Have: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [subj, setSubj] = useState<'I' | 'You' | 'We' | 'They' | 'He' | 'She' | 'It'>('I');
  const [gaps, setGaps] = useState<Record<number, string>>({});
  const [negAns, setNegAns] = useState<Record<number, string>>({});
  const [ukShort, setUkShort] = useState(true);
  const [tf, setTf] = useState<Record<number, boolean>>({});

  const verb = subj === 'He' || subj === 'She' || subj === 'It' ? 'has' : 'have';
  const gapsOk = GAPS.every((g, i) => gaps[i] === g.ans);
  const negOk = NEG_DRILL.every((g, i) => negAns[i] === g.ans);
  const tfOk = AD_QS.every((q, i) => tf[i] === q.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['28.1 have / has (5)', '28.2 Negatives & got', '28.3 Rentals (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Subject + have / has</Text>
          <View style={styles.snapRow}>
            <View style={styles.snapBlock}><Text style={styles.snapTxt}>{subj}</Text></View>
            <View style={[styles.snapBlock, { backgroundColor: COLORS.home }]}><Text style={styles.snapTxt}>{verb}</Text></View>
            <View style={[styles.snapBlock, { backgroundColor: COLORS.subtle }]}><Text style={styles.bold}>a house.</Text></View>
            <Pressable onPress={() => speakText(`${subj} ${verb} a house.`)}>
              <IconVolume size={17} color={COLORS.home} />
            </Pressable>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['I', 'You', 'We', 'They', 'He', 'She', 'It'] as const).map((s) => (
              <Pressable key={s} style={[ui.chip, subj === s && ui.chipActive]} onPress={() => { setSubj(s); tapHaptic('light'); }}>
                <Text style={[ui.chipText, subj === s && ui.chipTextActive]}>{s}</Text>
              </Pressable>
            ))}
          </ScrollView>

          {GAPS.map((g, i) => (
            <View key={g.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {g.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, gaps[i] === opt && (opt === g.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setGaps((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !gapsOk && { opacity: 0.45 }]} disabled={!gapsOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Negatives & "have got"</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>Always use “have” in negatives</Text>
          <View style={styles.noteBox}>
            <Text style={styles.eyebrow}>UK ALTERNATIVE · HAVE GOT</Text>
            <Text style={styles.bold}>
              {ukShort ? "I've got a dog.  /  He hasn't got a dog." : 'I have got a dog.  /  He has not got a dog.'}
            </Text>
            <View style={{ flexDirection: 'row', gap: 8, marginTop: 4 }}>
              <Pressable style={ui.chip} onPress={() => setUkShort((v) => !v)}>
                <Text style={ui.chipText}>{ukShort ? 'Expand Full Form' : 'Fold Contraction'}</Text>
              </Pressable>
              <Pressable style={ui.chip} onPress={() => speakText(ukShort ? "I've got a dog. He hasn't got a dog." : 'I have got a dog. He has not got a dog.')}>
                <IconVolume size={13} color={COLORS.home} />
                <Text style={ui.chipText}>Hear</Text>
              </Pressable>
            </View>
          </View>

          {NEG_DRILL.map((g, i) => (
            <View key={g.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {g.s}</Text>
              <View style={styles.row}>
                {g.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, negAns[i] === opt && (opt === g.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setNegAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}

          <Pressable style={[ui.btnPrimary, !negOk && { opacity: 0.45 }]} disabled={!negOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Properties to Rent</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>Read rental ads: True or False?</Text>
          {RENTALS.map((r) => (
            <View key={r.name} style={styles.adCard}>
              <View style={styles.rowBetween}>
                <Text style={styles.bold}>{r.name}</Text>
                <Text style={styles.price}>{r.price}</Text>
              </View>
              <Text style={ui.screenSub}>{r.desc}</Text>
            </View>
          ))}
          {AD_QS.map((q, i) => (
            <View key={q.q} style={styles.tfCard}>
              <Text style={styles.bold}>{i + 1}. {q.q}</Text>
              <View style={styles.row}>
                {[true, false].map((val) => (
                  <Pressable
                    key={String(val)}
                    style={[styles.btn, tf[i] === val && (val === q.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setTf((p) => ({ ...p, [i]: val })); tapHaptic(val === q.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{val ? 'True' : 'False'}</Text>
                  </Pressable>
                ))}
              </View>
              {tf[i] !== undefined && (
                <Text style={{ fontSize: 11.5, color: tf[i] === q.ans ? COLORS.home : COLORS.questions }}>{q.note}</Text>
              )}
            </View>
          ))}
          {tfOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>All 4 property facts checked!</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !tfOk && { opacity: 0.45 }]} disabled={!tfOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 28</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  bold: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  snapRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  snapBlock: { paddingHorizontal: 14, paddingVertical: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.town },
  snapTxt: { fontSize: 14, fontWeight: '800', color: '#FFFFFF' },
  noteBox: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder, gap: 4 },
  adCard: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 3 },
  tfCard: { padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  price: { fontSize: 12, fontWeight: '800', color: COLORS.home },
  row: { flexDirection: 'row', gap: 8 },
  btn: { flex: 1, height: 38, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
