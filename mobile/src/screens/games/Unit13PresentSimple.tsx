import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh02Locale } from '../../i18n/curriculum/ch02.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const ENDINGS = [
  { verb: 'eat -> eats', sound: '/s/', rule: 'Most verbs: add -s', ex: 'She eats lunch at noon.' },
  { verb: 'leave -> leaves', sound: '/z/', rule: 'Voiced endings: -s sounds like z', ex: 'Rob leaves work at 7pm.' },
  { verb: 'finish -> finishes', sound: '/iz/', rule: 'Ends in sh, ch, o, ss, x, z: add -es', ex: 'He finishes work at 5pm.' },
  { verb: 'watch -> watches', sound: '/iz/', rule: 'Extra syllable "-iz"', ex: 'She watches TV at night.' },
];

const FIX_ITEMS = [
  { prompt: 'He wake / wakes up at 7.', opts: ['wake', 'wakes'], ans: 'wakes' },
  { prompt: 'You leave / leaves home at 8.', opts: ['leave', 'leaves'], ans: 'leave' },
  { prompt: 'My parents eat / eats lunch at 2.', opts: ['eat', 'eats'], ans: 'eat' },
  { prompt: 'My brother work / works with animals.', opts: ['work', 'works'], ans: 'works' },
];

export const Unit13PresentSimple: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh02Locale();
  const [stage, setStage] = useState(0);
  const [picked, setPicked] = useState<Record<number, string>>({});
  const [flow, setFlow] = useState({ s: 'I', t: 'at noon.' });

  const allOk = FIX_ITEMS.every((x, i) => picked[i] === x.ans);
  const verb = flow.s === 'My brother' ? 'starts' : 'start';
  const flowLine = `${flow.s} ${verb} work ${flow.t}`;

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u13.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u13.s0Title}</Text>
          {ENDINGS.map((e, idx) => (
            <Pressable key={e.verb} style={styles.card} onPress={() => { tapHaptic('light'); speakText(e.ex); }}>
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <View style={{ flexDirection: 'row', alignItems: 'center', flexWrap: 'wrap', gap: 6 }}>
                  <Text style={styles.main}>{e.verb}</Text>
                  <View style={ui.badge}><Text style={ui.badgeText}>{e.sound}</Text></View>
                </View>
                <Text style={ui.screenSub}>{e.ex}</Text>
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u13.soundNotes[idx]}</Text>
              </View>
              <IconVolume size={16} color={COLORS.routines} />
            </Pressable>
          ))}
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u13.nextFix}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u13.s1Title}</Text>
          {FIX_ITEMS.map((item, idx) => (
            <View key={item.prompt} style={{ gap: 6 }}>
              <Text style={styles.main}>{idx + 1}. {item.prompt}</Text>
              <View style={styles.row}>
                {item.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, picked[idx] === opt && (opt === item.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setPicked((p) => ({ ...p, [idx]: opt })); tapHaptic(opt === item.ans ? 'success' : 'light'); }}
                  >
                    <Text style={[styles.main, { textAlign: 'center' }]}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.u13.all4Ok}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u13.nextFlow}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Pressable style={styles.hero} onPress={() => speakText(flowLine)}>
            <Text style={styles.heroLine}>{flowLine}</Text>
            <IconVolume size={17} color={COLORS.routines} />
          </Pressable>
          <View style={styles.row}>
            {['I', 'My brother', 'They'].map((s) => (
              <Pressable key={s} style={[styles.btn, flow.s === s && styles.ok]} onPress={() => { setFlow((f) => ({ ...f, s })); speakText(`${s} ${s === 'My brother' ? 'starts' : 'start'} work ${flow.t}`); }}>
                <Text style={[styles.main, { fontSize: 12.5, textAlign: 'center' }]}>{s}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.row}>
            {['at noon.', 'at 2:30pm.', 'at 9am.'].map((t) => (
              <Pressable key={t} style={[styles.btn, flow.t === t && styles.ok]} onPress={() => { setFlow((f) => ({ ...f, t })); speakText(`${flow.s} ${verb} work ${t}`); }}>
                <Text style={[styles.main, { fontSize: 12.5, textAlign: 'center' }]}>{t}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u13.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  card: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  main: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  ok: { borderColor: COLORS.routines, backgroundColor: COLORS.routinesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  hero: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.routinesSoft, borderWidth: 1, borderColor: COLORS.routinesBorder },
  heroLine: { fontSize: 19, fontWeight: '700', color: COLORS.ink, flex: 1, minWidth: 0 },
});
