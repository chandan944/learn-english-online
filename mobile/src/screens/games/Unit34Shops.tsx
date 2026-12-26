import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { FitCheckSvg } from '../../components/ClothesShopVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const VERB_DRILL = [
  { s: 'Hannah ___ a yellow skirt.', opts: ['choose', 'chooses'], ans: 'chooses' },
  { s: 'Elliot and Ruby ___ a new couch.', opts: ['buy', 'buys'], ans: 'buy' },
  { s: "Jess's dad ___ her a new bike.", opts: ['buy', 'buys'], ans: 'buys' },
  { s: 'Gayle and Mike ___ shoes at the market.', opts: ['sell', 'sells'], ans: 'sell' },
  { s: 'The shoes ___ me.', opts: ['fit', 'fits'], ans: 'fit' },
];

const OPP_MATCH = [
  { left: 'not expensive enough', opts: ['too cheap', 'too expensive'], ans: 'too cheap' },
  { left: 'not short enough', opts: ['too short', 'too long'], ans: 'too long' },
  { left: 'not new enough', opts: ['too old', 'too new'], ans: 'too old' },
  { left: 'not big enough', opts: ['too big', 'too small'], ans: 'too small' },
];

const CHAT_Q = [
  { q: 'What kind of skirt did Jack spot?', opts: ['a long black skirt', 'a short red skirt'], ans: 'a long black skirt' },
  { q: 'Put in order: [She] [buys] [green / long] [dress]', opts: ['She buys a long green dress.', 'She buys a green long dress.'], ans: 'She buys a long green dress.' },
];

export const Unit34Shops: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [verbs, setVerbs] = useState<Record<number, string>>({});
  const [fitMode, setFitMode] = useState<'small' | 'good' | 'big'>('good');
  const [pairs, setPairs] = useState<Record<number, string>>({});
  const [chatAns, setChatAns] = useState<Record<number, string>>({});

  const verbsOk = VERB_DRILL.every((v, i) => verbs[i] === v.ans);
  const pairsOk = OPP_MATCH.every((p, i) => pairs[i] === p.ans);
  const chatOk = CHAT_Q.every((c, i) => chatAns[i] === c.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u34.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u34.s0Title}</Text>
          <View style={styles.tagWrap}>
            {[
              'Ana owns a red hat.',
              'Choose a new shirt!',
              'Luc sells old clothes.',
              'They want new shoes.',
              'The hat fits Jane.',
              "Let's buy some hats!",
            ].map((line) => (
              <Pressable key={line} style={ui.chip} onPress={() => speakText(line)}>
                <IconVolume size={12} color={COLORS.home} />
                <Text style={ui.chipText}>
                  {line}{loc.u34.verbLineNative?.[line] ? ` — ${loc.u34.verbLineNative[line]}` : ''}
                </Text>
              </Pressable>
            ))}
          </View>

          {VERB_DRILL.map((v, i) => (
            <View key={v.s} style={{ gap: 4 }}>
              <Text style={styles.bold}>{i + 1}. {v.s}</Text>
              <View style={styles.row}>
                {v.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, verbs[i] === opt && (opt === v.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setVerbs((p) => ({ ...p, [i]: opt })); tapHaptic(opt === v.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !verbsOk && { opacity: 0.45 }]} disabled={!verbsOk} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u34.nextFit}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u34.s1Title}</Text>
          <FitCheckSvg mode={fitMode} />
          <View style={styles.row}>
            {([
              ['small', 'not big enough'],
              ['good', 'big enough'],
              ['big', 'too big'],
            ] as const).map(([m, lbl]) => (
              <Pressable
                key={m}
                style={[styles.btn, fitMode === m && styles.ok]}
                onPress={() => { setFitMode(m); tapHaptic('light'); speakText(lbl); }}
              >
                <Text style={[styles.bold, { fontSize: 11.5, textAlign: 'center' }]}>{lbl}</Text>
                {loc.u34.fitNotes?.[m] ? (
                  <Text style={{ fontSize: 9.5, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 14 }}>{loc.u34.fitNotes[m]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Text style={styles.eyebrow}>{loc.u34.matchTag}</Text>
          {OPP_MATCH.map((m, i) => (
            <View key={m.left} style={{ gap: 4 }}>
              <Text style={styles.bold}>{m.left}  {'<->'}  ?</Text>
              {loc.u34.oppNative?.[m.left] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 17 }]}>{loc.u34.oppNative[m.left]}</Text>
              ) : null}
              <View style={styles.row}>
                {m.opts.map((opt) => (
                  <Pressable
                    key={opt}
                    style={[styles.btn, pairs[i] === opt && (opt === m.ans ? styles.ok : styles.bad)]}
                    onPress={() => { setPairs((p) => ({ ...p, [i]: opt })); tapHaptic(opt === m.ans ? 'success' : 'light'); }}
                  >
                    <Text style={styles.bold}>{opt}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !pairsOk && { opacity: 0.45 }]} disabled={!pairsOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u34.nextChat}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u34.s2Title}</Text>
          <View style={styles.chatBox}>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Selma: </Text>Hi Jack. They have cheap white sneakers here!</Text>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Jack: </Text>There is a long black skirt in Benedict's. Mom's is old.</Text>
            <Text style={styles.chatMsg}><Text style={styles.bold}>Helena: </Text>Cheap red sweaters on Park Street. Come now!</Text>
            {loc.u34.chatNative ? (
              <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18, marginTop: 4 }]}>{loc.u34.chatNative}</Text>
            ) : null}
          </View>
          {CHAT_Q.map((c, i) => (
            <View key={c.q} style={{ gap: 5 }}>
              <Text style={styles.bold}>{i + 1}. {c.q}</Text>
              {loc.u34.chatQNative?.[i] ? (
                <Text style={[ui.screenSub, { fontSize: 12, lineHeight: 18 }]}>{loc.u34.chatQNative[i]}</Text>
              ) : null}
              {c.opts.map((opt) => (
                <Pressable
                  key={opt}
                  style={[styles.opt, chatAns[i] === opt && (opt === c.ans ? styles.ok : styles.bad)]}
                  onPress={() => { setChatAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === c.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {chatOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u34.chatOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !chatOk && { opacity: 0.45 }]} disabled={!chatOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u34.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6 },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  tagWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  chatBox: { padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 6 },
  chatMsg: { fontSize: 12.8, color: COLORS.inkSecondary, lineHeight: 18 },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
