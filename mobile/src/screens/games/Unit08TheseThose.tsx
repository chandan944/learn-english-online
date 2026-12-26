import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconVolume } from '../../components/Icons';
import { ObjectSvg } from '../../components/ObjectSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const PLURALS = [
  { rule: 'Add -s', from: 'book', to: 'books', note: 'Most nouns' },
  { rule: 'Add -es', from: 'watch', to: 'watches', note: 'Ends in ch, sh, x' },
  { rule: 'Drop y -> -ies', from: 'dictionary', to: 'dictionaries', note: 'Consonant + y' },
];

const DETERMINER_PAIRS = [
  ['my', 'mine'], ['your', 'yours'], ['his', 'his'],
  ['her', 'hers'], ['our', 'ours'], ['their', 'theirs'],
];

export const Unit08TheseThose: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u08: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [dist, setDist] = useState<'near' | 'far'>('near');
  const [count, setCount] = useState<'one' | 'many'>('many');
  const [flow, setFlow] = useState({ d: 'Those', o: 'my', n: 'books.' });

  const det =
    dist === 'near'
      ? count === 'one' ? 'This is' : 'These are'
      : count === 'one' ? 'That is' : 'Those are';
  const matrixLine = `${det} my ${count === 'one' ? 'watch' : 'watches'}.`;
  const flowVerb = flow.d === 'This' || flow.d === 'That' ? 'is' : 'are';
  const flowLine = `${flow.d} ${flowVerb} ${flow.o} ${flow.n}`;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.s0Title}</Text>
          <View style={styles.matrixStage}>
            <View style={{ flexDirection: 'row', gap: 6 }}>
              <ObjectSvg id="watch" size={58} />
              {count === 'many' && <ObjectSvg id="watch" size={58} />}
            </View>
            <Text style={styles.bigLine}>{matrixLine}</Text>
            <Pressable style={ui.chip} onPress={() => speakText(matrixLine)}>
              <IconVolume size={13} color={COLORS.hobbies} />
              <Text style={ui.chipText}>{loc.speakBtn}</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.btn, dist === 'near' && styles.active]} onPress={() => setDist('near')}>
              <Text style={styles.btnText}>{loc.nearBtn}</Text>
            </Pressable>
            <Pressable style={[styles.btn, dist === 'far' && styles.active]} onPress={() => setDist('far')}>
              <Text style={styles.btnText}>{loc.farBtn}</Text>
            </Pressable>
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.btn, count === 'one' && styles.active]} onPress={() => setCount('one')}>
              <Text style={styles.btnText}>{loc.oneItem}</Text>
            </Pressable>
            <Pressable style={[styles.btn, count === 'many' && styles.active]} onPress={() => setCount('many')}>
              <Text style={styles.btnText}>{loc.manyItems}</Text>
            </Pressable>
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.nextPlurals}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.s1Title}</Text>
          {PLURALS.map((p, idx) => {
            const pLoc = loc.pluralRules[idx] ?? p;
            return (
              <Pressable
                key={p.rule}
                style={styles.pluralCard}
                onPress={() => {
                  tapHaptic('light');
                  speakText(`${p.from}. ${p.to}.`);
                }}
              >
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.eyebrow}>{pLoc.rule} · {pLoc.note}</Text>
                  <Text style={[styles.bigLine, { textAlign: 'left' }]}>{p.from} {'->'} {p.to}</Text>
                </View>
                <IconVolume size={16} color={COLORS.hobbies} />
              </Pressable>
            );
          })}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.nextDet}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.s2Title}</Text>
          <View style={styles.grid2}>
            {DETERMINER_PAIRS.map(([a, b]) => (
              <Pressable key={a} style={styles.pairCard} onPress={() => speakText(`${a}. ${b}.`)}>
                <Text style={styles.pairText}>{a} {'->'} {b}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(3)}>
            <Text style={ui.btnPrimaryText}>{loc.nextFlow}</Text>
          </Pressable>
        </View>
      )}

      {stage === 3 && (
        <View style={{ gap: 12 }}>
          <Pressable style={styles.matrixStage} onPress={() => speakText(flowLine)}>
            <Text style={styles.bigLine}>{flowLine}</Text>
            <IconVolume size={16} color={COLORS.hobbies} />
          </Pressable>
          <View style={styles.row}>
            {['This', 'That', 'These', 'Those'].map((d) => (
              <Pressable key={d} style={[styles.btn, flow.d === d && styles.active]} onPress={() => setFlow((f) => ({ ...f, d }))}>
                <Text style={[styles.btnText, { fontSize: 12 }]}>{d}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {['my', "Bruno's"].map((o) => (
              <Pressable key={o} style={[styles.btn, flow.o === o && styles.active]} onPress={() => setFlow((f) => ({ ...f, o }))}>
                <Text style={styles.btnText}>{o}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {['book.', 'books.', 'dogs.'].map((n) => (
              <Pressable key={n} style={[styles.btn, flow.n === n && styles.active]} onPress={() => setFlow((f) => ({ ...f, n }))}>
                <Text style={styles.btnText}>{n}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6, textTransform: 'uppercase' },
  matrixStage: { alignItems: 'center', gap: 10, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  bigLine: { fontSize: 19, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  btn: { flex: 1, minWidth: 64, minHeight: 42, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  active: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  btnText: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  pluralCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  pairCard: { width: '47.5%', padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center' },
  pairText: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
});
