import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { PetSvg, type PetId } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const FAMILY = [
  { id: 'gp', role: 'Grandparents', desc: 'Your mother or father’s parents.', c: COLORS.town, bg: COLORS.townSoft },
  { id: 'mom', role: 'Mother', desc: 'Female parent (mom / mum).', c: COLORS.foundations, bg: COLORS.foundationsSoft },
  { id: 'dad', role: 'Father', desc: 'Male parent (dad).', c: COLORS.foundations, bg: COLORS.foundationsSoft },
  { id: 'aunt', role: 'Aunt', desc: 'Your parent’s sister.', c: COLORS.questions, bg: COLORS.questionsSoft },
  { id: 'uncle', role: 'Uncle', desc: 'Your parent’s brother.', c: COLORS.questions, bg: COLORS.questionsSoft },
  { id: 'you', role: 'You', desc: 'Center of your family tree!', c: COLORS.ink, bg: COLORS.subtle },
  { id: 'sis', role: 'Sister', desc: 'Female sibling.', c: COLORS.routines, bg: COLORS.routinesSoft },
  { id: 'bro', role: 'Brother', desc: 'Male sibling.', c: COLORS.routines, bg: COLORS.routinesSoft },
  { id: 'cousin', role: 'Cousin', desc: 'Child of your aunt or uncle.', c: COLORS.hobbies, bg: COLORS.hobbiesSoft },
];

const PETS: Array<{ id: PetId; label: string; fact: string }> = [
  { id: 'cat', label: 'Cat', fact: 'Quiet pet that purrs.' },
  { id: 'dog', label: 'Dog', fact: 'Friendly companion.' },
  { id: 'rabbit', label: 'Rabbit', fact: 'Long ears and soft fur.' },
  { id: 'fish', label: 'Fish', fact: 'Swims in a tank.' },
  { id: 'parrot', label: 'Parrot', fact: 'Colorful talking bird.' },
  { id: 'tortoise', label: 'Tortoise', fact: 'Slow walker with a shell.' },
  { id: 'snake', label: 'Snake', fact: 'Long reptile with no legs.' },
  { id: 'horse', label: 'Horse', fact: 'Fast animal people ride.' },
];

export const Unit04FamilyPets: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [node, setNode] = useState(FAMILY[0]);
  const [pet, setPet] = useState(PETS[0]);
  const [pick, setPick] = useState<PetId | null>(null);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['4.1 Family Tree', '4.2 Pet Gallery', '4.3 Pet Quiz'].map((lbl, idx) => (
          <Pressable key={lbl} style={[ui.chip, stage === idx && ui.chipActive]} onPress={() => setStage(idx)}>
            <Text style={[ui.chipText, stage === idx && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={styles.tree}>
            <Pressable style={[styles.tNode, { borderColor: node.id === 'gp' ? FAMILY[0].c : COLORS.borderDefault, backgroundColor: node.id === 'gp' ? FAMILY[0].bg : COLORS.elevated }]} onPress={() => { setNode(FAMILY[0]); speakText(FAMILY[0].role); }}>
              <Text style={styles.tText}>Grandparents</Text>
            </Pressable>
            <View style={styles.conn} />
            <View style={styles.tRow4}>
              {FAMILY.slice(1, 5).map((n) => (
                <Pressable key={n.id} style={[styles.tNode, { flex: 1, borderColor: n.c, backgroundColor: node.id === n.id ? n.bg : COLORS.elevated }]} onPress={() => { setNode(n); tapHaptic('light'); speakText(n.role); }}>
                  <Text style={styles.tText}>{n.role}</Text>
                </Pressable>
              ))}
            </View>
            <View style={styles.conn} />
            <View style={styles.tRow4}>
              {FAMILY.slice(5).map((n) => (
                <Pressable key={n.id} style={[styles.tNode, { flex: 1, borderColor: n.c, backgroundColor: node.id === n.id ? n.bg : COLORS.elevated }]} onPress={() => { setNode(n); tapHaptic('light'); speakText(n.role); }}>
                  <Text style={styles.tText}>{n.role}</Text>
                </Pressable>
              ))}
            </View>
          </View>
          <View style={ui.feedbackOk}>
            <Text style={ui.feedbackTextOk}>{node.role}: {node.desc}</Text>
            <Pressable onPress={() => speakText(node.role)}>
              <IconVolume size={15} color={COLORS.foundations} />
            </Pressable>
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Pet Gallery</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <PetSvg id={pet.id} size={70} />
            <View style={{ flex: 1 }}>
              <Text style={styles.title}>{pet.label}</Text>
              <Text style={ui.screenSub}>{pet.fact}</Text>
            </View>
          </View>
          <View style={styles.grid4}>
            {PETS.map((p) => (
              <Pressable key={p.id} style={[styles.petTile, pet.id === p.id && styles.active]} onPress={() => { setPet(p); tapHaptic('light'); speakText(p.label); }}>
                <PetSvg id={p.id} size={50} />
                <Text style={styles.tText}>{p.label}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Pet Quiz</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>Tap the “Parrot”</Text>
          <View style={styles.grid2}>
            {(['parrot', 'tortoise', 'rabbit', 'snake'] as PetId[]).map((id) => (
              <Pressable
                key={id}
                style={[
                  styles.quizTile,
                  pick === id && (id === 'parrot' ? styles.active : styles.bad),
                ]}
                onPress={() => {
                  setPick(id);
                  tapHaptic(id === 'parrot' ? 'success' : 'light');
                  speakText(PETS.find((p) => p.id === id)?.label ?? id);
                }}
              >
                <PetSvg id={id} size={72} />
              </Pressable>
            ))}
          </View>
          {pick === 'parrot' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Matched perfectly!</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, pick !== 'parrot' && { opacity: 0.4 }]}
            disabled={pick !== 'parrot'}
            onPress={onFinish}
          >
            <Text style={ui.btnPrimaryText}>Complete Unit 04</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  tree: { padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 6 },
  tRow4: { flexDirection: 'row', gap: 5, width: '100%' },
  tNode: { paddingVertical: 8, paddingHorizontal: 10, borderRadius: 9, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  tText: { fontSize: 10.5, fontWeight: '700', color: COLORS.ink },
  conn: { width: 2, height: 10, backgroundColor: COLORS.borderStrong },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  title: { fontSize: 19, fontWeight: '700', color: COLORS.ink },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  petTile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quizTile: { width: '48.6%', alignItems: 'center', paddingVertical: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  active: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
