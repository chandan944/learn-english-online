import React, { useState } from 'react';
import {
  Image,
  type ImageSourcePropType,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Svg, { Path } from 'react-native-svg';
import { IconCheck, IconVolume } from '../../components/Icons';
import { PetSvg, type PetId } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

interface FamItem {
  id: string;
  role: string;
  note: string;
  group: 'Older' | 'Parents' | 'Same' | 'Younger';
  c: string;
  bg: string;
}

const FAMILY: FamItem[] = [
  { id: 'gf', role: 'Grandfather', note: 'Your parent’s father (grandpa).', group: 'Older', c: COLORS.town, bg: COLORS.townSoft },
  { id: 'gm', role: 'Grandmother', note: 'Your parent’s mother (grandma).', group: 'Older', c: COLORS.town, bg: COLORS.townSoft },
  { id: 'mom', role: 'Mother', note: 'Female parent (mom / mum).', group: 'Parents', c: COLORS.foundations, bg: COLORS.foundationsSoft },
  { id: 'dad', role: 'Father', note: 'Male parent (dad).', group: 'Parents', c: COLORS.foundations, bg: COLORS.foundationsSoft },
  { id: 'aunt', role: 'Aunt', note: 'Your mother or father’s sister.', group: 'Parents', c: COLORS.questions, bg: COLORS.questionsSoft },
  { id: 'uncle', role: 'Uncle', note: 'Your mother or father’s brother.', group: 'Parents', c: COLORS.questions, bg: COLORS.questionsSoft },
  { id: 'sis', role: 'Sister', note: 'Female sibling.', group: 'Same', c: COLORS.routines, bg: COLORS.routinesSoft },
  { id: 'bro', role: 'Brother', note: 'Male sibling.', group: 'Same', c: COLORS.routines, bg: COLORS.routinesSoft },
  { id: 'cousin', role: 'Cousin', note: 'Child of your aunt or uncle.', group: 'Same', c: COLORS.hobbies, bg: COLORS.hobbiesSoft },
  { id: 'wife', role: 'Wife / Husband', note: 'Your married partner (spouse).', group: 'Same', c: COLORS.abilities, bg: COLORS.abilitiesSoft },
  { id: 'dau', role: 'Daughter', note: 'Your female child.', group: 'Younger', c: COLORS.home, bg: COLORS.homeSoft },
  { id: 'son', role: 'Son', note: 'Your male child.', group: 'Younger', c: COLORS.home, bg: COLORS.homeSoft },
  { id: 'nephew', role: 'Nephew', note: 'Your sibling’s son.', group: 'Younger', c: COLORS.hobbies, bg: COLORS.hobbiesSoft },
  { id: 'niece', role: 'Niece', note: 'Your sibling’s daughter.', group: 'Younger', c: COLORS.hobbies, bg: COLORS.hobbiesSoft },
];

const PETS: Array<{ id: PetId; label: string; kind: string; fact: string }> = [
  { id: 'cat', label: 'Cat', kind: 'Indoor pet', fact: 'Quiet companion that purrs when relaxed.' },
  { id: 'dog', label: 'Dog', kind: 'Home pet', fact: 'Loyal friend that loves walks outside.' },
  { id: 'rabbit', label: 'Rabbit', kind: 'Small pet', fact: 'Soft fur, long ears, loves greens.' },
  { id: 'fish', label: 'Fish', kind: 'Tank pet', fact: 'Swims calmly inside an aquarium.' },
  { id: 'parrot', label: 'Parrot', kind: 'Bird', fact: 'Bright tropical bird that mimics words.' },
  { id: 'tortoise', label: 'Tortoise', kind: 'Reptile', fact: 'Moves slowly with a protective shell.' },
  { id: 'snake', label: 'Snake', kind: 'Reptile', fact: 'Long reptile with smooth scales.' },
  { id: 'horse', label: 'Horse', kind: 'Farm animal', fact: 'Strong, fast animal people ride.' },
];

const PET_QUIZ: Array<{ target: PetId; clue: string; opts: PetId[] }> = [
  { target: 'parrot', clue: 'Bright colorful bird that mimics speech', opts: ['parrot', 'tortoise', 'rabbit', 'snake'] },
  { target: 'tortoise', clue: 'Slow walker carrying a hard shell', opts: ['cat', 'tortoise', 'dog', 'fish'] },
  { target: 'rabbit', clue: 'Fluffy pet with two long ears', opts: ['horse', 'snake', 'rabbit', 'parrot'] },
  { target: 'fish', clue: 'Lives and swims inside water', opts: ['dog', 'cat', 'horse', 'fish'] },
];

export const Unit04FamilyPets: React.FC<{ banner?: ImageSourcePropType; onFinish: () => void }> = ({
  banner,
  onFinish,
}) => {
  const { u04: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState<FamItem>(FAMILY[0]);
  const [pet, setPet] = useState(PETS[0]);
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<PetId | null>(null);
  const [score, setScore] = useState(0);

  const q = PET_QUIZ[qIdx];
  const activeFam = loc.family[active.id as keyof typeof loc.family];
  const activePet = loc.pets[pet.id as keyof typeof loc.pets];

  return (
    <View style={styles.wrap}>
      {banner && (
        <View style={styles.bannerFrame}>
          <Image source={banner} style={styles.bannerImg} resizeMode="cover" />
          <View style={styles.bannerScrim}>
            <Text style={styles.bannerKicker}>{loc.bannerKicker}</Text>
            <Text style={styles.bannerTitle}>{loc.bannerTitle}</Text>
          </View>
        </View>
      )}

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
            <View style={styles.treeBox}>
              {(['Older', 'Parents', 'Same', 'Younger'] as const).map((grp, gi) => (
                <React.Fragment key={grp}>
                  {gi > 0 && (
                    <Svg width="100%" height={14} viewBox="0 0 280 14">
                      <Path d="M140 0 V7 M50 7 H230 M50 7 V14 M140 7 V14 M230 7 V14" stroke="#C8C1B4" strokeWidth="1.5" fill="none" />
                    </Svg>
                  )}
                  <View style={styles.treeRow}>
                    {FAMILY.filter((f) => f.group === grp).map((f) => (
                      <Pressable
                        key={f.id}
                        style={[
                          styles.tNode,
                          { borderColor: f.c, backgroundColor: active.id === f.id ? f.bg : COLORS.elevated },
                        ]}
                        onPress={() => {
                          setActive(f);
                          tapHaptic('light');
                          speakText(f.role);
                        }}
                      >
                        <Text style={[styles.tText, active.id === f.id && { color: f.c }]} numberOfLines={1}>
                          {f.role}
                        </Text>
                      </Pressable>
                    ))}
                  </View>
                </React.Fragment>
              ))}
            </View>

            <View style={ui.feedbackOk}>
              <Text style={[ui.feedbackTextOk, { flex: 1, lineHeight: 20 }]}>
                {active.role}{activeFam?.native ? ` (${activeFam.native})` : ''}: {activeFam?.note ?? active.note}
              </Text>
              <Pressable onPress={() => speakText(active.role)}>
                <IconVolume size={16} color={COLORS.foundations} />
              </Pressable>
            </View>

            <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
              <Text style={ui.btnPrimaryText}>{loc.nextPets}</Text>
            </Pressable>
          </View>
        )}

        {stage === 1 && (
          <View style={{ gap: 12 }}>
            <View style={styles.hero}>
              <PetSvg id={pet.id} size={76} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.eyebrow}>{activePet?.kind ?? pet.kind}</Text>
                <Text style={styles.title}>
                  {pet.label}{activePet?.native ? ` · ${activePet.native}` : ''}
                </Text>
                <Text style={ui.screenSub}>{activePet?.fact ?? pet.fact}</Text>
              </View>
              <Pressable onPress={() => speakText(pet.label)}>
                <IconVolume size={17} color={COLORS.routines} />
              </Pressable>
            </View>
            <View style={styles.grid4}>
              {PETS.map((p) => {
                const pLoc = loc.pets[p.id as keyof typeof loc.pets];
                return (
                  <Pressable
                    key={p.id}
                    style={[styles.petTile, pet.id === p.id && styles.active]}
                    onPress={() => {
                      setPet(p);
                      tapHaptic('light');
                      speakText(`${p.label}. ${p.fact}`);
                    }}
                  >
                    <PetSvg id={p.id} size={50} />
                    <Text style={styles.tText}>{p.label}</Text>
                    {pLoc?.native && <Text style={[styles.tText, { fontSize: 9, color: COLORS.inkSecondary }]} numberOfLines={1}>{pLoc.native}</Text>}
                  </Pressable>
                );
              })}
            </View>
            <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
              <Text style={ui.btnPrimaryText}>{loc.nextQuiz}</Text>
            </Pressable>
          </View>
        )}

        {stage === 2 && (
          <View style={{ gap: 12 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.eyebrow}>{loc.clueWord} {qIdx + 1}/{PET_QUIZ.length}</Text>
              <Text style={styles.eyebrow}>{loc.scoreWord} {score}</Text>
            </View>
            <Text style={styles.title}>“{loc.petQuizClues[qIdx] ?? q.clue}”</Text>
            <View style={styles.grid2}>
              {q.opts.map((id) => {
                const ok = picked === id && id === q.target;
                const bad = picked === id && id !== q.target;
                const pLoc = loc.pets[id as keyof typeof loc.pets];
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
                        speakText(id);
                      } else {
                        tapHaptic('light');
                      }
                    }}
                  >
                    <PetSvg id={id} size={74} />
                    <Text style={styles.tText}>
                      {PETS.find((p) => p.id === id)?.label}
                      {pLoc?.native ? ` (${pLoc.native})` : ''}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            {picked && (
              <View style={picked === q.target ? ui.feedbackOk : ui.feedbackWarn}>
                <IconCheck size={14} color={picked === q.target ? COLORS.foundations : COLORS.questions} />
                <Text style={picked === q.target ? ui.feedbackTextOk : ui.feedbackTextWarn}>
                  {loc.answerPrefix} {PETS.find((p) => p.id === q.target)?.label}
                </Text>
              </View>
            )}
            <Pressable
              style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
              disabled={!picked}
              onPress={() => {
                if (qIdx < PET_QUIZ.length - 1) {
                  setQIdx((i) => i + 1);
                  setPicked(null);
                } else {
                  onFinish();
                }
              }}
            >
              <Text style={ui.btnPrimaryText}>
                {qIdx < PET_QUIZ.length - 1 ? loc.nextClue : `${loc.completePrefix} (${score}/${PET_QUIZ.length})`}
              </Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  bannerFrame: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.routinesSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14, backgroundColor: 'rgba(32,58,12,0.5)' },
  bannerKicker: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  bannerTitle: { fontSize: 21, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.routines, letterSpacing: 0.6, textTransform: 'uppercase' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8 },
  treeBox: { padding: 10, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 2 },
  treeRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 5, width: '100%' },
  tNode: { flex: 1, minWidth: 68, paddingVertical: 8, paddingHorizontal: 4, borderRadius: 9, borderWidth: 1.5, alignItems: 'center', justifyContent: 'center' },
  tText: { fontSize: 10.5, fontWeight: '700', color: COLORS.ink },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  title: { fontSize: 18.5, fontWeight: '700', color: COLORS.ink },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  petTile: { width: '23%', alignItems: 'center', gap: 4, paddingVertical: 8, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  quizTile: { width: '48.6%', alignItems: 'center', gap: 6, paddingVertical: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  active: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
