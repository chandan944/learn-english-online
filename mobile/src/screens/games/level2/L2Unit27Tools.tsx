import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import { ToolImplementSvg, type ToolId } from '../../../components/Level2Wave3Svg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const TOOLS: Array<{ id: ToolId; name: string; cat: 'Workshop' | 'Kitchen'; uk?: string }> = [
  { id: 'hammer', name: 'Hammer', cat: 'Workshop' },
  { id: 'screwdriver', name: 'Screwdriver', cat: 'Workshop' },
  { id: 'wrench', name: 'Wrench', cat: 'Workshop', uk: 'Spanner (UK)' },
  { id: 'drill', name: 'Drill', cat: 'Workshop' },
  { id: 'saw', name: 'Saw', cat: 'Workshop' },
  { id: 'pliers', name: 'Pliers', cat: 'Workshop' },
  { id: 'tape_measure', name: 'Tape measure', cat: 'Workshop' },
  { id: 'spade', name: 'Spade', cat: 'Workshop' },
  { id: 'whisk', name: 'Whisk', cat: 'Kitchen' },
  { id: 'peeler', name: 'Peeler', cat: 'Kitchen' },
  { id: 'grater', name: 'Grater', cat: 'Kitchen' },
  { id: 'ladle', name: 'Ladle', cat: 'Kitchen' },
];

const QUIZ: Array<{ target: ToolId; label: string; opts: ToolId[] }> = [
  { target: 'wrench', label: 'Wrench (Spanner)', opts: ['hammer', 'wrench', 'pliers', 'saw'] },
  { target: 'whisk', label: 'Whisk', opts: ['ladle', 'peeler', 'whisk', 'grater'] },
  { target: 'drill', label: 'Drill', opts: ['screwdriver', 'tape_measure', 'drill', 'spade'] },
  { target: 'grater', label: 'Grater', opts: ['grater', 'whisk', 'pliers', 'hammer'] },
];

export const L2Unit27Tools: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(TOOLS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<ToolId | null>(null);
  const [score, setScore] = useState(0);

  const q = QUIZ[qIdx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['L2.27 Tools & Kitchen (12)', 'Match Quiz (4)'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <ToolImplementSvg id={active.id} size={68} />
            <View style={{ flex: 1 }}>
              <Text style={styles.eyebrow}>{active.cat.toUpperCase()} TOOL</Text>
              <Text style={styles.big}>{active.name}</Text>
              {active.uk && <Text style={ui.screenSub}>UK: {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.name)}>
              <IconVolume size={18} color={COLORS.questions} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {TOOLS.map((t) => (
              <Pressable key={t.id} style={[styles.tile, active.id === t.id && styles.ok]} onPress={() => { setActive(t); tapHaptic('light'); speakText(t.name); }}>
                <ToolImplementSvg id={t.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1}>{t.name}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Tool Match Quiz</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.eyebrow}>ROUND {qIdx + 1}/{QUIZ.length} · SCORE {score}</Text>
          <Text style={styles.big}>Tap the “{q.label}”</Text>
          <View style={styles.grid2}>
            {q.opts.map((id) => {
              const ok = picked === id && id === q.target;
              const bad = picked === id && id !== q.target;
              return (
                <Pressable
                  key={id}
                  style={[styles.qTile, ok && styles.ok, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(id);
                    const right = id === q.target;
                    tapHaptic(right ? 'success' : 'light');
                    if (right) setScore((s) => s + 1);
                    setTimeout(() => {
                      setPicked(null);
                      if (qIdx + 1 < QUIZ.length) setQIdx((i) => i + 1);
                      else onFinish();
                    }, 750);
                  }}
                >
                  <ToolImplementSvg id={id} size={62} />
                </Pressable>
              );
            })}
          </View>
          {score >= 2 && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>All 12 tools & kitchen implements mastered!</Text>
            </View>
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.questions, letterSpacing: 0.6 },
  big: { fontSize: 17.5, fontWeight: '800', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 9.5, fontWeight: '600', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  qTile: { width: '48%', alignItems: 'center', paddingVertical: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
