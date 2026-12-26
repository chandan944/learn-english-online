import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { PetSvg } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const RULES = [
  { tag: 'SINGULAR + ’S', before: 'the mother of Lizzie', after: "Lizzie's mother", rule: "Add 's to show one person owns something." },
  { tag: 'TWO OWNERS', before: 'the parrot of Juan and Beth', after: "Juan and Beth's parrot", rule: "Add 's only to the last name." },
  { tag: 'PLURAL ENDING IN S', before: 'the cat of my parents', after: "my parents' cat", rule: "Add just the apostrophe (') with no extra s." },
  { tag: 'IRREGULAR PLURAL', before: 'the parrot of the children', after: "the children's parrot", rule: "Words not ending in s still take 's." },
];

const REWRITE_ITEMS = [
  { prompt: 'the son of Ben', opts: ["Ben's son", "Bens' son", 'son Ben'], ans: "Ben's son" },
  { prompt: 'the house of Debbie', opts: ["Debbies' house", "Debbie's house", 'house Debbie'], ans: "Debbie's house" },
  { prompt: 'the car of Marco and Kate', opts: ["Marco's and Kate's car", "Marco and Kate's car", "Marco Kate's car"], ans: "Marco and Kate's car" },
  { prompt: 'the rabbit of my cousins', opts: ["my cousin's rabbit", "my cousins' rabbit", "my cousins's rabbit"], ans: "my cousins' rabbit" },
];

const SCRAMBLE_TARGET = ['Kevin', 'is', "Sharon's", 'uncle.'];
const SCRAMBLE_POOL = ['uncle.', 'Kevin', "Sharon's", 'is'];

export const Unit06Apostrophes: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u06: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [activeRule, setActiveRule] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [order, setOrder] = useState<string[]>([]);

  const allRewritesOk = REWRITE_ITEMS.every((r, i) => answers[i] === r.ans);
  const scrambleOk = order.length === 4 && order.every((w, i) => w === SCRAMBLE_TARGET[i]);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.tabs.map((lbl, idx) => (
          <Pressable key={lbl} style={[ui.chip, stage === idx && ui.chipActive]} onPress={() => setStage(idx)}>
            <Text style={[ui.chipText, stage === idx && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.s0Title}</Text>
          <View style={styles.focusBox}>
            <PetSvg id={activeRule >= 2 ? 'cat' : 'parrot'} size={62} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{loc.rules[activeRule]?.tag ?? RULES[activeRule].tag}</Text>
              <Text style={styles.struck}>{RULES[activeRule].before}</Text>
              <Text style={styles.after}>{RULES[activeRule].after}</Text>
            </View>
            <Pressable onPress={() => speakText(RULES[activeRule].after)}>
              <IconVolume size={17} color={COLORS.foundations} />
            </Pressable>
          </View>

          {RULES.map((r, i) => {
            const locRule = loc.rules[i] ?? r;
            return (
              <Pressable
                key={r.tag}
                style={[styles.ruleCard, activeRule === i && styles.ruleActive]}
                onPress={() => {
                  setActiveRule(i);
                  tapHaptic('light');
                  speakText(r.after);
                }}
              >
                <Text style={styles.eyebrow}>{locRule.tag}</Text>
                <Text style={styles.ruleMain}>{r.after}</Text>
                <Text style={ui.screenSub}>{locRule.rule}</Text>
              </Pressable>
            );
          })}

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.nextRewrite}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.s1Title}</Text>
          {REWRITE_ITEMS.map((item, idx) => (
            <View key={item.prompt} style={{ gap: 6 }}>
              <Text style={styles.prompt}>
                {idx + 1}. {item.prompt}
                {loc.rewriteHints?.[idx] ? ` · ${loc.rewriteHints[idx]}` : ''}
              </Text>
              <View style={{ gap: 6 }}>
                {item.opts.map((opt) => {
                  const picked = answers[idx] === opt;
                  return (
                    <Pressable
                      key={opt}
                      style={[
                        styles.optBtn,
                        picked && (opt === item.ans ? styles.optOk : styles.optBad),
                      ]}
                      onPress={() => {
                        setAnswers((prev) => ({ ...prev, [idx]: opt }));
                        tapHaptic(opt === item.ans ? 'success' : 'light');
                        if (opt === item.ans) speakText(opt);
                      }}
                    >
                      <Text style={styles.optText}>{opt}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          ))}
          <Pressable style={[ui.btnPrimary, !allRewritesOk && { opacity: 0.45 }]} disabled={!allRewritesOk} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.nextOrder}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>{loc.s2Title}</Text>
          <View style={styles.slotBox}>
            <Text style={styles.after}>
              {order.length > 0 ? order.join(' ') : loc.tapHint}
            </Text>
          </View>
          <View style={styles.tileRow}>
            {SCRAMBLE_POOL.map((word) => {
              const used = order.includes(word);
              return (
                <Pressable
                  key={word}
                  style={[styles.tile, used && styles.tileUsed]}
                  onPress={() => {
                    tapHaptic('light');
                    setOrder((prev) =>
                      prev.includes(word) ? prev.filter((x) => x !== word) : [...prev, word]
                    );
                  }}
                >
                  <Text style={styles.optText}>{word}</Text>
                </Pressable>
              );
            })}
          </View>
          {scrambleOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{loc.exactSentencePrefix} “Kevin is Sharon's uncle.”</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !scrambleOk && { opacity: 0.45 }]} disabled={!scrambleOk} onPress={() => { speakText("Kevin is Sharon's uncle."); onFinish(); }}>
            <Text style={ui.btnPrimaryText}>{loc.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 19, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  focusBox: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  struck: { fontSize: 12, color: COLORS.inkTertiary, textDecorationLine: 'line-through' },
  after: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  ruleCard: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, gap: 2 },
  ruleActive: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  ruleMain: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  prompt: { fontSize: 13.5, fontWeight: '700', color: COLORS.ink },
  optBtn: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated },
  optOk: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  optBad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  optText: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink },
  slotBox: { minHeight: 54, justifyContent: 'center', padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderStyle: 'dashed', borderColor: COLORS.borderStrong },
  tileRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { paddingHorizontal: 14, paddingVertical: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  tileUsed: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundations },
});
