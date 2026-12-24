import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconMessage, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg } from '../../components/IllustratedWord';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  EVERYDAY_PHRASES,
  GRAMMAR_BLUEPRINTS,
  LEVEL_2_UNITS,
} from '../../data/multiBooks';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

export const PhrasesStudio: React.FC<{ onPracticeInChat: () => void }> = ({ onPracticeInChat }) => {
  const [tone, setTone] = useState<'polite' | 'casual'>('polite');

  return (
    <View style={{ gap: 11 }}>
      <View style={styles.toggleRow}>
        {(['polite', 'casual'] as const).map((t) => (
          <Pressable key={t} style={[ui.chip, tone === t && ui.chipActive]} onPress={() => setTone(t)}>
            <Text style={[ui.chipText, tone === t && ui.chipTextActive]}>
              {t === 'polite' ? 'Polite / Natural' : 'Casual / Fast'}
            </Text>
          </Pressable>
        ))}
      </View>

      {EVERYDAY_PHRASES.map((p) => {
        const line = tone === 'polite' ? p.polite : p.casual;
        return (
          <View key={p.id} style={[ui.card, { gap: 10 }]}>
            <View style={styles.row}>
              <IllustratedWordSvg icon={p.icon} size={52} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.eyebrow}>{p.scenario.toUpperCase()} SCENARIO</Text>
                <Text style={styles.quote}>“{line}”</Text>
                <Text style={ui.screenSub}>{p.note}</Text>
              </View>
            </View>
            <View style={{ flexDirection: 'row', gap: 8 }}>
              <Pressable style={[ui.btnSecondary, ui.btnSmall, { flex: 1 }]} onPress={() => speakText(line)}>
                <IconVolume size={14} color={COLORS.foundations} />
                <Text style={ui.btnSecondaryText}>Speak</Text>
              </Pressable>
              <Pressable style={[ui.btnPrimary, ui.btnSmall, { flex: 1 }]} onPress={onPracticeInChat}>
                <IconMessage size={14} color={COLORS.inkInverse} />
                <Text style={ui.btnPrimaryText}>Use in Chat</Text>
              </Pressable>
            </View>
          </View>
        );
      })}
    </View>
  );
};

export const GrammarStudio: React.FC = () => {
  const [picked, setPicked] = useState<Record<string, string>>({});

  return (
    <View style={{ gap: 11 }}>
      {GRAMMAR_BLUEPRINTS.map((g) => (
        <View key={g.id} style={[ui.card, { gap: 10 }]}>
          <View style={styles.rowBetween}>
            <Text style={styles.title}>{g.title}</Text>
            <View style={ui.badge}><Text style={ui.badgeText}>{g.level}</Text></View>
          </View>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {g.blocks.map((b) => (
              <View key={b.label} style={[styles.blk, { backgroundColor: b.bg }]}>
                <Text style={styles.blkTxt}>{b.label}</Text>
              </View>
            ))}
          </ScrollView>
          <Pressable style={styles.sayBox} onPress={() => speakText(g.example)}>
            <Text style={[styles.bold, { flex: 1 }]}>{g.example}</Text>
            <IconVolume size={16} color={COLORS.abilities} />
          </Pressable>
          <Text style={ui.screenSub}>{g.tip}</Text>
          <Text style={styles.bold}>Check: {g.q}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {g.opts.map((opt) => {
              const ok = picked[g.id] === opt && opt === g.ans;
              const bad = picked[g.id] === opt && opt !== g.ans;
              return (
                <Pressable
                  key={opt}
                  style={[styles.btn, ok && styles.ok, bad && styles.bad]}
                  onPress={() => { setPicked((p) => ({ ...p, [g.id]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>
      ))}
    </View>
  );
};

export const Level2to4Studio: React.FC<{ level: '2' | '3' | '4' }> = ({ level }) => {
  const [ans, setAns] = useState<Record<number, string>>({});

  if (level === '2') {
    const miniDrills = [
      { icon: 'atlas:headache' as const, q: 'Health: "Mary\'s back ___."', opts: ['hurts', 'pain'], ans: 'hurts' },
      { icon: 'atlas:storm' as const, q: 'Weather: "Look at the dark clouds. It\'s ___."', opts: ['cloudy', 'cloud'], ans: 'cloudy' },
      { icon: 'food:burger' as const, q: 'Irregular Past: "Yesterday we ___ lunch together."', opts: ['ate', 'eated'], ans: 'ate' },
      { icon: 'atlas:planet' as const, q: 'Superlative: "Jupiter is the ___ planet."', opts: ['biggest', 'most big'], ans: 'biggest' },
    ];
    return (
      <View style={{ gap: 11 }}>
        <View style={[ui.card, { gap: 9 }]}>
          <Text style={styles.title}>Level 2 Flagship Visual Drills</Text>
          {miniDrills.map((d, i) => (
            <View key={d.q} style={styles.drillRow}>
              <IllustratedWordSvg icon={d.icon} size={46} />
              <View style={{ flex: 1, gap: 5 }}>
                <Text style={styles.bold}>{d.q}</Text>
                <View style={{ flexDirection: 'row', gap: 7 }}>
                  {d.opts.map((o) => (
                    <Pressable key={o} style={[styles.btn, ans[i] === o && (o === d.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: o })); tapHaptic(o === d.ans ? 'success' : 'light'); }}>
                      <Text style={styles.bold}>{o}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
        </View>

        <View style={[ui.card, { gap: 8 }]}>
          <Text style={styles.title}>All {LEVEL_2_UNITS.length} Level 2 Course Units</Text>
          {LEVEL_2_UNITS.map((u) => (
            <Pressable key={u.code} style={styles.uRow} onPress={() => speakText(`${u.title}. ${u.focus}`)}>
              <IllustratedWordSvg icon={u.icon} size={40} />
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>UNIT {u.code} · {u.section.toUpperCase()}</Text>
                <Text style={styles.bold}>{u.title}</Text>
                <Text style={ui.screenSub}>{u.focus}</Text>
              </View>
              <IconVolume size={15} color={COLORS.routines} />
            </Pressable>
          ))}
        </View>
      </View>
    );
  }

  const advModules =
    level === '3'
      ? [
          { icon: 'atlas:rocket' as const, title: 'Narrative Tenses', focus: 'Past simple vs past continuous in storytelling', q: 'While I ___ home, it started to rain.', opts: ['was walking', 'walked'], ans: 'was walking' },
          { icon: 'atlas:lightbulb' as const, title: 'Modals of Advice & Deduction', focus: 'must / might / could + infinitive', q: 'Her lights are off. She ___ be asleep.', opts: ['must', 'can'], ans: 'must' },
          { icon: 'atlas:compass' as const, title: 'Phrasal Verbs in Context', focus: 'figure out, put off, look forward to', q: 'Never ___ until tomorrow what you can do today.', opts: ['put off', 'put on'], ans: 'put off' },
          { icon: 'subj:english' as const, title: 'Reported Speech', focus: 'Backshifting say / tell & time words', q: 'He told me he ___ busy the next day.', opts: ['was', 'is'], ans: 'was' },
        ]
      : [
          { icon: 'atlas:planet' as const, title: 'Inversion for Emphasis', focus: 'Not only did..., Rarely have..., Seldom do...', q: 'Not only ___ he speak Spanish, he writes poetry.', opts: ['does', 'is'], ans: 'does' },
          { icon: 'atlas:microscope' as const, title: 'Mixed Conditionals', focus: 'Past unreal action with present consequence', q: 'If I had taken that flight, I ___ in Paris now.', opts: ['would be', 'would have been'], ans: 'would be' },
          { icon: 'atlas:robot' as const, title: 'Academic Hedging & Clefts', focus: 'It was X who..., What surprised me was...', q: 'What stood out most ___ the visual clarity.', opts: ['was', 'were'], ans: 'was' },
          { icon: 'inst:saxophone' as const, title: 'Idiomatic Nuance & Tone', focus: 'diplomatic disagreement & formal register', q: 'With all due ___, I think the data suggests otherwise.', opts: ['respect', 'feeling'], ans: 'respect' },
        ];

  return (
    <View style={{ gap: 11 }}>
      {advModules.map((m, i) => (
        <View key={m.title} style={[ui.card, { gap: 9 }]}>
          <View style={styles.row}>
            <IllustratedWordSvg icon={m.icon} size={50} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>LEVEL {level} VISUAL LAB</Text>
              <Text style={styles.title}>{m.title}</Text>
              <Text style={ui.screenSub}>{m.focus}</Text>
            </View>
          </View>
          <Text style={styles.bold}>{m.q}</Text>
          <View style={{ flexDirection: 'row', gap: 8 }}>
            {m.opts.map((o) => (
              <Pressable key={o} style={[styles.btn, ans[i] === o && (o === m.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: o })); tapHaptic(o === m.ans ? 'success' : 'light'); }}>
                <Text style={styles.bold}>{o}</Text>
              </Pressable>
            ))}
          </View>
          {ans[i] === m.ans && (
            <View style={ui.feedbackOk}>
              <IconCheck size={13} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Solved! Speak aloud to lock the structure.</Text>
            </View>
          )}
        </View>
      ))}
    </View>
  );
};

const styles = StyleSheet.create({
  toggleRow: { flexDirection: 'row', gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  quote: { fontSize: 15, fontWeight: '700', color: COLORS.ink, lineHeight: 21 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  blk: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: RADIUS.sm },
  blkTxt: { fontSize: 12.5, fontWeight: '800', color: '#FFFFFF' },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  btn: { flex: 1, height: 37, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  drillRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  uRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
