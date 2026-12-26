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
import { IconCheck, IconVolume } from '../../components/Icons';
import { DistanceSvg, PetSvg, type PetId } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const CARDS: Array<{ sub: string; pos: string; noun: string; pet: PetId; rule: string }> = [
  { sub: 'I', pos: 'my', noun: 'cat', pet: 'cat', rule: 'Something belonging to me' },
  { sub: 'you', pos: 'your', noun: 'rabbit', pet: 'rabbit', rule: 'Belonging to the person you talk to' },
  { sub: 'he', pos: 'his', noun: 'parrot', pet: 'parrot', rule: 'Belonging to a man or boy' },
  { sub: 'she', pos: 'her', noun: 'dog', pet: 'dog', rule: 'Belonging to a woman or girl' },
  { sub: 'it', pos: 'its', noun: 'fish', pet: 'fish', rule: 'Belonging to an animal or thing (no apostrophe!)' },
  { sub: 'we', pos: 'our', noun: 'horse', pet: 'horse', rule: 'Belonging to us together' },
  { sub: 'they', pos: 'their', noun: 'tortoise', pet: 'tortoise', rule: 'Belonging to other people' },
];

const GAPS: Array<{ owner: string; noun: string; opts: string[]; ans: string }> = [
  { owner: 'I', noun: 'dog', opts: ['my', 'his', 'our'], ans: 'my' },
  { owner: 'She', noun: 'aunt', opts: ['their', 'her', 'its'], ans: 'her' },
  { owner: 'We', noun: 'parrot', opts: ['your', 'his', 'our'], ans: 'our' },
  { owner: 'He', noun: 'wife', opts: ['her', 'his', 'their'], ans: 'his' },
  { owner: 'It', noun: 'ball', opts: ['its', "it's", 'his'], ans: 'its' },
];

export const Unit05Possessives: React.FC<{ banner?: ImageSourcePropType; onFinish: () => void }> = ({
  banner,
  onFinish,
}) => {
  const { u05: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [idx, setIdx] = useState(0);
  const [dist, setDist] = useState<'this' | 'that'>('this');
  const [gIdx, setGIdx] = useState(0);
  const [picked, setPicked] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const card = CARDS[idx];
  const gap = GAPS[gIdx];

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
          {loc.tabs.map((lbl, i) => (
            <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
              <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
            </Pressable>
          ))}
        </ScrollView>

        {stage === 0 && (
          <View style={{ gap: 12 }}>
            <View style={styles.hero}>
              <PetSvg id={card.pet} size={74} />
              <View style={{ flex: 1, gap: 2 }}>
                <Text style={styles.eyebrow}>{card.sub} {'->'} {card.pos}</Text>
                <Text style={styles.title}>This is {card.pos} {card.noun}.</Text>
                <Text style={ui.screenSub}>{loc.ownerRules[card.sub as keyof typeof loc.ownerRules] ?? card.rule}</Text>
              </View>
              <Pressable onPress={() => speakText(`This is ${card.pos} ${card.noun}.`)}>
                <IconVolume size={17} color={COLORS.town} />
              </Pressable>
            </View>
            <View style={styles.grid4}>
              {CARDS.map((c, i) => (
                <Pressable
                  key={c.sub}
                  style={[styles.tile, idx === i && styles.active]}
                  onPress={() => {
                    setIdx(i);
                    tapHaptic('light');
                    speakText(`${c.sub}. ${c.pos} ${c.noun}.`);
                  }}
                >
                  <Text style={styles.subLbl}>{c.sub}</Text>
                  <Text style={styles.posLbl}>{c.pos}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
              <Text style={ui.btnPrimaryText}>{loc.nextDist}</Text>
            </Pressable>
          </View>
        )}

        {stage === 1 && (
          <View style={{ gap: 12 }}>
            <DistanceSvg mode={dist} />
            <View style={[styles.hero, { justifyContent: 'space-between' }]}>
              <View style={{ flex: 1 }}>
                <Text style={styles.eyebrow}>{dist === 'this' ? loc.closeToYou : loc.acrossRoom}</Text>
                <Text style={styles.title}>
                  {dist === 'this' ? 'This is my notebook.' : 'That is my backpack.'}
                </Text>
              </View>
              <Pressable onPress={() => speakText(dist === 'this' ? 'This is my notebook.' : 'That is my backpack.')}>
                <IconVolume size={18} color={COLORS.town} />
              </Pressable>
            </View>
            <View style={styles.row}>
              <Pressable style={[styles.btnOpt, dist === 'this' && styles.active]} onPress={() => { setDist('this'); tapHaptic('light'); speakText('This is my notebook.'); }}>
                <Text style={styles.posLbl}>{loc.thisNear}</Text>
              </Pressable>
              <Pressable style={[styles.btnOpt, dist === 'that' && styles.active]} onPress={() => { setDist('that'); tapHaptic('light'); speakText('That is my backpack.'); }}>
                <Text style={styles.posLbl}>{loc.thatFar}</Text>
              </Pressable>
            </View>
            <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
              <Text style={ui.btnPrimaryText}>{loc.nextGaps}</Text>
            </Pressable>
          </View>
        )}

        {stage === 2 && (
          <View style={{ gap: 12 }}>
            <View style={styles.rowBetween}>
              <Text style={styles.eyebrow}>{loc.questionWord} {gIdx + 1}/{GAPS.length}</Text>
              <Text style={styles.eyebrow}>{loc.scoreWord} {score}</Text>
            </View>
            <Text style={styles.title}>{loc.choosePoss} ({gap.owner}):</Text>
            <View style={styles.hero}>
              <PetSvg id={gIdx === 4 ? 'cat' : gIdx === 2 ? 'parrot' : 'dog'} size={64} />
              <Text style={styles.title}>This is {picked ?? '___'} {gap.noun}.</Text>
            </View>
            <View style={styles.row}>
              {gap.opts.map((o) => (
                <Pressable
                  key={o}
                  style={[
                    styles.btnOpt,
                    picked === o && (o === gap.ans ? styles.active : styles.bad),
                  ]}
                  onPress={() => {
                    if (picked) return;
                    setPicked(o);
                    if (o === gap.ans) {
                      setScore((s) => s + 1);
                      tapHaptic('success');
                      speakText(`This is ${gap.ans} ${gap.noun}.`);
                    } else {
                      tapHaptic('light');
                    }
                  }}
                >
                  <Text style={styles.posLbl}>{o}</Text>
                </Pressable>
              ))}
            </View>
            {picked && (
              <View style={picked === gap.ans ? ui.feedbackOk : ui.feedbackWarn}>
                <IconCheck size={14} color={picked === gap.ans ? COLORS.foundations : COLORS.questions} />
                <Text style={picked === gap.ans ? ui.feedbackTextOk : ui.feedbackTextWarn}>
                  {gap.owner} {'->'} {gap.ans} (“This is {gap.ans} {gap.noun}.”)
                </Text>
              </View>
            )}
            <Pressable
              style={[ui.btnPrimary, !picked && { opacity: 0.45 }]}
              disabled={!picked}
              onPress={() => {
                if (gIdx < GAPS.length - 1) {
                  setGIdx((i) => i + 1);
                  setPicked(null);
                } else {
                  onFinish();
                }
              }}
            >
              <Text style={ui.btnPrimaryText}>
                {gIdx < GAPS.length - 1 ? loc.nextQ : `${loc.completePrefix} (${score}/${GAPS.length})`}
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
  bannerFrame: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.townSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14, backgroundColor: 'rgba(54,19,107,0.52)' },
  bannerKicker: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  bannerTitle: { fontSize: 21, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.town, letterSpacing: 0.6, textTransform: 'uppercase' },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  title: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', paddingVertical: 12, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 2 },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  btnOpt: { flex: 1, minWidth: 72, minHeight: 46, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  active: { borderColor: COLORS.town, backgroundColor: COLORS.townSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  subLbl: { fontSize: 11, fontWeight: '600', color: COLORS.inkTertiary },
  posLbl: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
});
