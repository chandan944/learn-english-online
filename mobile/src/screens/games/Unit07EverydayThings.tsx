import React, { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { ObjectSvg, type ObjectId } from '../../components/ObjectSvg';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type Cat = 'All' | 'Tech' | 'Carry' | 'Food' | 'Desk';

const OBJECTS: Array<{ id: ObjectId; label: string; cat: Exclude<Cat, 'All'>; uk?: string }> = [
  { id: 'wallet', label: 'Wallet', cat: 'Carry', uk: 'Purse (UK)' },
  { id: 'keys', label: 'Keys', cat: 'Carry' },
  { id: 'umbrella', label: 'Umbrella', cat: 'Carry' },
  { id: 'passport', label: 'Passport', cat: 'Carry' },
  { id: 'phone', label: 'Cell phone', cat: 'Tech', uk: 'Mobile phone (UK)' },
  { id: 'camera', label: 'Camera', cat: 'Tech' },
  { id: 'earphones', label: 'Earphones', cat: 'Tech' },
  { id: 'tablet', label: 'Tablet', cat: 'Tech' },
  { id: 'laptop', label: 'Laptop', cat: 'Tech' },
  { id: 'watch', label: 'Watch', cat: 'Carry' },
  { id: 'glasses', label: 'Glasses', cat: 'Carry' },
  { id: 'notebook', label: 'Notebook', cat: 'Desk' },
  { id: 'book', label: 'Book', cat: 'Desk' },
  { id: 'bottle', label: 'Bottle of water', cat: 'Food' },
  { id: 'apple', label: 'Apple', cat: 'Food' },
  { id: 'sandwich', label: 'Sandwich', cat: 'Food' },
];

const QUIZ: Array<{ target: ObjectId; opts: ObjectId[] }> = [
  { target: 'passport', opts: ['wallet', 'passport', 'notebook', 'book'] },
  { target: 'earphones', opts: ['watch', 'camera', 'earphones', 'glasses'] },
  { target: 'sandwich', opts: ['apple', 'bottle', 'sandwich', 'wallet'] },
  { target: 'umbrella', opts: ['keys', 'umbrella', 'tablet', 'laptop'] },
  { target: 'camera', opts: ['phone', 'tablet', 'watch', 'camera'] },
];

export const Unit07EverydayThings: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u07: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [cat, setCat] = useState<Cat>('All');
  const [active, setActive] = useState(OBJECTS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<ObjectId | null>(null);
  const [score, setScore] = useState(0);

  const visible = useMemo(
    () => (cat === 'All' ? OBJECTS : OBJECTS.filter((o) => o.cat === cat)),
    [cat]
  );
  const q = QUIZ[qIdx];
  const byId = (id: ObjectId) => OBJECTS.find((o) => o.id === id) ?? OBJECTS[0];
  const activeNative = loc.objects[active.id as keyof typeof loc.objects];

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
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <ObjectSvg id={active.id} size={74} />
            <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
              <Text style={styles.eyebrow}>{loc.cats[active.cat]}</Text>
              <Text style={styles.title}>{active.label}</Text>
              {activeNative && activeNative !== active.label && (
                <Text style={styles.nativeLbl}>{activeNative}</Text>
              )}
              {active.uk && <Text style={ui.screenSub}>{loc.usUkPrefix} {active.uk}</Text>}
            </View>
            <Pressable onPress={() => speakText(active.label)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>

          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['All', 'Tech', 'Carry', 'Desk', 'Food'] as Cat[]).map((c) => (
              <Pressable key={c} style={[ui.chip, cat === c && ui.chipActive]} onPress={() => setCat(c)}>
                <Text style={[ui.chipText, cat === c && ui.chipTextActive]}>{loc.cats[c]}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.grid4}>
            {visible.map((obj) => (
              <Pressable
                key={obj.id}
                style={[styles.objTile, active.id === obj.id && styles.active]}
                onPress={() => {
                  setActive(obj);
                  tapHaptic('light');
                  speakText(obj.label);
                }}
              >
                <ObjectSvg id={obj.id} size={50} />
                <Text style={styles.objName} numberOfLines={1}>{obj.label}</Text>
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.nextQuiz}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <View style={styles.rowBetween}>
            <Text style={styles.eyebrow}>{loc.roundWord} {qIdx + 1}/{QUIZ.length}</Text>
            <Text style={styles.eyebrow}>{loc.scoreWord} {score}</Text>
          </View>
          <View style={styles.rowBetween}>
            <Text style={[styles.title, { flex: 1 }]}>{loc.tapThe} “{byId(q.target).label}”</Text>
            <Pressable onPress={() => speakText(byId(q.target).label)}>
              <IconVolume size={17} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {q.opts.map((id) => {
              const ok = picked === id && id === q.target;
              const bad = picked === id && id !== q.target;
              return (
                <Pressable
                  key={id}
                  style={[styles.quizTile, ok && styles.active, bad && styles.bad]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(id);
                    if (id === q.target) {
                      setScore((s) => s + 1);
                      tapHaptic('success');
                      speakText(byId(id).label);
                    } else {
                      tapHaptic('light');
                    }
                  }}
                >
                  <ObjectSvg id={id} size={74} />
                </Pressable>
              );
            })}
          </View>
          {picked && (
            <View style={picked === q.target ? ui.feedbackOk : ui.feedbackWarn}>
              <IconCheck size={14} color={picked === q.target ? COLORS.foundations : COLORS.questions} />
              <Text style={picked === q.target ? ui.feedbackTextOk : ui.feedbackTextWarn}>
                {byId(q.target).label}
                {loc.objects[q.target] !== byId(q.target).label ? ` · ${loc.objects[q.target]}` : ''}
              </Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
            disabled={!picked}
            onPress={() => {
              if (qIdx < QUIZ.length - 1) {
                setQIdx((i) => i + 1);
                setPicked(null);
              } else {
                onFinish();
              }
            }}
          >
            <Text style={ui.btnPrimaryText}>
              {qIdx < QUIZ.length - 1 ? loc.nextObj : `${loc.completePrefix} (${score}/${QUIZ.length})`}
            </Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.home, letterSpacing: 0.6, textTransform: 'uppercase' },
  title: { fontSize: 19, fontWeight: '700', color: COLORS.ink },
  nativeLbl: { fontSize: 13.5, lineHeight: 20, fontWeight: '600', color: COLORS.home },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  objTile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  objName: { fontSize: 9.8, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quizTile: { width: '47.5%', alignItems: 'center', paddingVertical: 14, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  active: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
