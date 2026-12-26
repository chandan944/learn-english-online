import React, { useMemo, useState } from 'react';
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
import { FlagSvg, type CountryCode } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh01Locale } from '../../i18n/curriculum/ch01.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

type Region = 'All' | 'Asia' | 'Europe' | 'Americas';

const COUNTRIES: Array<{
  code: CountryCode;
  country: string;
  nationality: string;
  region: Exclude<Region, 'All'>;
  pattern: '-ian/-an' | '-ese' | '-ish' | 'Irregular';
  landmark: string;
}> = [
  { code: 'in', country: 'India', nationality: 'Indian', region: 'Asia', pattern: '-ian/-an', landmark: 'Taj Mahal, Agra' },
  { code: 'jp', country: 'Japan', nationality: 'Japanese', region: 'Asia', pattern: '-ese', landmark: 'Mount Fuji & Torii gates' },
  { code: 'kr', country: 'South Korea', nationality: 'Korean', region: 'Asia', pattern: '-ian/-an', landmark: 'Gyeongbokgung Palace' },
  { code: 'gb', country: 'UK', nationality: 'British', region: 'Europe', pattern: '-ish', landmark: 'Big Ben, London' },
  { code: 'fr', country: 'France', nationality: 'French', region: 'Europe', pattern: 'Irregular', landmark: 'Eiffel Tower, Paris' },
  { code: 'de', country: 'Germany', nationality: 'German', region: 'Europe', pattern: '-ian/-an', landmark: 'Brandenburg Gate' },
  { code: 'it', country: 'Italy', nationality: 'Italian', region: 'Europe', pattern: '-ian/-an', landmark: 'Colosseum, Rome' },
  { code: 'es', country: 'Spain', nationality: 'Spanish', region: 'Europe', pattern: '-ish', landmark: 'Sagrada Familia' },
  { code: 'ch', country: 'Switzerland', nationality: 'Swiss', region: 'Europe', pattern: 'Irregular', landmark: 'The Swiss Alps' },
  { code: 'us', country: 'USA', nationality: 'American', region: 'Americas', pattern: '-ian/-an', landmark: 'Statue of Liberty' },
  { code: 'ca', country: 'Canada', nationality: 'Canadian', region: 'Americas', pattern: '-ian/-an', landmark: 'CN Tower & Niagara' },
  { code: 'br', country: 'Brazil', nationality: 'Brazilian', region: 'Americas', pattern: '-ian/-an', landmark: 'Rio de Janeiro' },
];

const QUIZ: Array<{ target: CountryCode; opts: CountryCode[]; ask: 'country' | 'nationality' }> = [
  { target: 'jp', opts: ['jp', 'in', 'ch', 'fr'], ask: 'country' },
  { target: 'br', opts: ['it', 'br', 'de', 'es'], ask: 'nationality' },
  { target: 'ca', opts: ['us', 'gb', 'ch', 'ca'], ask: 'country' },
  { target: 'fr', opts: ['it', 'fr', 'es', 'kr'], ask: 'nationality' },
  { target: 'in', opts: ['es', 'in', 'de', 'br'], ask: 'country' },
  { target: 'ch', opts: ['ca', 'gb', 'ch', 'us'], ask: 'nationality' },
];

export const Unit02Countries: React.FC<{ banner?: ImageSourcePropType; onFinish: () => void }> = ({
  banner,
  onFinish,
}) => {
  const { u02: loc } = useCh01Locale();
  const [stage, setStage] = useState(0);
  const [region, setRegion] = useState<Region>('All');
  const [sel, setSel] = useState<CountryCode>('in');
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [qIdx, setQIdx] = useState(0);
  const [picked, setPicked] = useState<CountryCode | null>(null);
  const [score, setScore] = useState(0);

  const visible = useMemo(
    () => (region === 'All' ? COUNTRIES : COUNTRIES.filter((c) => c.region === region)),
    [region]
  );
  const byCode = (code: CountryCode) => COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];
  const active = byCode(sel);
  const q = QUIZ[qIdx];
  const activeMeta = loc.countries[active.code];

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
            <View style={styles.hero}>
              <FlagSvg code={active.code} width={88} height={58} />
              <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                <Text style={styles.eyebrow}>
                  {loc.regions[active.region]} · {active.pattern === 'Irregular' ? loc.irregularPattern : active.pattern}
                </Text>
                <Text style={styles.heroTitle}>{active.country} / {active.nationality}</Text>
                {activeMeta.countryNative && (
                  <Text style={styles.nativeSub}>{activeMeta.countryNative} / {activeMeta.natNative}</Text>
                )}
                <Text style={ui.screenSub}>{activeMeta.landmark}</Text>
              </View>
              <Pressable onPress={() => speakText(`I am from ${active.country}. I am ${active.nationality}.`)}>
                <IconVolume size={18} color={COLORS.hobbies} />
              </Pressable>
            </View>

            <View style={styles.regionRow}>
              {(['All', 'Asia', 'Europe', 'Americas'] as Region[]).map((r) => (
                <Pressable key={r} style={[ui.chip, region === r && ui.chipActive]} onPress={() => setRegion(r)}>
                  <Text style={[ui.chipText, region === r && ui.chipTextActive]}>{loc.regions[r]}</Text>
                </Pressable>
              ))}
            </View>

            <View style={styles.grid3}>
              {visible.map((c) => {
                const cMeta = loc.countries[c.code];
                return (
                  <Pressable
                    key={c.code}
                    style={[styles.flagTile, sel === c.code && styles.flagActive]}
                    onPress={() => {
                      setSel(c.code);
                      tapHaptic('light');
                      speakText(`${c.country}. ${c.nationality}.`);
                    }}
                  >
                    <FlagSvg code={c.code} width={54} height={36} />
                    <Text style={styles.flagName}>{c.country}</Text>
                    <Text style={styles.flagSub}>{cMeta.countryNative ?? c.nationality}</Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
              <Text style={ui.btnPrimaryText}>{loc.nextPatterns}</Text>
            </Pressable>
          </View>
        )}

        {stage === 1 && (
          <View style={{ gap: 10 }}>
            <Text style={styles.heroTitle}>{loc.s1Title}</Text>
            {(['-ian/-an', '-ese', '-ish', 'Irregular'] as const).map((pat) => {
              const items = COUNTRIES.filter((c) => c.pattern === pat);
              return (
                <View key={pat} style={styles.patCard}>
                  <Text style={styles.eyebrow}>{pat === 'Irregular' ? loc.irregularPattern : pat}</Text>
                  <View style={styles.patRow}>
                    {items.map((c) => (
                      <Pressable key={c.code} style={styles.patChip} onPress={() => speakText(`${c.country}, ${c.nationality}`)}>
                        <FlagSvg code={c.code} width={22} height={15} />
                        <Text style={styles.flagName}>{c.country} {'->'} {c.nationality}</Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              );
            })}
            <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
              <Text style={ui.btnPrimaryText}>{loc.nextFlip}</Text>
            </Pressable>
          </View>
        )}

        {stage === 2 && (
          <View style={{ gap: 12 }}>
            <Text style={styles.heroTitle}>{loc.s2Title}</Text>
            <View style={styles.grid2}>
              {COUNTRIES.map((c) => {
                const f = Boolean(flipped[c.code]);
                const cMeta = loc.countries[c.code];
                return (
                  <Pressable
                    key={c.code}
                    style={[styles.flipCard, f && styles.flagActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setFlipped((prev) => ({ ...prev, [c.code]: !f }));
                      speakText(f ? c.country : `I am ${c.nationality}.`);
                    }}
                  >
                    <FlagSvg code={c.code} width={44} height={30} />
                    <Text style={styles.flipLabel}>{f ? c.nationality : c.country}</Text>
                    <Text style={styles.flagSub}>
                      {f ? (cMeta.natNative ? `${loc.nationalityTag} · ${cMeta.natNative}` : loc.nationalityTag) : (cMeta.countryNative ? `${loc.countryTag} · ${cMeta.countryNative}` : loc.countryTag)}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
            <Pressable style={ui.btnPrimary} onPress={() => setStage(3)}>
              <Text style={ui.btnPrimaryText}>{loc.nextQuiz}</Text>
            </Pressable>
          </View>
        )}

        {stage === 3 && (
          <View style={{ gap: 12 }}>
            <View style={styles.regionRow}>
              <Text style={styles.heroTitle}>
                {q.ask === 'country' ? loc.whichCountry : loc.whichNationality}
              </Text>
              <Text style={styles.eyebrow}>{qIdx + 1}/{QUIZ.length} · {loc.scoreWord} {score}</Text>
            </View>
            <View style={styles.quizBox}>
              <FlagSvg code={q.target} width={156} height={104} />
              <Text style={ui.screenSub}>{loc.cluePrefix} {loc.countries[q.target].landmark}</Text>
            </View>
            <View style={styles.grid2}>
              {q.opts.map((code) => {
                const item = byCode(code);
                const label = q.ask === 'country' ? item.country : item.nationality;
                const ok = picked === code && code === q.target;
                const bad = picked === code && code !== q.target;
                return (
                  <Pressable
                    key={code}
                    style={[styles.choice, ok && styles.flagActive, bad && styles.bad]}
                    onPress={() => {
                      if (picked) return;
                      setPicked(code);
                      if (code === q.target) {
                        setScore((s) => s + 1);
                        tapHaptic('success');
                        speakText(label);
                      } else {
                        tapHaptic('light');
                      }
                    }}
                  >
                    <Text style={styles.flipLabel}>{label}</Text>
                  </Pressable>
                );
              })}
            </View>
            {picked && (
              <View style={picked === q.target ? ui.feedbackOk : ui.feedbackWarn}>
                <IconCheck size={14} color={picked === q.target ? COLORS.foundations : COLORS.questions} />
                <Text style={picked === q.target ? ui.feedbackTextOk : ui.feedbackTextWarn}>
                  {byCode(q.target).country} {'->'} {byCode(q.target).nationality}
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
                {qIdx < QUIZ.length - 1 ? loc.nextFlag : `${loc.completePrefix} (${score}/${QUIZ.length})`}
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
  bannerFrame: { height: 184, borderRadius: RADIUS.xl, overflow: 'hidden', backgroundColor: COLORS.hobbiesSoft },
  bannerImg: { width: '100%', height: '100%' },
  bannerScrim: { position: 'absolute', left: 0, right: 0, bottom: 0, padding: 14, backgroundColor: 'rgba(3,45,70,0.52)' },
  bannerKicker: { fontSize: 10, fontWeight: '700', color: 'rgba(255,255,255,0.85)', letterSpacing: 0.8 },
  bannerTitle: { fontSize: 21, fontWeight: '700', color: '#FFFFFF', letterSpacing: -0.3 },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6, textTransform: 'uppercase' },
  heroTitle: { fontSize: 17.5, fontWeight: '700', color: COLORS.ink },
  regionRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 6 },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  flagTile: { width: '30.8%', paddingVertical: 10, paddingHorizontal: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 4 },
  flagActive: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  flagName: { fontSize: 11.5, fontWeight: '700', color: COLORS.ink },
  flagSub: { fontSize: 9.5, color: COLORS.inkTertiary, textAlign: 'center' },
  nativeSub: { fontSize: 12.5, lineHeight: 19, fontWeight: '600', color: COLORS.hobbies },
  patCard: { padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 8 },
  patRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  patChip: { maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 9, paddingVertical: 6, borderRadius: RADIUS.sm, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  flipCard: { width: '47.5%', minHeight: 88, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 8 },
  flipLabel: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  quizBox: { alignItems: 'center', gap: 10, padding: 18, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  choice: { width: '47.5%', minHeight: 46, paddingHorizontal: 8, paddingVertical: 6, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
});
