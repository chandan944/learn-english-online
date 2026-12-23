import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { DistanceSvg, PetSvg, type PetId } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const CARDS: Array<{ sub: string; pos: string; pet: PetId }> = [
  { sub: 'I', pos: 'my', pet: 'cat' },
  { sub: 'you', pos: 'your', pet: 'rabbit' },
  { sub: 'he', pos: 'his', pet: 'parrot' },
  { sub: 'she', pos: 'her', pet: 'dog' },
  { sub: 'we', pos: 'our', pet: 'horse' },
  { sub: 'they', pos: 'their', pet: 'fish' },
];

export const Unit05Possessives: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [idx, setIdx] = useState(0);
  const [dist, setDist] = useState<'this' | 'that'>('this');
  const [fix, setFix] = useState<string | null>(null);

  const card = CARDS[idx];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['5.1 Owners', '5.2 This vs That', '5.3 Fix It'].map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <PetSvg id={card.pet} size={70} />
            <View style={{ flex: 1 }}>
              <Text style={ui.kicker}>{card.sub} {'->'} {card.pos}</Text>
              <Text style={styles.title}>This is {card.pos} {card.pet}.</Text>
            </View>
          </View>
          <View style={styles.grid3}>
            {CARDS.map((c, i) => (
              <Pressable key={c.sub} style={[styles.tile, idx === i && styles.active]} onPress={() => { setIdx(i); tapHaptic('light'); speakText(`${c.sub}. ${c.pos} ${c.pet}.`); }}>
                <Text style={styles.subLbl}>{c.sub}</Text>
                <Text style={styles.posLbl}>{c.pos}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: This vs That</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <DistanceSvg mode={dist} />
          <View style={[styles.hero, { justifyContent: 'space-between' }]}>
            <Text style={styles.title}>{dist === 'this' ? 'This is my cat.' : 'That is my horse.'}</Text>
            <Pressable onPress={() => speakText(dist === 'this' ? 'This is my cat.' : 'That is my horse.')}>
              <IconVolume size={18} color={COLORS.foundations} />
            </Pressable>
          </View>
          <View style={styles.row}>
            <Pressable style={[styles.btnOpt, dist === 'this' && styles.active]} onPress={() => { setDist('this'); speakText('This is my cat.'); }}>
              <Text style={styles.posLbl}>This (near)</Text>
            </Pressable>
            <Pressable style={[styles.btnOpt, dist === 'that' && styles.active]} onPress={() => { setDist('that'); speakText('That is my horse.'); }}>
              <Text style={styles.posLbl}>That (far)</Text>
            </Pressable>
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Quick Check</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.title}>Pick the right word for (She)</Text>
          <View style={styles.hero}>
            <PetSvg id="dog" size={64} />
            <Text style={styles.title}>This is {fix ?? '___'} dog.</Text>
          </View>
          <View style={styles.row}>
            {['his', 'her', 'our'].map((o) => (
              <Pressable key={o} style={[styles.btnOpt, fix === o && (o === 'her' ? styles.active : styles.bad)]} onPress={() => { setFix(o); tapHaptic(o === 'her' ? 'success' : 'light'); }}>
                <Text style={styles.posLbl}>{o}</Text>
              </Pressable>
            ))}
          </View>
          {fix === 'her' && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Exact match — "she" becomes "her".</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, fix !== 'her' && { opacity: 0.4 }]} disabled={fix !== 'her'} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>Complete Unit 05</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  tile: { width: '31.4%', paddingVertical: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 2 },
  row: { flexDirection: 'row', gap: 8 },
  btnOpt: { flex: 1, height: 44, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  active: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  subLbl: { fontSize: 11, fontWeight: '600', color: COLORS.inkTertiary },
  posLbl: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
});
