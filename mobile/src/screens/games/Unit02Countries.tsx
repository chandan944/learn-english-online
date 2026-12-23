import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../components/Icons';
import { FlagSvg, type CountryCode } from '../../components/Visuals';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const COUNTRIES: Array<{ code: CountryCode; country: string; nationality: string }> = [
  { code: 'in', country: 'India', nationality: 'Indian' },
  { code: 'jp', country: 'Japan', nationality: 'Japanese' },
  { code: 'kr', country: 'South Korea', nationality: 'Korean' },
  { code: 'gb', country: 'UK', nationality: 'British' },
  { code: 'fr', country: 'France', nationality: 'French' },
  { code: 'de', country: 'Germany', nationality: 'German' },
  { code: 'it', country: 'Italy', nationality: 'Italian' },
  { code: 'es', country: 'Spain', nationality: 'Spanish' },
  { code: 'ch', country: 'Switzerland', nationality: 'Swiss' },
  { code: 'us', country: 'USA', nationality: 'American' },
  { code: 'ca', country: 'Canada', nationality: 'Canadian' },
  { code: 'br', country: 'Brazil', nationality: 'Brazilian' },
];

export const Unit02Countries: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const [stage, setStage] = useState(0);
  const [sel, setSel] = useState<CountryCode>('in');
  const [flipped, setFlipped] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<CountryCode | null>(null);
  const target: CountryCode = 'jp';

  const active = COUNTRIES.find((c) => c.code === sel) ?? COUNTRIES[0];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {['2.1 Flag Atlas', '2.2 Flip Cards', '2.3 Flag Quiz'].map((lbl, idx) => (
          <Pressable key={lbl} style={[ui.chip, stage === idx && ui.chipActive]} onPress={() => setStage(idx)}>
            <Text style={[ui.chipText, stage === idx && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 12 }}>
          <View style={styles.hero}>
            <FlagSvg code={active.code} width={84} height={56} />
            <View style={{ flex: 1 }}>
              <Text style={styles.heroTitle}>{active.country}</Text>
              <Text style={ui.screenSub}>“I am {active.nationality}.”</Text>
            </View>
          </View>
          <View style={styles.grid3}>
            {COUNTRIES.map((c) => (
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
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>Next: Nationality Flip</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.heroTitle}>Tap each card to flip</Text>
          <View style={styles.grid2}>
            {COUNTRIES.slice(0, 8).map((c) => {
              const f = Boolean(flipped[c.code]);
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
                  <FlagSvg code={c.code} width={40} height={27} />
                  <Text style={styles.flipLabel}>{f ? c.nationality : c.country}</Text>
                  <Text style={styles.flipTag}>{f ? 'NATIONALITY' : 'COUNTRY'}</Text>
                </Pressable>
              );
            })}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>Next: Flag Quiz</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 12 }}>
          <Text style={styles.heroTitle}>Which country is this?</Text>
          <View style={styles.quizBox}>
            <FlagSvg code={target} width={150} height={100} />
            <Pressable style={ui.chip} onPress={() => speakText('Japan')}>
              <IconVolume size={13} color={COLORS.foundations} />
              <Text style={ui.chipText}>Hint</Text>
            </Pressable>
          </View>
          <View style={styles.grid2}>
            {(['jp', 'in', 'ch', 'fr'] as CountryCode[]).map((code) => {
              const item = COUNTRIES.find((c) => c.code === code)!;
              const ok = picked === code && code === target;
              const bad = picked === code && code !== target;
              return (
                <Pressable
                  key={code}
                  style={[styles.choice, ok && styles.flagActive, bad && styles.bad]}
                  onPress={() => {
                    setPicked(code);
                    tapHaptic(code === target ? 'success' : 'light');
                  }}
                >
                  <Text style={styles.flipLabel}>{item.country}</Text>
                </Pressable>
              );
            })}
          </View>
          {picked === target && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>Correct — Japan (Japanese).</Text>
            </View>
          )}
          <Pressable
            style={[ui.btnPrimary, picked !== target && { opacity: 0.4 }]}
            disabled={picked !== target}
            onPress={onFinish}
          >
            <Text style={ui.btnPrimaryText}>Complete Unit 02</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  heroTitle: { fontSize: 19, fontWeight: '700', color: COLORS.ink },
  grid3: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  flagTile: { width: '31.5%', paddingVertical: 10, paddingHorizontal: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 6 },
  flagActive: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
  flagName: { fontSize: 11, fontWeight: '600', color: COLORS.ink },
  flipCard: { width: '48.6%', minHeight: 86, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center', gap: 4, padding: 8 },
  flipLabel: { fontSize: 14, fontWeight: '700', color: COLORS.ink },
  flipTag: { fontSize: 9.5, fontWeight: '700', color: COLORS.inkTertiary, letterSpacing: 0.5 },
  quizBox: { alignItems: 'center', gap: 10, padding: 18, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  choice: { width: '48.6%', height: 44, borderRadius: RADIUS.md, borderWidth: 1.5, borderColor: COLORS.borderDefault, backgroundColor: COLORS.elevated, alignItems: 'center', justifyContent: 'center' },
});
