import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconVolume } from '../../../components/Icons';
import {
  ThermometerSvg,
  WeatherBadgeSvg,
  type WeatherId,
} from '../../../components/Level2BodyWeatherSvg';
import { speakText, tapHaptic } from '../../../core/adapters';
import { useI18n } from '../../../i18n/I18nContext';
import { useLevel2Wave1Locale } from '../../../i18n/curriculum/level2.wave1';
import { COLORS, RADIUS } from '../../../theme/tokens';
import { ui } from '../../../theme/ui';

const WEATHER_DECK: Array<{ id: WeatherId; noun: string; adj?: string }> = [
  { id: 'sun', noun: 'Sun', adj: 'sunny' },
  { id: 'cloud', noun: 'Cloud', adj: 'cloudy' },
  { id: 'fog', noun: 'Fog', adj: 'foggy' },
  { id: 'ice', noun: 'Ice', adj: 'icy' },
  { id: 'snow', noun: 'Snow', adj: 'snowy' },
  { id: 'frost', noun: 'Frost', adj: 'frosty' },
  { id: 'drizzle', noun: 'Drizzle' },
  { id: 'rain', noun: 'Rain', adj: 'rainy' },
  { id: 'hail', noun: 'Hail' },
  { id: 'wind', noun: 'Wind', adj: 'windy' },
  { id: 'storm', noun: 'Storm', adj: 'stormy' },
  { id: 'lightning', noun: 'Lightning' },
  { id: 'hurricane', noun: 'Hurricane' },
  { id: 'tornado', noun: 'Tornado' },
  { id: 'flood', noun: 'Flood' },
  { id: 'rainbow', noun: 'Rainbow' },
];

const TEMPS: Array<{ lv: 1 | 2 | 3 | 4 | 5; word: string; line: string }> = [
  { lv: 1, word: 'Freezing', line: "It's freezing outside—wear a coat." },
  { lv: 2, word: 'Cold', line: "It's a cold winter morning." },
  { lv: 3, word: 'Warm', line: "It's warm and sunny in the park." },
  { lv: 4, word: 'Hot', line: "It's very hot at the beach." },
  { lv: 5, word: 'Boiling', line: "It's boiling in the desert today." },
];

const FORECAST_QS: Array<{ id: WeatherId; prompt: string; opts: string[]; ans: string }> = [
  { id: 'sun', prompt: "What's the weather like? (double n!)", opts: ['It is suny.', 'It is sunny.'], ans: 'It is sunny.' },
  { id: 'fog', prompt: 'From noun "fog" (double g):', opts: ["It's foggy.", "It's fogy."], ans: "It's foggy." },
  { id: 'ice', prompt: 'From noun "ice" (drop -e + y):', opts: ["It's icy.", "It's icey."], ans: "It's icy." },
  { id: 'rain', prompt: 'Continuous weather happening now:', opts: ["It's raining.", "It's rainy raining."], ans: "It's raining." },
];

export const L2Unit12Weather: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const { u12 } = useLevel2Wave1Locale();
  const { sourceLang, showNativeHints } = useI18n();
  const [stage, setStage] = useState(0);
  const [active, setActive] = useState(WEATHER_DECK[0]);
  const [tempIdx, setTempIdx] = useState(2);
  const [ans, setAns] = useState<Record<number, string>>({});

  const t = TEMPS[tempIdx];
  const allOk = FORECAST_QS.every((q, i) => ans[i] === q.ans);
  const wLoc = u12.nouns[active.id];

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {u12.tabs.map((lbl, i) => (
          <Pressable key={lbl} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <View style={styles.hero}>
            <WeatherBadgeSvg id={active.id} size={70} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{u12.eyebrow}</Text>
              <Text style={styles.big}>{active.noun}{active.adj ? ` -> ${active.adj}` : ''}</Text>
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.clue}>
                  {wLoc.native}{wLoc.adjNative ? ` -> ${wLoc.adjNative}` : ''}
                </Text>
              ) : null}
              <Text style={ui.screenSub}>{active.adj ? `It is ${active.adj} today.` : `There is ${active.noun.toLowerCase()}.`}</Text>
            </View>
            <Pressable onPress={() => speakText(active.adj ? `${active.noun}. It is ${active.adj}.` : active.noun)}>
              <IconVolume size={18} color={COLORS.hobbies} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {WEATHER_DECK.map((w) => (
              <Pressable key={w.id} style={[styles.tile, active.id === w.id && styles.ok]} onPress={() => { setActive(w); tapHaptic('light'); speakText(w.adj ?? w.noun); }}>
                <WeatherBadgeSvg id={w.id} size={44} />
                <Text style={styles.tileLbl} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{w.noun}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.tileNative} numberOfLines={2}>{u12.nouns[w.id].native}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{u12.next1}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{u12.tempTitle}</Text>
          <ThermometerSvg tempLevel={t.lv} label={`${t.word.toUpperCase()} — ${t.line}`} />
          {sourceLang !== 'en' && showNativeHints ? (
            <Text style={[styles.clue, { textAlign: 'center' }]}>{u12.temps[tempIdx]}</Text>
          ) : null}
          <View style={styles.row}>
            {TEMPS.map((item, i) => (
              <Pressable key={item.word} style={[styles.btn, tempIdx === i && styles.ok]} onPress={() => { setTempIdx(i); tapHaptic('light'); speakText(item.line); }}>
                <Text style={[styles.bold, { fontSize: 11 }]}>{item.word}</Text>
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{u12.next2}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          {FORECAST_QS.map((q, i) => (
            <View key={q.prompt} style={styles.vCard}>
              <WeatherBadgeSvg id={q.id} size={46} />
              <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                <Text style={styles.bold}>{q.prompt}</Text>
                {sourceLang !== 'en' && showNativeHints ? (
                  <Text style={styles.clue}>{u12.forecastHints[i]}</Text>
                ) : null}
                <View style={styles.row}>
                  {q.opts.map((opt) => (
                    <Pressable key={opt} style={[styles.btn, ans[i] === opt && (opt === q.ans ? styles.ok : styles.bad)]} onPress={() => { setAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === q.ans ? 'success' : 'light'); }}>
                      <Text style={styles.btnTxt}>{opt}</Text>
                    </Pressable>
                  ))}
                </View>
              </View>
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.foundations} />
              <Text style={ui.feedbackTextOk}>{u12.done}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{u12.complete}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.hobbies, letterSpacing: 0.6 },
  big: { fontSize: 17, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink },
  clue: { fontSize: 11.5, fontWeight: '600', color: COLORS.hobbies },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.hobbiesSoft, borderWidth: 1, borderColor: COLORS.hobbiesBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { width: '100%', fontSize: 9.8, lineHeight: 13.5, fontWeight: '600', color: COLORS.ink, textAlign: 'center' },
  tileNative: { width: '100%', fontSize: 9, lineHeight: 13, fontWeight: '600', color: COLORS.inkSecondary, textAlign: 'center' },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  btn: { flex: 1, minWidth: 74, minHeight: 37, paddingHorizontal: 8, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  btnTxt: { fontSize: 12.8, fontWeight: '700', color: COLORS.ink, textAlign: 'center', flexShrink: 1 },
  ok: { borderColor: COLORS.hobbies, backgroundColor: COLORS.hobbiesSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
