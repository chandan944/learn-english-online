import React, { useEffect, useRef, useState } from 'react';
import {
  Image,
  type ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path, Text as SvgText } from 'react-native-svg';
import { AvatarSvg, type AvatarId } from '../../components/AvatarSvg';
import { IconCheck, IconPlay, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useUnitLabels } from '../../i18n/curriculum/resolveLevel1';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('');

const MORPH_PAIRS = [
  { id: 'iam', full: 'I am Maya.', short: "I'm Maya.", rule: 'Drop "a", add apostrophe' },
  { id: 'mni', full: 'My name is Devon.', short: "My name's Devon.", rule: 'Drop "i", add apostrophe' },
  { id: 'she', full: 'She is Priya.', short: "She's Priya.", rule: 'Drop "i", add apostrophe' },
  { id: 'he', full: 'He is Lucas.', short: "He's Lucas.", rule: 'Drop "i", add apostrophe' },
];

const REWRITE_QUIZ = [
  { prompt: 'I am Nora.', opts: ["I'm Nora.", "I's Nora.", 'Am Nora.'], ans: "I'm Nora." },
  { prompt: 'My name is Arun.', opts: ["My name're Arun.", "My name's Arun.", "My's name Arun."], ans: "My name's Arun." },
  { prompt: 'She is Lyla.', opts: ["She's Lyla.", "She'm Lyla.", "She're Lyla."], ans: "She's Lyla." },
  { prompt: 'He is Tom.', opts: ["He'm Tom.", "He's Tom.", "He're Tom."], ans: "He's Tom." },
];

const SNAP_GOALS = [
  { prompt: 'Build a formal intro for Tara using "My name".', s: 'My name', v: 'is', n: 'Tara.' },
  { prompt: 'Build a direct intro for Lucas using "I".', s: 'I', v: 'am', n: 'Lucas.' },
  { prompt: 'Introduce Maya using "She".', s: 'She', v: 'is', n: 'Maya.' },
];

const PORTRAITS: Array<{ id: AvatarId; name: string; line: string; role: string }> = [
  { id: 'maya', name: 'Maya', line: 'Hello! My name is Maya.', role: 'Formal greeting' },
  { id: 'lucas', name: 'Lucas', line: "Hi! I'm Lucas.", role: 'Short contraction' },
  { id: 'priya', name: 'Priya', line: "Hello! I'm Priya.", role: 'Friendly intro' },
  { id: 'devon', name: 'Devon', line: "Hi! My name's Devon.", role: 'Casual contraction' },
];
const ORDER_ANSWER: AvatarId[] = ['priya', 'devon', 'maya', 'lucas'];

const JigsawBlock: React.FC<{
  label: string;
  role: string;
  color: string;
  soft: string;
  hasLeftNotch?: boolean;
  hasRightTab?: boolean;
}> = ({ label, role, color, soft, hasLeftNotch = false, hasRightTab = false }) => {
  const d = hasLeftNotch && hasRightTab
    ? 'M12 6 H96 Q102 6 102 12 V23 Q113 23 113 33 Q113 43 102 43 V56 Q102 62 96 62 H12 Q6 62 6 56 V43 Q17 43 17 33 Q17 23 6 23 V12 Q6 6 12 6 Z'
    : hasRightTab
    ? 'M8 6 H96 Q102 6 102 12 V23 Q113 23 113 33 Q113 43 102 43 V56 Q102 62 96 62 H8 Q2 62 2 56 V12 Q2 6 8 6 Z'
    : 'M12 6 H102 Q108 6 108 12 V56 Q108 62 102 62 H12 Q6 62 6 56 V43 Q17 43 17 33 Q17 23 6 23 V12 Q6 6 12 6 Z';
  return (
    <Svg width="33%" height={68} viewBox="0 0 116 68">
      <Path d={d} fill={soft} stroke={color} strokeWidth="2" />
      <SvgText x={hasLeftNotch ? 60 : 54} y="25" textAnchor="middle" fontSize="9.5" fontWeight="700" fill={color}>
        {role}
      </SvgText>
      <SvgText x={hasLeftNotch ? 60 : 54} y="46" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#171714">
        {label}
      </SvgText>
    </Svg>
  );
};

interface Unit01GameProps {
  banner?: ImageSourcePropType;
  onFinish: () => void;
}

export const Unit01Game: React.FC<Unit01GameProps> = ({ banner, onFinish }) => {
  const labels = useUnitLabels();
  const [step, setStep] = useState(0);
  const [comparePick, setComparePick] = useState<string | null>(null);
  const [spelled, setSpelled] = useState('MAYA');
  const [folded, setFolded] = useState<Record<string, boolean>>({});
  const [quizAns, setQuizAns] = useState<Record<number, string>>({});
  const [snapIdx, setSnapIdx] = useState(0);
  const [subject, setSubject] = useState('My name');
  const [verb, setVerb] = useState('is');
  const [name, setName] = useState('Tara.');
  const [snapState, setSnapState] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [pickedOrder, setPickedOrder] = useState<AvatarId[]>([]);
  const [orderState, setOrderState] = useState<'idle' | 'ok' | 'bad'>('idle');
  const [flow, setFlow] = useState({ g: 'Hi!', s: 'My name', v: 'is', n: 'Asha.' });
  const [discovered, setDiscovered] = useState<string[]>(['Hi! My name is Asha.']);
  const [roleStep, setRoleStep] = useState(0);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const goal = SNAP_GOALS[snapIdx];
  const allRewriteOk = REWRITE_QUIZ.every((q, i) => quizAns[i] === q.ans);
  const sentence = `${flow.g} ${flow.s} ${flow.v} ${flow.n}`;

  const addFlow = (g: string, s: string, v: string, n: string) => {
    setFlow({ g, s, v, n });
    const line = `${g} ${s} ${v} ${n}`;
    setDiscovered((prev) => (prev.includes(line) ? prev : [...prev, line]));
    tapHaptic('light');
    speakText(line);
  };

  return (
    <View style={styles.wrap}>
      {banner && (
        <View style={styles.bannerFrame}>
          <Image source={banner} style={styles.bannerImg} resizeMode="cover" />
          <View style={styles.bannerScrim}>
            <Text style={styles.bannerKicker}>UNIT 01 · CHAPTER 01</Text>
            <Text style={styles.bannerTitle}>Introducing yourself</Text>
          </View>
        </View>
      )}

      <View style={ui.card}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.pills}>
          {['1.1 Key & A-Z', '1.2 Morph', '1.3 Jigsaw', '1.4 Listen', '1.5 Flow', '1.6 Dialogue'].map((lbl, idx) => (
            <Pressable
              key={lbl}
              style={[ui.chip, step === idx && ui.chipActive]}
              onPress={() => {
                tapHaptic('light');
                setStep(idx);
              }}
            >
              <Text style={[ui.chipText, step === idx && ui.chipTextActive]}>{lbl}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {step === 0 && (
          <View style={styles.body}>
            <Text style={styles.title}>Saying & spelling your name</Text>
            {[
              { id: 'f', tag: 'FORMAL OR INFORMAL', line: 'Hello! I am Maya.', tip: 'Works in meetings, classrooms, and first intros.', av: 'maya' as AvatarId },
              { id: 'c', tag: 'CASUAL CONVERSATION', line: 'Hi! My name is Devon.', tip: 'Warm, relaxed greeting with friends and peers.', av: 'devon' as AvatarId },
            ].map((c) => (
              <Pressable key={c.id} style={styles.compareCard} onPress={() => { tapHaptic('light'); speakText(c.line); }}>
                <AvatarSvg id={c.av} size={50} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.tag}>{c.tag}</Text>
                  <Text style={styles.line}>{c.line}</Text>
                  <Text style={styles.tip}>{c.tip}</Text>
                </View>
                <IconVolume size={17} color={COLORS.foundations} />
              </Pressable>
            ))}

            <View style={styles.sectionBox}>
              <View style={styles.rowBetween}>
                <Text style={styles.subHead}>Spell your name aloud (A–Z)</Text>
                <Pressable style={ui.chip} onPress={() => speakText(spelled.split('').join(', '))}>
                  <IconVolume size={12} color={COLORS.foundations} />
                  <Text style={ui.chipText}>{spelled || 'Tap letters'}</Text>
                </Pressable>
              </View>
              <View style={styles.alphaGrid}>
                {ALPHABET.map((letter) => (
                  <Pressable
                    key={letter}
                    style={styles.alphaKey}
                    onPress={() => {
                      tapHaptic('light');
                      speakText(letter);
                      setSpelled((prev) => (prev.length >= 10 ? letter : prev + letter));
                    }}
                  >
                    <Text style={styles.alphaText}>{letter}</Text>
                  </Pressable>
                ))}
              </View>
              <Pressable onPress={() => setSpelled('')}>
                <Text style={[styles.tag, { alignSelf: 'flex-end' }]}>{labels.clear}</Text>
              </Pressable>
            </View>

            <Text style={styles.q}>Quick check: Which greeting feels more casual?</Text>
            <View style={styles.twoCol}>
              {[{ id: 'f', l: 'Hello! I am...' }, { id: 'c', l: 'Hi! My name is...' }].map((o) => (
                <Pressable
                  key={o.id}
                  style={[styles.choice, comparePick === o.id && (o.id === 'c' ? styles.choiceOk : styles.choiceBad)]}
                  onPress={() => { setComparePick(o.id); tapHaptic(o.id === 'c' ? 'success' : 'light'); }}
                >
                  <Text style={styles.choiceText}>{o.l}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={[ui.btnPrimary, comparePick !== 'c' && { opacity: 0.45 }]} disabled={comparePick !== 'c'} onPress={() => setStep(1)}>
              <Text style={ui.btnPrimaryText}>Next: Contraction Morph</Text>
            </Pressable>
          </View>
        )}

        {step === 1 && (
          <View style={styles.body}>
            <Text style={styles.title}>Natural spoken contractions</Text>
            <Text style={ui.screenSub}>Tap each card to fold or expand it and hear the difference.</Text>
            {MORPH_PAIRS.map((p) => {
              const isFolded = Boolean(folded[p.id]);
              return (
                <Pressable
                  key={p.id}
                  style={[styles.morphCard, isFolded && styles.morphFolded]}
                  onPress={() => {
                    const next = !isFolded;
                    setFolded((prev) => ({ ...prev, [p.id]: next }));
                    tapHaptic('light');
                    speakText(next ? p.short : p.full);
                  }}
                >
                  <View>
                    <Text style={styles.morphText}>{isFolded ? p.short : p.full}</Text>
                    <Text style={styles.tip}>{p.rule}</Text>
                  </View>
                  <View style={ui.badge}>
                    <Text style={ui.badgeText}>{isFolded ? 'Expand' : 'Fold'}</Text>
                  </View>
                </Pressable>
              );
            })}

            <Text style={styles.subHead}>Rewrite challenge (4/4)</Text>
            {REWRITE_QUIZ.map((rq, idx) => (
              <View key={rq.prompt} style={{ gap: 6 }}>
                <Text style={styles.q}>{idx + 1}. {rq.prompt}</Text>
                <View style={{ flexDirection: 'row', gap: 6 }}>
                  {rq.opts.map((opt) => {
                    const picked = quizAns[idx] === opt;
                    return (
                      <Pressable
                        key={opt}
                        style={[
                          styles.choice,
                          { flex: 1 },
                          picked && (opt === rq.ans ? styles.choiceOk : styles.choiceBad),
                        ]}
                        onPress={() => {
                          setQuizAns((prev) => ({ ...prev, [idx]: opt }));
                          tapHaptic(opt === rq.ans ? 'success' : 'light');
                          if (opt === rq.ans) speakText(opt);
                        }}
                      >
                        <Text style={[styles.choiceText, { fontSize: 11.5 }]} numberOfLines={1}>{opt}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            ))}

            <Pressable style={[ui.btnPrimary, !allRewriteOk && { opacity: 0.45 }]} disabled={!allRewriteOk} onPress={() => setStep(2)}>
              <Text style={ui.btnPrimaryText}>Next: Jigsaw Block Builder</Text>
            </Pressable>
          </View>
        )}

        {step === 2 && (
          <View style={styles.body}>
            <View style={styles.rowBetween}>
              <Text style={styles.title}>Jigsaw Grammar Blocks</Text>
              <Text style={styles.tag}>{snapIdx + 1}/{SNAP_GOALS.length}</Text>
            </View>
            <Text style={ui.screenSub}>{goal.prompt}</Text>

            <View style={styles.jigsawRow}>
              <JigsawBlock label={subject} role="SUBJECT" color={COLORS.foundations} soft={COLORS.foundationsSoft} hasRightTab />
              <JigsawBlock label={verb} role="TO BE" color={COLORS.questions} soft={COLORS.questionsSoft} hasLeftNotch hasRightTab />
              <JigsawBlock label={name} role="NAME" color={COLORS.town} soft={COLORS.townSoft} hasLeftNotch />
            </View>

            <View style={styles.sectionBox}>
              <Text style={styles.tag}>SUBJECT</Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {['My name', 'I', 'She'].map((s) => (
                  <Pressable key={s} style={[styles.choice, { flex: 1 }, subject === s && styles.choiceOk]} onPress={() => { setSubject(s); setSnapState('idle'); }}>
                    <Text style={styles.choiceText}>{s}</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.tag}>VERB</Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {['is', 'am', 'are'].map((v) => (
                  <Pressable key={v} style={[styles.choice, { flex: 1 }, verb === v && styles.choiceOk]} onPress={() => { setVerb(v); setSnapState('idle'); }}>
                    <Text style={styles.choiceText}>{v}</Text>
                  </Pressable>
                ))}
              </View>
              <Text style={styles.tag}>NAME</Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {['Tara.', 'Lucas.', 'Maya.'].map((n) => (
                  <Pressable key={n} style={[styles.choice, { flex: 1 }, name === n && styles.choiceOk]} onPress={() => { setName(n); setSnapState('idle'); }}>
                    <Text style={styles.choiceText}>{n}</Text>
                  </Pressable>
                ))}
              </View>
            </View>

            {snapState === 'ok' && (
              <View style={ui.feedbackOk}>
                <IconCheck size={14} color={COLORS.foundations} />
                <Text style={ui.feedbackTextOk}>Perfect snap: “{subject} {verb} {name}”</Text>
              </View>
            )}
            {snapState === 'bad' && (
              <View style={ui.feedbackWarn}>
                <Text style={ui.feedbackTextWarn}>Check the goal: “{goal.s} {goal.v} {goal.n}”</Text>
              </View>
            )}

            <Pressable
              style={ui.btnPrimary}
              onPress={() => {
                if (snapState === 'ok') {
                  if (snapIdx < SNAP_GOALS.length - 1) {
                    setSnapIdx((i) => i + 1);
                    setSnapState('idle');
                  } else {
                    setStep(3);
                  }
                  return;
                }
                const ok = subject === goal.s && verb === goal.v && name === goal.n;
                setSnapState(ok ? 'ok' : 'bad');
                tapHaptic(ok ? 'success' : 'light');
                if (ok) speakText(`${subject} ${verb} ${name}`);
              }}
            >
              <Text style={ui.btnPrimaryText}>
                {snapState === 'ok' ? (snapIdx < SNAP_GOALS.length - 1 ? labels.nextStep : `${labels.next}: Listen & Order`) : labels.checkAnswer}
              </Text>
            </Pressable>
          </View>
        )}

        {step === 3 && (
          <View style={styles.body}>
            <Text style={styles.title}>Listen & order portraits</Text>
            <Text style={ui.screenSub}>Tap play to hear all four speakers, then tap each portrait in speaking order.</Text>
            <Pressable
              style={ui.btnSecondary}
              onPress={() => {
                timers.current.forEach(clearTimeout);
                timers.current = [];
                ORDER_ANSWER.forEach((id, i) => {
                  const p = PORTRAITS.find((x) => x.id === id);
                  if (!p) return;
                  timers.current.push(setTimeout(() => speakText(`${i + 1}. ${p.line}`), i * 2100));
                });
              }}
            >
              <IconPlay size={13} color={COLORS.ink} />
              <Text style={ui.btnSecondaryText}>Play all 4 voices</Text>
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
                      setOrderState('idle');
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
                    <AvatarSvg id={p.id} size={56} />
                    <Text style={styles.choiceText}>{p.name}</Text>
                    <Text style={styles.tip}>{orderState === 'ok' ? p.line : p.role}</Text>
                  </Pressable>
                );
              })}
            </View>
            {orderState === 'ok' && (
              <View style={ui.feedbackOk}>
                <IconCheck size={14} color={COLORS.foundations} />
                <Text style={ui.feedbackTextOk}>Exact order! All four transcripts unlocked above.</Text>
              </View>
            )}
            <Pressable
              style={[ui.btnPrimary, pickedOrder.length !== 4 && { opacity: 0.45 }]}
              disabled={pickedOrder.length !== 4}
              onPress={() => {
                if (orderState === 'ok') { setStep(4); return; }
                const ok = pickedOrder.every((id, i) => id === ORDER_ANSWER[i]);
                setOrderState(ok ? 'ok' : 'bad');
                tapHaptic(ok ? 'success' : 'light');
              }}
            >
              <Text style={ui.btnPrimaryText}>{orderState === 'ok' ? `${labels.next}: Flowchart` : labels.checkAnswer}</Text>
            </Pressable>
          </View>
        )}

        {step === 4 && (
          <View style={styles.body}>
            <Text style={styles.title}>Branching Sentence Flowchart</Text>
            <Pressable style={styles.flowOut} onPress={() => speakText(sentence)}>
              <Text style={styles.flowSentence}>{sentence}</Text>
              <IconVolume size={17} color={COLORS.foundations} />
            </Pressable>
            <Svg width="100%" height={22} viewBox="0 0 300 22">
              <Path d="M35 2 C90 20, 210 2, 265 20" stroke={COLORS.foundations} strokeWidth="2" fill="none" strokeDasharray="4 4" />
            </Svg>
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
            <View style={styles.sectionBox}>
              <Text style={styles.tag}>DISCOVERED {discovered.length}/12 COMBINATIONS</Text>
              <View style={styles.discWrap}>
                {discovered.map((d) => (
                  <View key={d} style={ui.badge}><Text style={ui.badgeText}>{d}</Text></View>
                ))}
              </View>
            </View>
            <Pressable style={[ui.btnPrimary, discovered.length < 4 && { opacity: 0.45 }]} disabled={discovered.length < 4} onPress={() => setStep(5)}>
              <Text style={ui.btnPrimaryText}>Next: Live Mini-Dialogue</Text>
            </Pressable>
          </View>
        )}

        {step === 5 && (
          <View style={styles.body}>
            <Text style={styles.title}>Speak your first conversation</Text>
            <View style={styles.compareCard}>
              <AvatarSvg id="maya" size={48} />
              <View style={{ flex: 1 }}>
                <Text style={styles.tag}>MAYA</Text>
                <Text style={styles.line}>Hi! My name's Maya. What's your name?</Text>
              </View>
              <Pressable onPress={() => speakText("Hi! My name's Maya. What's your name?")}>
                <IconVolume size={17} color={COLORS.foundations} />
              </Pressable>
            </View>
            {[
              { id: 1, text: "Hello! I'm ready to learn." },
              { id: 2, text: "Hi! My name's Chandan. Nice to meet you!" },
            ].map((opt) => (
              <Pressable
                key={opt.id}
                style={[styles.morphCard, roleStep === opt.id && styles.morphFolded]}
                onPress={() => {
                  setRoleStep(opt.id);
                  tapHaptic('success');
                  speakText(opt.text);
                }}
              >
                <Text style={[styles.choiceText, { flex: 1 }]}>{opt.text}</Text>
                <IconVolume size={15} color={COLORS.foundations} />
              </Pressable>
            ))}
            {roleStep > 0 && (
              <View style={ui.feedbackOk}>
                <IconCheck size={14} color={COLORS.foundations} />
                <Text style={ui.feedbackTextOk}>Maya: “Nice to meet you too! Let's try Unit 02 next.”</Text>
              </View>
            )}
            <Pressable style={[ui.btnPrimary, roleStep === 0 && { opacity: 0.45 }]} disabled={roleStep === 0} onPress={onFinish}>
              <Text style={ui.btnPrimaryText}>{labels.finishUnit} 01</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  bannerFrame: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.foundationsSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14, backgroundColor: 'rgba(23,23,20,0.48)' },
  bannerKicker: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  bannerTitle: { fontSize: 21, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 },
  pills: { gap: 6, marginBottom: 14 },
  body: { gap: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  title: { fontSize: 20, fontWeight: '700', color: COLORS.ink, letterSpacing: -0.3 },
  subHead: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  compareCard: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 13, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  tag: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  line: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  tip: { fontSize: 11.5, color: COLORS.inkSecondary, marginTop: 1 },
  q: { fontSize: 13, fontWeight: '600', color: COLORS.inkSecondary },
  sectionBox: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 8 },
  alphaGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
  alphaKey: { width: '12.7%', height: 34, borderRadius: 7, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  alphaText: { fontSize: 12.5, fontWeight: '700', color: COLORS.ink },
  twoCol: { flexDirection: 'row', gap: 8 },
  choice: { flex: 1, minHeight: 42, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center', paddingHorizontal: 8 },
  choiceActive: { backgroundColor: COLORS.ink, borderColor: COLORS.ink },
  choiceOk: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  choiceBad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  choiceText: { fontSize: 13, fontWeight: '600', color: COLORS.ink },
  morphCard: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, gap: 8 },
  morphFolded: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  morphText: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink },
  jigsawRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginHorizontal: -4 },
  portraitGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  portraitCard: { width: '48.6%', padding: 12, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.canvas, alignItems: 'center', gap: 5 },
  orderBadge: { position: 'absolute', top: 6, right: 6, width: 22, height: 22, borderRadius: 11, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  orderText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  flowOut: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  flowSentence: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  discWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 5 },
});
