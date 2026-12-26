import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { ClothingSvg, MaterialSvg, type MaterialId } from '../../components/ClothesShopVisuals';
import { IconCheck, IconVolume } from '../../components/Icons';
import { speakText, tapHaptic } from '../../core/adapters';
import { useCh05Locale } from '../../i18n/curriculum/ch05.localized';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';

const MATERIALS: Array<{ id: MaterialId; noun: string; adj: string; phrase: string }> = [
  { id: 'plastic', noun: 'plastic', adj: 'plastic', phrase: 'two plastic chairs' },
  { id: 'wood', noun: 'wood', adj: 'wooden', phrase: 'a beautiful wooden table' },
  { id: 'glass', noun: 'glass', adj: 'glass', phrase: 'a blue glass vase' },
  { id: 'paper', noun: 'paper', adj: 'paper', phrase: 'a paper notebook' },
  { id: 'wool', noun: 'wool', adj: 'woolen', phrase: 'a warm woolen scarf' },
  { id: 'leather', noun: 'leather', adj: 'leather', phrase: 'an expensive leather couch' },
  { id: 'metal', noun: 'metal', adj: 'metal', phrase: 'an interesting metal box' },
  { id: 'fabric', noun: 'fabric', adj: 'fabric', phrase: 'a large fabric bag' },
];

const ORDER_FIX = [
  { opts: ['That is a horrible blue car.', 'That is a blue horrible car.'], ans: 'That is a horrible blue car.' },
  { opts: ['We have lovely two purple couches.', 'We have two lovely purple couches.'], ans: 'We have two lovely purple couches.' },
  { opts: ['I have a black lovely cat.', 'I have a lovely black cat.'], ans: 'I have a lovely black cat.' },
  { opts: ['She owns some wooden beautiful chairs.', 'She owns some beautiful wooden chairs.'], ans: 'She owns some beautiful wooden chairs.' },
];

export const Unit35DescribingThings: React.FC<{ onFinish: () => void }> = ({ onFinish }) => {
  const loc = useCh05Locale();
  const [stage, setStage] = useState(0);
  const [opinion, setOpinion] = useState('lovely');
  const [fact, setFact] = useState('green');
  const [mat, setMat] = useState(MATERIALS[1]);
  const [orders, setOrders] = useState<Record<number, string>>({});

  const hatColor = fact === 'green' ? '#0F766E' : fact === 'blue' ? '#0284C7' : '#DC2626';
  const combo = `This is a ${opinion} ${fact} hat.`;
  const allOk = ORDER_FIX.every((o, i) => orders[i] === o.ans);

  return (
    <View style={[ui.card, { gap: 12 }]}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {loc.u35.tabs.map((lbl, i) => (
          <Pressable key={i} style={[ui.chip, stage === i && ui.chipActive]} onPress={() => setStage(i)}>
            <Text style={[ui.chipText, stage === i && ui.chipTextActive]}>{lbl}</Text>
          </Pressable>
        ))}
      </ScrollView>

      {stage === 0 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u35.s0Title}</Text>
          <View style={styles.snapCard}>
            <ClothingSvg id="hat" tint={hatColor} size={64} />
            <View style={styles.blocks}>
              <View style={[styles.blk, { backgroundColor: COLORS.abilities }]}><Text style={styles.blkTxt}>{opinion}</Text></View>
              <View style={[styles.blk, { backgroundColor: COLORS.hobbies }]}><Text style={styles.blkTxt}>{fact}</Text></View>
              <View style={[styles.blk, { backgroundColor: COLORS.home }]}><Text style={styles.blkTxt}>hat</Text></View>
            </View>
            <Pressable style={ui.chip} onPress={() => speakText(combo)}>
              <IconVolume size={13} color={COLORS.abilities} />
              <Text style={ui.chipText}>{combo}</Text>
            </Pressable>
          </View>

          <Text style={styles.eyebrow}>{loc.u35.opTag}</Text>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 7 }}>
            {['lovely', 'beautiful', 'horrible', 'ugly'].map((op) => (
              <Pressable key={op} style={[styles.opBtn, opinion === op && styles.ok]} onPress={() => { setOpinion(op); tapHaptic('light'); }}>
                <Text style={styles.bold}>{op}</Text>
                {loc.u35.opNative?.[op] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 14 }}>{loc.u35.opNative[op]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Text style={styles.eyebrow}>{loc.u35.factTag}</Text>
          <View style={styles.row}>
            {['green', 'blue', 'red'].map((fc) => (
              <Pressable key={fc} style={[styles.btn, fact === fc && styles.ok]} onPress={() => { setFact(fc); tapHaptic('light'); }}>
                <Text style={styles.bold}>{fc}</Text>
                {loc.u35.factNative?.[fc] ? (
                  <Text style={{ fontSize: 10, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 14 }}>{loc.u35.factNative[fc]}</Text>
                ) : null}
              </Pressable>
            ))}
          </View>

          <Pressable style={ui.btnPrimary} onPress={() => setStage(1)}>
            <Text style={ui.btnPrimaryText}>{loc.u35.nextMaterials}</Text>
          </Pressable>
        </View>
      )}

      {stage === 1 && (
        <View style={{ gap: 11 }}>
          <Text style={styles.title}>{loc.u35.s1Title}</Text>
          <View style={styles.hero}>
            <MaterialSvg id={mat.id} size={64} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.eyebrow}>{mat.noun.toUpperCase()} {'->'} {mat.adj.toUpperCase()}</Text>
              <Text style={styles.big}>{mat.phrase}</Text>
              {loc.u35.materialsNative?.[mat.id] ? (
                <Text style={[ui.screenSub, { fontWeight: '600', color: COLORS.home, lineHeight: 19 }]}>{loc.u35.materialsNative[mat.id]}</Text>
              ) : null}
            </View>
            <Pressable onPress={() => speakText(mat.phrase)}>
              <IconVolume size={18} color={COLORS.home} />
            </Pressable>
          </View>
          <View style={styles.grid4}>
            {MATERIALS.map((m) => (
              <Pressable
                key={m.id}
                style={[styles.tile, mat.id === m.id && styles.ok]}
                onPress={() => { setMat(m); tapHaptic('light'); speakText(`${m.adj}. ${m.phrase}`); }}
              >
                <MaterialSvg id={m.id} size={46} />
                <Text style={styles.tileLbl}>{m.noun}</Text>
                {loc.u35.materialsNative?.[m.id] ? (
                  <Text style={[styles.tileLbl, { fontSize: 9, fontWeight: '500', color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 13 }]} numberOfLines={2}>
                    {loc.u35.materialsNative[m.id]}
                  </Text>
                ) : null}
              </Pressable>
            ))}
          </View>
          <Pressable style={ui.btnPrimary} onPress={() => setStage(2)}>
            <Text style={ui.btnPrimaryText}>{loc.u35.nextOrder}</Text>
          </Pressable>
        </View>
      )}

      {stage === 2 && (
        <View style={{ gap: 10 }}>
          <Text style={styles.title}>{loc.u35.s2Title}</Text>
          {ORDER_FIX.map((o, i) => (
            <View key={o.ans} style={{ gap: 5 }}>
              {o.opts.map((opt) => (
                <Pressable
                  key={opt}
                  style={[styles.opt, orders[i] === opt && (opt === o.ans ? styles.ok : styles.bad)]}
                  onPress={() => { setOrders((p) => ({ ...p, [i]: opt })); tapHaptic(opt === o.ans ? 'success' : 'light'); }}
                >
                  <Text style={styles.bold}>{opt}</Text>
                </Pressable>
              ))}
            </View>
          ))}
          {allOk && (
            <View style={ui.feedbackOk}>
              <IconCheck size={14} color={COLORS.home} />
              <Text style={ui.feedbackTextOk}>{loc.u35.allOk}</Text>
            </View>
          )}
          <Pressable style={[ui.btnPrimary, !allOk && { opacity: 0.45 }]} disabled={!allOk} onPress={onFinish}>
            <Text style={ui.btnPrimaryText}>{loc.u35.completeBtn}</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  title: { fontSize: 18, fontWeight: '700', color: COLORS.ink },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.abilities, letterSpacing: 0.6 },
  big: { fontSize: 16.5, fontWeight: '800', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  snapCard: { alignItems: 'center', gap: 10, padding: 14, borderRadius: RADIUS.lg, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  blocks: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 6 },
  blk: { paddingHorizontal: 12, paddingVertical: 7, borderRadius: RADIUS.sm },
  blkTxt: { fontSize: 13.5, fontWeight: '800', color: '#FFFFFF' },
  hero: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.lg, backgroundColor: COLORS.homeSoft, borderWidth: 1, borderColor: COLORS.homeBorder },
  grid4: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 2, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  tileLbl: { fontSize: 10, fontWeight: '600', color: COLORS.ink, textAlign: 'center', maxWidth: '100%' },
  row: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  btn: { flex: 1, minWidth: 72, minHeight: 42, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opBtn: { width: '47.5%', minHeight: 44, paddingVertical: 6, paddingHorizontal: 6, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  opt: { paddingVertical: 10, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault },
  ok: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
