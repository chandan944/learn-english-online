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
import { AgeCakeSvg, FlagSvg, type CountryCode } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { useUnitLabels } from '../../i18n/curriculum/resolveLevel1';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const NUMBERS_CHART: Array<[number, string]> = [
  [1, 'one'], [2, 'two'], [3, 'three'], [4, 'four'], [5, 'five'], [6, 'six'],
  [7, 'seven'], [8, 'eight'], [9, 'nine'], [10, 'ten'], [11, 'eleven'], [12, 'twelve'],
  [13, 'thirteen'], [14, 'fourteen'], [15, 'fifteen'], [16, 'sixteen'], [17, 'seventeen'], [18, 'eighteen'],
  [19, 'nineteen'], [20, 'twenty'], [30, 'thirty'], [40, 'forty'], [50, 'fifty'], [60, 'sixty'],
  [70, 'seventy'], [80, 'eighty'], [90, 'ninety'], [100, 'one hundred'],
];

const STRESS = [
  { a: 13, aSyl: ['Thir', 'TEEN'], aS: 1, b: 30, bSyl: ['THIR', 'ty'], bS: 0 },
  { a: 14, aSyl: ['Four', 'TEEN'], aS: 1, b: 40, bSyl: ['FOR', 'ty'], bS: 0 },
  { a: 15, aSyl: ['Fif', 'TEEN'], aS: 1, b: 50, bSyl: ['FIF', 'ty'], bS: 0 },
  { a: 16, aSyl: ['Six', 'TEEN'], aS: 1, b: 60, bSyl: ['SIX', 'ty'], bS: 0 },
  { a: 17, aSyl: ['Seven', 'TEEN'], aS: 1, b: 70, bSyl: ['SEVEN', 'ty'], bS: 0 },
  { a: 18, aSyl: ['Eigh', 'TEEN'], aS: 1, b: 80, bSyl: ['EIGH', 'ty'], bS: 0 },
  { a: 19, aSyl: ['Nine', 'TEEN'], aS: 1, b: 90, bSyl: ['NINE', 'ty'], bS: 0 },
];

const AGE_QUIZ = [
  { name: 'Riya', target: 14, opts: [14, 40] },
  { name: 'Omar', target: 30, opts: [13, 30] },
  { name: 'Lia', target: 19, opts: [19, 90] },
  { name: 'Sam', target: 60, opts: [16, 60] },
];

const ORIGINS: Array<{ code: CountryCode; country: string; nat: string }> = [
  { code: 'es', country: 'Spain', nat: 'Spanish' },
  { code: 'it', country: 'Italy', nat: 'Italian' },
  { code: 'in', country: 'India', nat: 'Indian' },
  { code: 'jp', country: 'Japan', nat: 'Japanese' },
  { code: 'fr', country: 'France', nat: 'French' },
  { code: 'br', country: 'Brazil', nat: 'Brazilian' },
];

export const Unit03Ages: React.FC<{ banner?: ImageSourcePropType; onFinish: () => void }> = ({
  banner,
  onFinish,
}) => {
  const { u03: loc } = useCh01Locale();
  const labels = useUnitLabels();
  const [stage, setStage] = useState(0);
  const [age, setAge] = useState(25);
  const [subject, setSubject] = useState<'I' | 'She' | 'They'>('I');
  const [activeNum, setActiveNum] = useState<[number, string]>([15, 'fifteen']);
  const [qIdx, setQIdx] = useState(0);
  const [pickedAge, setPickedAge] = useState<number | null>(null);
  const [mode, setMode] = useState<'from' | 'nat'>('from');
  const [oIdx, setOIdx] = useState(0);

  const verb = subject === 'I' ? 'am' : subject === 'She' ? 'is' : 'are';
  const ageLine = `${subject} ${verb} ${age} years old.`;
  const origin = ORIGINS[oIdx];
  const originLine = mode === 'from' ? `I am from ${origin.country}.` : `I am ${origin.nat}.`;
  const aq = AGE_QUIZ[qIdx];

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
          <View style={{ gap: 12 }}>
            <View style={styles.cakeBox}>
              <AgeCakeSvg age={age} size={120} />
              <Text style={styles.bigLine}>{ageLine}</Text>
              <Pressable style={ui.chip} onPress={() => speakText(ageLine)}>
                <IconVolume size={13} color={COLORS.questions} />
                <Text style={ui.chipText}>{loc.hearSentence}</Text>
              </Pressable>
            </View>

            <View style={styles.row}>
              <Pressable style={styles.stepBtn} onPress={() => { setAge((a) => Math.max(1, a - 1)); tapHaptic('light'); }}>
                <Text style={styles.stepText}>- 1</Text>
              </Pressable>
              <View style={[styles.stepBtn, { flex: 1.6, backgroundColor: COLORS.canvas }]}>
                <Text style={styles.heading}>{age} {loc.yearsOldSuffix}</Text>
              </View>
              <Pressable style={styles.stepBtn} onPress={() => { setAge((a) => Math.min(100, a + 1)); tapHaptic('light'); }}>
                <Text style={styles.stepText}>+ 1</Text>
              </Pressable>
            </View>

            <View style={styles.row}>
              {(['I', 'She', 'They'] as const).map((s) => (
                <Pressable key={s} style={[styles.pillBtn, subject === s && styles.pillOk]} onPress={() => { setSubject(s); tapHaptic('light'); }}>
                  <Text style={styles.pillText}>{s} {s === 'I' ? 'am' : s === 'She' ? 'is' : 'are'}</Text>
                </Pressable>
              ))}
            </View>

            <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
              <Text style={ui.btnPrimaryText}>{loc.nextNumbers}</Text>
            </Pressable>
          </View>
        )}

        {stage === 1 && (
          <View style={{ gap: 10 }}>
            <View style={styles.hero}>
              <Text style={styles.bigNum}>{activeNum[0]}</Text>
              <View style={{ flex: 1 }}>
                <Text style={styles.heading}>{activeNum[1]}</Text>
                <Text style={ui.screenSub}>{loc.s1Sub}</Text>
              </View>
              <IconVolume size={17} color={COLORS.questions} />
            </View>
            <View style={styles.numGrid}>
              {NUMBERS_CHART.map(([n, w]) => (
                <Pressable
                  key={n}
                  style={[styles.numTile, activeNum[0] === n && styles.numActive]}
                  onPress={() => {
                    setActiveNum([n, w]);
                    tapHaptic('light');
                    speakText(w);
                  }}
                >
                  <Text style={styles.numVal}>{n}</Text>
                  <Text style={styles.numWord} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.7}>{w}</Text>
                </Pressable>
              ))}
            </View>
            <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
              <Text style={ui.btnPrimaryText}>{loc.nextStress}</Text>
            </Pressable>
          </View>
        )}

        {stage === 2 && (
          <View style={{ gap: 10 }}>
            <Text style={styles.heading}>{loc.s2Title}</Text>
            {STRESS.map((p) => (
              <View key={p.a} style={styles.row}>
                {[
                  { num: p.a, syl: p.aSyl, s: p.aS },
                  { num: p.b, syl: p.bSyl, s: p.bS },
                ].map((item) => (
                  <Pressable key={item.num} style={styles.stressCard} onPress={() => { tapHaptic('light'); speakText(String(item.num)); }}>
                    <Text style={styles.stressNum}>{item.num}</Text>
                    <View style={{ flexDirection: 'row', gap: 3 }}>
                      {item.syl.map((sy, i) => (
                        <View key={sy} style={[styles.syl, i === item.s && styles.sylStrong]}>
                          <Text style={[styles.sylText, i === item.s && { color: '#FFFFFF' }]}>{sy}</Text>
                        </View>
                      ))}
                    </View>
                  </Pressable>
                ))}
              </View>
            ))}

            <View style={styles.quizCard}>
              <View style={styles.rowBetween}>
                <Text style={[styles.pillText, { flex: 1 }]}>
                  {loc.earQuizPrefix} ({qIdx + 1}/{AGE_QUIZ.length}): {loc.howOldAsk} {aq.name}?
                </Text>
                <Pressable style={ui.chip} onPress={() => speakText(`${aq.name} is ${aq.target} years old.`)}>
                  <IconVolume size={12} color={COLORS.questions} />
                  <Text style={ui.chipText}>{loc.playBtn}</Text>
                </Pressable>
              </View>
              <View style={styles.row}>
                {aq.opts.map((n) => (
                  <Pressable
                    key={n}
                    style={[
                      styles.pillBtn,
                      pickedAge === n && (n === aq.target ? styles.pillOk : styles.pillBad),
                    ]}
                    onPress={() => {
                      setPickedAge(n);
                      tapHaptic(n === aq.target ? 'success' : 'light');
                    }}
                  >
                    <Text style={styles.pillText}>{n}</Text>
                  </Pressable>
                ))}
              </View>
              {pickedAge === aq.target && (
                <Pressable
                  style={ui.feedbackOk}
                  onPress={() => {
                    if (qIdx < AGE_QUIZ.length - 1) {
                      setQIdx((i) => i + 1);
                      setPickedAge(null);
                    }
                  }}
                >
                  <IconCheck size={14} color={COLORS.foundations} />
                  <Text style={ui.feedbackTextOk}>
                    {loc.correctWord} ({aq.target})! {qIdx < AGE_QUIZ.length - 1 ? loc.tapNextEar : loc.allDone}
                  </Text>
                </Pressable>
              )}
            </View>

            <Pressable style={ui.btnPrimary} onPress={() => setStage(3)}>
              <Text style={ui.btnPrimaryText}>{loc.nextOrigins}</Text>
            </Pressable>
          </View>
        )}

        {stage === 3 && (
          <View style={{ gap: 12 }}>
            <View style={styles.hero}>
              <FlagSvg code={origin.code} width={80} height={54} />
              <View style={{ flex: 1 }}>
                <Text style={styles.heading}>{originLine}</Text>
                <Pressable style={[ui.chip, { alignSelf: 'flex-start', marginTop: 6 }]} onPress={() => speakText(originLine)}>
                  <IconVolume size={13} color={COLORS.foundations} />
                  <Text style={ui.chipText}>{loc.speakBtn}</Text>
                </Pressable>
              </View>
            </View>
            <View style={styles.row}>
              <Pressable style={[styles.pillBtn, mode === 'from' && styles.pillOk]} onPress={() => setMode('from')}>
                <Text style={styles.pillText}>{loc.fromCountry}</Text>
              </Pressable>
              <Pressable style={[styles.pillBtn, mode === 'nat' && styles.pillOk]} onPress={() => setMode('nat')}>
                <Text style={styles.pillText}>{loc.nationalityLbl}</Text>
              </Pressable>
            </View>
            <View style={styles.grid3}>
              {ORIGINS.map((o, idx) => (
                <Pressable
                  key={o.code}
                  style={[styles.flagPick, oIdx === idx && styles.pillOk]}
                  onPress={() => {
                    setOIdx(idx);
                    speakText(mode === 'from' ? `I am from ${o.country}` : `I am ${o.nat}`);
                  }}
                >
                  <FlagSvg code={o.code} width={48} height={32} />
                  <Text style={styles.numWord}>{o.country}</Text>
                  {labels.sourceLang !== 'en' && (
                    <Text style={styles.numWord}>{loc.countryLabels[o.code as keyof typeof loc.countryLabels]}</Text>
                  )}
                </Pressable>
              ))}
            </View>
            <Pressable style={ui.btnPrimary} onPress={onFinish}>
              <Text style={ui.btnPrimaryText}>{labels.finishUnit} 03</Text>
            </Pressable>
          </View>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  wrap: { gap: 12 },
  bannerFrame: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.questionsSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14, backgroundColor: 'rgba(92,30,8,0.5)' },
  bannerKicker: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  bannerTitle: { fontSize: 21, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 },
  cakeBox: { alignItems: 'center', gap: 8, padding: 16, borderRadius: RADIUS.lg, backgroundColor: COLORS.questionsSoft, borderWidth: 1, borderColor: COLORS.questionsBorder },
  bigLine: { fontSize: 20, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  bigNum: { fontSize: 32, fontWeight: '700', color: COLORS.questions, minWidth: 56, textAlign: 'center' },
  heading: { fontSize: 16.5, fontWeight: '700', color: COLORS.ink },
  row: { flexDirection: 'row', gap: 7 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  stepBtn: { flex: 1, minHeight: 42, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, borderWidth: 1, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  stepText: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  pillBtn: { flex: 1, minHeight: 42, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
  pillOk: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  pillBad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  pillText: { fontSize: 13, fontWeight: '600', color: COLORS.ink },
  numGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  numTile: { width: '23.4%', paddingVertical: 8, paddingHorizontal: 4, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center' },
  numActive: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  numVal: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  numWord: { fontSize: 10, color: COLORS.inkSecondary, marginTop: 1 },
  stressCard: { flex: 1, minWidth: 0, flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 4, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  stressNum: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  syl: { paddingHorizontal: 4, paddingVertical: 2, borderRadius: 5, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  sylStrong: { backgroundColor: COLORS.questions, borderColor: COLORS.questions },
  sylText: { fontSize: 9.5, fontWeight: '700', color: COLORS.inkTertiary },
  quizCard: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 9 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  flagPick: { width: '30.8%', alignItems: 'center', gap: 4, paddingVertical: 9, paddingHorizontal: 4, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderSubtle, backgroundColor: COLORS.canvas },
});
