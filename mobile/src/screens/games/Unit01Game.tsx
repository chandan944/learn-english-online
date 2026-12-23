import React, { useEffect, useRef, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { AvatarSvg, type AvatarId } from '../../components/AvatarSvg';
import { IconCheck, IconPlay, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const PORTRAITS: Array<{ id: AvatarId; name: string; line: string }> = [
  { id: 'maya', name: 'Maya', line: 'Hello! My name is Maya.' },
  { id: 'lucas', name: 'Lucas', line: "Hi! I'm Lucas." },
  { id: 'priya', name: 'Priya', line: "Hello! I'm Priya." },
  { id: 'devon', name: 'Devon', line: "Hi! My name's Devon." },
];
const ORDER_ANSWER: AvatarId[] = ['priya', 'devon', 'maya', 'lucas'];

export const Unit01Game: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [step, setStep] = useState(0);
  const [comparePick, setComparePick] = useState<string | null>(null);
  const [folded, setFolded] = useState<Record<string, boolean>>({});
  const [subject, setSubject] = useState<string | null>(null);
  const [verb, setVerb] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [snapOk, setSnapOk] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [pickedOrder, setPickedOrder] = useState<AvatarId[]>([]);
  const [orderOk, setOrderOk] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [flow, setFlow] = useState({ g: 'Hi!', s: 'My name', v: 'is', n: 'Asha.' });
  const [discovered, setDiscovered] = useState<string[]>(['Hi! My name is Asha.']);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const sentence = `${flow.g} ${flow.s} ${flow.v} ${flow.n}`;
  const addFlow = (g: string, s: string, v: string, n: string) => {
    setFlow({ g, s, v, n });
    const line = `${g} ${s} ${v} ${n}`;
    setDiscovered((prev) => (prev.includes(line) ? prev : [...prev, line]));
    speakText(line);
  };

  return (
    <View style={ui.card}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
        {['1.1 Compare', '1.2 Morph', '1.3 Blocks', '1.4 Listen', '1.5 Flow'].map((lbl, idx) => (
          <Pressable
            key={lbl}
            style={[ui.chip, step === idx && ui.chipActive]}
            onPress={() => setStep(idx)}
          >
            <Text style={[ui.chipText, step === idx && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {step === 0 && (
        <View style={styles.body}>
          <Text style={ui.kicker}>Unit 01 · 1.1</Text>
          <Text style={styles.title}>Saying your name</Text>
          {[
            { id: 'f', tag: 'FORMAL OR INFORMAL', line: 'Hello! I am Maya.', av: 'maya' as AvatarId },
            { id: 'c', tag: 'CASUAL', line: 'Hi! My name is Devon.', av: 'devon' as AvatarId },
          ].map((c) => (
            <Pressable
              key={c.id}
              style={styles.compareCard}
              onPress={() => {
                tapHaptic('light');
                speakText(c.line);
              }}
            >
              <AvatarSvg id={c.av} size={46} />
              <View style={{ flex: 1 }}>
                <Text style={styles.tag}>{c.tag}</Text>
                <Text style={styles.line}>{c.line}</Text>
              </View>
              <IconVolume size={16} color={COLORS.foundations} />
            </Pressable>
          ))}
          <Text style={styles.q}>Which greeting feels more casual?</Text>
          <View style={styles.twoCol}>
            {[{ id: 'f', l: 'Hello! I am...' }, { id: 'c', l: 'Hi! My name is...' }].map((o) => (
              <Pressable
                key={o.id}
                style={[
                  styles.choice,
                  comparePick === o.id && (o.id === 'c' ? styles.choiceOk : styles.choiceBad),
                ]}
                onPress={() => {
                  setComparePick(o.id);
                  tapHaptic(o.id === 'c' ? 'success' : 'light');
                }}
              >
                <Text style={styles.choiceText}>{o.l}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable
            style={[ui.btnPrimary, comparePick !== 'c' && { opacity: 0.4 }]}
            disabled={comparePick !== 'c'}
            onPress={() => setStep(1)}
          >
            <Text style={ui.btnPrimaryText}>Next: Contraction Morph</Text>
          </Pressable>
        </View>
      )}

      {step === 1 && (
        <View style={styles.body}>
          <Text style={ui.kicker}>Unit 01 · 1.2</Text>
          <Text style={styles.title}>Tap to fold contractions</Text>
          {[
            { id: 'iam', full: 'I am Priya.', short: "I'm Priya." },
            { id: 'mni', full: 'My name is Lucas.', short: "My name's Lucas." },
          ].map((p) => {
            const isFolded = Boolean(folded[p.id]);
            return (
              <Pressable
                key={p.id}
                style={[styles.morphCard, isFolded && styles.morphFolded]}
                onPress={() => {
                  tapHaptic('light');
                  const next = !isFolded;
                  setFolded((prev) => ({ ...prev, [p.id]: next }));
                  speakText(next ? p.short : p.full);
                }}
              >
                <Text style={styles.morphText}>{isFolded ? p.short : p.full}</Text>
                <View style={ui.badge}>
                  <Text style={ui.badgeText}>{isFolded ? 'Expand' : 'Fold'}</Text>
                </View>
              </Pressable>
            );
          })}
          <Pressable style={ui.btnPrimary} onPress={() => setStep(2)}>
            <Text style={ui.btnPrimaryText}>Next: Snap-Lock Blocks</Text>
          </Pressable>
        </View>
      )}

      {step === 2 && (
        <View style={styles.body}>
          <Text style={ui.kicker}>Unit 01 · 1.3</Text>
          <Text style={styles.title}>Snap: “My name is Tara.”</Text>
          <View style={styles.slotRow}>
            {[
              { role: 'SUBJECT', val: subject, c: COLORS.foundations, bg: COLORS.foundationsSoft },
              { role: 'TO BE', val: verb, c: COLORS.questions, bg: COLORS.questionsSoft },
              { role: 'NAME', val: name, c: COLORS.town, bg: COLORS.townSoft },
            ].map((s) => (
              <View
                key={s.role}
                style={[
                  styles.slot,
                  s.val ? { borderColor: s.c, backgroundColor: s.bg, borderStyle: 'solid' } : null,
                ]}
              >
                <Text style={[styles.slotRole, { color: s.val ? s.c : COLORS.inkMuted }]}>{s.role}</Text>
                <Text style={styles.slotVal}>{s.val ?? '...'}</Text>
              </View>
            ))}
          </View>
          <View style={styles.twoCol}>
            {['My name', 'I'].map((s) => (
              <Pressable key={s} style={[styles.choice, subject === s && styles.choiceOk]} onPress={() => { setSubject(s); setSnapOk('idle'); }}>
                <Text style={styles.choiceText}>{s}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.twoCol}>
            {['is', 'am'].map((v) => (
              <Pressable key={v} style={[styles.choice, verb === v && styles.choiceOk]} onPress={() => { setVerb(v); setSnapOk('idle'); }}>
                <Text style={styles.choiceText}>{v}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.twoCol}>
            {['Tara.', 'Lucas.'].map((n) => (
              <Pressable key={n} style={[styles.choice, name === n && styles.choiceOk]} onPress={() => { setName(n); setSnapOk('idle'); }}>
                <Text style={styles.choiceText}>{n}</Text>
              </Pressable>
            ))}
          </View>
          {snapOk === 'ok' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Locked in: My name is Tara.</Text>
            </View>
          )}
          {snapOk === 'bad' && (
            <View style={ui.feedbackWarn}>
              <Text style={ui.feedbackTextWarn}>Tip: "My name" pairs with "is".</Text>
            </View>
          )}
          <Pressable
            style={ui.btnPrimary}
            onPress={() => {
              if (snapOk === 'ok') { setStep(3); return; }
              const ok = subject === 'My name' && verb === 'is' && name === 'Tara.';
              setSnapOk(ok ? 'ok' : 'bad');
              tapHaptic(ok ? 'success' : 'light');
              if (ok) speakText('My name is Tara.');
            }}
          >
            <Text style={ui.btnPrimaryText}>{snapOk === 'ok' ? 'Next: Listen & Order' : 'Snap & Check'}</Text>
          </Pressable>
        </View>
      )}

      {step === 3 && (
        <View style={styles.body}>
          <Text style={ui.kicker}>Unit 01 · 1.4</Text>
          <Text style={styles.title}>Listen & order portraits</Text>
          <Pressable
            style={ui.btnSecondary}
            onPress={() => {
              timers.current.forEach(clearTimeout);
              timers.current = [];
              ORDER_ANSWER.forEach((id, i) => {
                const p = PORTRAITS.find((x) => x.id === id);
                if (!p) return;
                timers.current.push(setTimeout(() => speakText(`${i + 1}. ${p.line}`), i * 2000));
              });
            }}
          >
            <IconPlay size={13} color={COLORS.ink} />
            <Text style={ui.btnSecondaryText}>Play speaking order (4 voices)</Text>
          </Pressable>
          <View style={styles.portraitGrid}>
            {PORTRAITS.map((p) => {
              const idx = pickedOrder.indexOf(p.id);
              return (
                <Pressable
                  key={p.id}
                  style={[styles.portraitCard, idx !== -1 && styles.choiceOk]}
                  onPress={() => {
                    tapHaptic('light');
                    setOrderOk('idle');
                    setPickedOrder((prev) =>
                      prev.includes(p.id) ? prev.filter((x) => x !== p.id) : [...prev, p.id]
                    );
                  }}
                >
                  {idx !== -1 && (
                    <View style={styles.orderBadge}>
                      <Text style={styles.orderText}>{idx + 1}</Text>
                    </View>
                  )}
                  <AvatarSvg id={p.id} size={52} />
                  <Text style={styles.choiceText}>{p.name}</Text>
                </Pressable>
              );
            })}
          </View>
          {orderOk === 'ok' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Perfect speaking order!</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, pickedOrder.length !== 4 && { opacity: 0.4 }]}
            disabled={pickedOrder.length !== 4}
            onPress={() => {
              if (orderOk === 'ok') { setStep(4); return; }
              const ok = pickedOrder.every((id, i) => id === ORDER_ANSWER[i]);
              setOrderOk(ok ? 'ok' : 'bad');
              tapHaptic(ok ? 'success' : 'light');
            }}
          >
            <Text style={ui.btnPrimaryText}>{orderOk === 'ok' ? 'Next: Flowchart' : 'Check Order'}</Text>
          </Pressable>
        </View>
      )}

      {step === 4 && (
        <View style={styles.body}>
          <Text style={ui.kicker}>Unit 01 · 1.5</Text>
          <Text style={styles.title}>Sentence Flowchart</Text>
          <Pressable style={styles.flowOut} onPress={() => speakText(sentence)}>
            <Text style={styles.flowSentence}>{sentence}</Text>
            <IconVolume size={17} color={COLORS.foundations} />
          </Pressable>
          <View style={styles.twoCol}>
            {['Hi!', 'Hello!'].map((g) => (
              <Pressable key={g} style={[styles.choice, flow.g === g && styles.choiceActive]} onPress={() => addFlow(g, flow.s, flow.v, flow.n)}>
                <Text style={[styles.choiceText, flow.g === g && { color: COLORS.inkInverse }]}>{g}</Text>
              </Pressable>
            ))}
          </View>
          <View style={styles.twoCol}>
            {['My name', 'I'].map((s) => (
              <Pressable key={s} style={[styles.choice, flow.s === s && styles.choiceActive]} onPress={() => addFlow(flow.g, s, s === 'My name' ? 'is' : 'am', flow.n)}>
                <Text style={[styles.choiceText, flow.s === s && { color: COLORS.inkInverse }]}>{s}</Text>
              </Pressable>
            ))}
          </View>
          <View style={{ flexDirection: 'row', gap: 6 }}>
            {['Asha.', 'Liam.', 'Nora.'].map((n) => (
              <Pressable key={n} style={[styles.choice, { flex: 1 }, flow.n === n && styles.choiceActive]} onPress={() => addFlow(flow.g, flow.s, flow.v, n)}>
                <Text style={[styles.choiceText, flow.n === n && { color: COLORS.inkInverse }]}>{n}</Text>
              </Pressable>
            ))}
          </View>
          <Text style={styles.q}>Discovered: {discovered.length}/4 goal (12 total)</Text>
          <Pressable
            style={[ui.btnPrimary, discovered.length < 4 && { opacity: 0.4 }]}
            disabled={discovered.length < 4}
            onPress={onFinish}
          >
            <Text style={ui.btnPrimaryText}>Complete Unit 01</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  pills: { gap: 6, marginBottom: 14 },
  body: { gap: 12 },
  title: { fontSize: 21, fontWeight: '700', color: COLORS.ink },
  compareCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  tag: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  line: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  q: { fontSize: 13, fontWeight: '600', color: COLORS.inkSecondary },
  twoCol: { flexDirection: 'row', gap: 8 },
  choice: { flex: 1, minHeight: 42, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  choiceActive: { backgroundColor: COLORS.ink, borderColor: COLORS.ink },
  choiceOk: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  choiceBad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  choiceText: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink },
  morphCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 15, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  morphFolded: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  morphText: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  slotRow: { flexDirection: 'row', gap: 6 },
  slot: { flex: 1, minHeight: 62, borderRadius: 10, borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.borderStrong, backgroundColor: COLORS.canvas, alignItems: 'center', justifyContent: 'center', padding: 4 },
  slotRole: { fontSize: 9.5, fontWeight: '700', letterSpacing: 0.5 },
  slotVal: { fontSize: 14, fontWeight: '700', color: COLORS.ink, marginTop: 2 },
  portraitGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  portraitCard: { width: '48.6%', padding: 12, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.canvas, alignItems: 'center', gap: 6 },
  orderBadge: { position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  orderText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  flowOut: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  flowSentence: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
});
