import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import Svg, { Circle, G, Line, Path, Polygon, Rect, Text as SvgText } from 'react-native-svg';
import type {
  FormulaTile,
  FormulaTone,
  ReadingSnippet,
  VisualLabSpec,
} from '../../data/path120/types';
import { speakText, tapHaptic } from '../../core/adapters';
import { COLORS, FONTS, RADIUS, SYNTAX_COLORS } from '../../theme/tokens';
import { AvatarSvg } from '../AvatarSvg';
import { IconBook, IconTarget, IconVolume } from '../Icons';
import { EpisodeVisualArt } from './EpisodeVisualArt';

export interface LabUiLabels {
  tapToListen: string;
  tapNodeHint: string;
  flipBtnLabel: string;
  combosBuiltLabel: string;
  tapCardHint: string;
  readingTag: string;
}

const DEFAULT_LAB_LABELS: LabUiLabels = {
  tapToListen: 'Tap to hear',
  tapNodeHint: 'Tap each marker on the timeline',
  flipBtnLabel: 'Flip Transform',
  combosBuiltLabel: 'Combos heard',
  tapCardHint: 'Tap any scene card to inspect & listen',
  readingTag: 'REAL-WORLD CONTEXT',
};

/** Renders a highlighted English sentence with a prominent semantic phrase pill/underline. */
export const HighlightedSentence: React.FC<{
  text: string;
  highlight?: string;
  accent?: string;
  fontSize?: number;
}> = ({ text, highlight, accent = COLORS.foundations, fontSize = 15 }) => {
  if (!highlight) {
    return (
      <Text style={[styles.exMainText, { fontSize, lineHeight: Math.round(fontSize * 1.42) }]}>
        {text}
      </Text>
    );
  }
  const idx = text.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx < 0) {
    return (
      <Text style={[styles.exMainText, { fontSize, lineHeight: Math.round(fontSize * 1.42) }]}>
        {text}
      </Text>
    );
  }
  const before = text.slice(0, idx);
  const match = text.slice(idx, idx + highlight.length);
  const after = text.slice(idx + highlight.length);
  return (
    <Text style={[styles.exMainText, { fontSize, lineHeight: Math.round(fontSize * 1.42) }]}>
      {before}
      <Text style={{ color: accent, fontFamily: FONTS.sansExtra, textDecorationLine: 'underline' }}>
        {match}
      </Text>
      {after}
    </Text>
  );
};

/** SVG Jigsaw Piece matching DK English for Everyone "HOW TO FORM" blocks. */
const JigsawPieceSvg: React.FC<{
  role: string;
  text: string;
  tone: FormulaTone;
  hasLeftNotch: boolean;
  hasRightTab: boolean;
  width: number;
}> = ({ role, text, tone, hasLeftNotch, hasRightTab, width }) => {
  const c = SYNTAX_COLORS[tone];
  const W = Math.max(92, width);
  const H = 68;
  const xL = hasLeftNotch ? 8 : 2;
  const xR = hasRightTab ? W - 12 : W - 2;
  const r = 8;
  const leftPath = hasLeftNotch
    ? `V 24 Q ${xL + 9} 24 ${xL + 9} 34 Q ${xL + 9} 44 ${xL} 44 V ${H - r} Q ${xL} ${H - 2} ${xL + r} ${H - 2}`
    : `V ${H - r} Q ${xL} ${H - 2} ${xL + r} ${H - 2}`;
  const rightPath = hasRightTab
    ? `V 24 Q ${xR + 10} 24 ${xR + 10} 34 Q ${xR + 10} 44 ${xR} 44 V ${H - r} Q ${xR} ${H - 2} ${xR - r} ${H - 2}`
    : `V ${H - r} Q ${xR} ${H - 2} ${xR - r} ${H - 2}`;

  const d =
    `M ${xL + r} 4 H ${xR - r} Q ${xR} 4 ${xR} ${4 + r} ` +
    rightPath +
    ` H ${xL + r} Q ${xL} ${H - 2} ${xL} ${H - r} ` +
    (hasLeftNotch
      ? `V 44 Q ${xL + 9} 44 ${xL + 9} 34 Q ${xL + 9} 24 ${xL} 24 V ${4 + r} Q ${xL} 4 ${xL + r} 4 Z`
      : `V ${4 + r} Q ${xL} 4 ${xL + r} 4 Z`);

  // Clean closed path clockwise: top -> right edge -> bottom -> left edge
  const closed = [
    `M ${xL + r} 4`,
    `H ${xR - r}`,
    `Q ${xR} 4 ${xR} ${4 + r}`,
    hasRightTab
      ? `V 23 Q ${xR + 10} 23 ${xR + 10} 34 Q ${xR + 10} 45 ${xR} 45 V ${H - r}`
      : `V ${H - r}`,
    `Q ${xR} ${H - 2} ${xR - r} ${H - 2}`,
    `H ${xL + r}`,
    `Q ${xL} ${H - 2} ${xL} ${H - r}`,
    hasLeftNotch
      ? `V 45 Q ${xL + 10} 45 ${xL + 10} 34 Q ${xL + 10} 23 ${xL} 23 V ${4 + r}`
      : `V ${4 + r}`,
    `Q ${xL} 4 ${xL + r} 4`,
    'Z',
  ].join(' ');
  void leftPath;
  void rightPath;
  void d;

  const cx = (xL + xR) / 2 + (hasLeftNotch ? 4 : 0);
  const clippedTxt = text.length > 18 ? `${text.slice(0, 17)}…` : text;

  return (
    <Svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <Path d={closed} fill={c.bg} stroke={c.bd} strokeWidth="2" />
      <SvgText x={cx} y="23" textAnchor="middle" fontSize="8.8" fontWeight="700" fill={c.fg}>
        {role.toUpperCase()}
      </SvgText>
      <SvgText x={cx} y="46" textAnchor="middle" fontSize={text.length > 13 ? '11.2' : '13'} fontWeight="700" fill="#0F291E">
        {clippedTxt}
      </SvgText>
    </Svg>
  );
};

/** Compact interlocked SVG formula strip for specimen cards */
export const FormulaJigsawStrip: React.FC<{ tiles: FormulaTile[] }> = ({ tiles }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 2, paddingVertical: 2 }}>
    {tiles.map((tile, i) => {
      const approxW = Math.max(92, Math.min(162, tile.label.length * 8.2 + 34));
      return (
        <View key={`${tile.label}-${i}`} style={{ marginLeft: i > 0 ? -8 : 0 }}>
          <JigsawPieceSvg
            role={tile.tone}
            text={tile.label}
            tone={tile.tone}
            hasLeftNotch={i > 0}
            hasRightTab={i < tiles.length - 1}
            width={approxW}
          />
        </View>
      );
    })}
  </ScrollView>
);

export const ReadingArtifactCard: React.FC<{
  reading: ReadingSnippet;
  accent: string;
  labels?: LabUiLabels;
}> = ({ reading, accent, labels = DEFAULT_LAB_LABELS }) => {
  const palette =
    reading.format === 'email'
      ? { bg: '#F0F7FF', bd: '#BFDBFE', tag: 'EMAIL' }
      : reading.format === 'chat'
        ? { bg: '#ECFDF5', bd: '#A7F3D0', tag: 'DIALOGUE' }
        : reading.format === 'article'
          ? { bg: '#FFF7ED', bd: '#FED7AA', tag: 'ARTICLE' }
          : { bg: '#FEFCE8', bd: '#FDE68A', tag: 'NOTE' };

  return (
    <Pressable
      style={[styles.readingCard, { backgroundColor: palette.bg, borderColor: palette.bd }]}
      onPress={() => {
        tapHaptic('light');
        speakText(reading.body);
      }}
    >
      <View style={styles.rowBetween}>
        <View style={styles.rowGap6}>
          <IconBook size={14} color={accent} />
          <Text style={[styles.microTag, { color: accent }]}>
            {labels.readingTag} · {palette.tag}
          </Text>
        </View>
        <IconVolume size={15} color={accent} />
      </View>
      <Text style={styles.readingHead}>{reading.header}</Text>
      <Text style={styles.readingBody}>{reading.body}</Text>
      {reading.highlightPhrases.length > 0 ? (
        <View style={styles.highlightRow}>
          {reading.highlightPhrases.map((p) => (
            <View key={p} style={[styles.highlightChip, { borderColor: palette.bd }]}>
              <Text style={[styles.highlightChipTxt, { color: accent }]}>{p}</Text>
            </View>
          ))}
        </View>
      ) : null}
    </Pressable>
  );
};

/** Interactive Phase-2 Visual Grammar Lab (8 visual modes tailored by grammar unit). */
export const InteractiveVisualLab: React.FC<{
  lab: VisualLabSpec;
  accent: string;
  accentSoft: string;
  labels?: LabUiLabels;
}> = ({ lab, accent, accentSoft, labels = DEFAULT_LAB_LABELS }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [flipped, setFlipped] = useState(true);
  const [flowPick, setFlowPick] = useState<Record<number, number>>({ 0: 0, 1: 0, 2: 0, 3: 0 });
  const [heardCombos, setHeardCombos] = useState<string[]>([]);

  const header = (
    <View style={styles.labHeader}>
      <View style={[styles.labIconCircle, { backgroundColor: accentSoft }]}>
        <IconTarget size={15} color={accent} />
      </View>
      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
        <Text style={styles.labTitle}>{lab.title}</Text>
        <Text style={styles.labSub}>{lab.subtitle}</Text>
      </View>
    </View>
  );

  if (lab.kind === 'jigsaw') {
    const preset = lab.presets[activeIdx] ?? lab.presets[0];
    return (
      <View style={styles.labCard}>
        {header}
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
          {lab.presets.map((p, i) => (
            <Pressable
              key={p.mode}
              style={[styles.modePill, activeIdx === i && { backgroundColor: accent, borderColor: accent }]}
              onPress={() => {
                setActiveIdx(i);
                tapHaptic('light');
                speakText(p.speak);
              }}
            >
              <Text style={[styles.modePillTxt, activeIdx === i && { color: '#FFFFFF' }]}>{p.mode}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 2, paddingVertical: 6 }}>
          {preset.pieces.map((pc, i) => {
            const approxW = Math.max(96, Math.min(168, pc.text.length * 8.4 + 36));
            return (
              <View key={`${pc.text}-${i}`} style={{ marginLeft: i > 0 ? -8 : 0 }}>
                <JigsawPieceSvg
                  role={pc.role}
                  text={pc.text}
                  tone={pc.tone}
                  hasLeftNotch={i > 0}
                  hasRightTab={i < preset.pieces.length - 1}
                  width={approxW}
                />
              </View>
            );
          })}
        </ScrollView>

        <Pressable
          style={[styles.speakBanner, { backgroundColor: accentSoft }]}
          onPress={() => {
            tapHaptic('light');
            speakText(preset.speak);
          }}
        >
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text style={styles.speakBannerSentence}>{preset.speak}</Text>
            <Text style={styles.speakBannerTip}>{preset.tip}</Text>
          </View>
          <View style={[styles.roundSpeak, { backgroundColor: accent }]}>
            <IconVolume size={16} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    );
  }

  if (lab.kind === 'timeline') {
    const pt = lab.points[activeIdx] ?? lab.points[0];
    return (
      <View style={styles.labCard}>
        {header}
        <View style={[styles.svgFrame, { backgroundColor: '#F0F8FF', borderColor: '#CBE3FB' }]}>
          <Svg width="100%" height={110} viewBox="0 0 320 110">
            <Line x1="20" y1="54" x2="300" y2="54" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
            <Polygon points="304,54 295,48 295,60" fill="#64748B" />
            <SvgText x="22" y="96" fontSize="8.5" fontWeight="700" fill="#64748B">EARLIER PAST</SvgText>
            <SvgText x="296" y="96" textAnchor="end" fontSize="8.5" fontWeight="700" fill="#0F766E">FUTURE →</SvgText>
            {lab.points.map((item, idx) => {
                  const cx = 24 + (item.pos / 100) * 268;
                  const sc = SYNTAX_COLORS[item.tone];
                  const isAct = idx === activeIdx;
                  const tagAnchor = cx < 64 ? 'start' : cx > 256 ? 'end' : 'middle';
                  const tagX = cx < 64 ? Math.max(14, cx - 8) : cx > 256 ? Math.min(306, cx + 8) : cx;
                  return (
                    <G key={`${item.tag}-${idx}`}>
                      {item.isOngoing ? (
                        <Rect x={Math.max(18, cx - 28)} y={46} width={56} height={16} rx={8} fill={sc.bg} stroke={sc.fg} strokeWidth={isAct ? 2.5 : 1.5} />
                      ) : null}
                      <Circle
                        cx={cx}
                        cy={54}
                        r={isAct ? 13 : 9}
                        fill={isAct ? sc.fg : '#FFFFFF'}
                        stroke={sc.fg}
                        strokeWidth={3}
                      />
                      <SvgText x={tagX} y={24} textAnchor={tagAnchor} fontSize="8.6" fontWeight="800" fill={sc.fg}>
                        {item.tag}
                      </SvgText>
                    </G>
                  );
            })}
          </Svg>
        </View>

        <View style={styles.chipWrap}>
          {lab.points.map((item, i) => {
            const sc = SYNTAX_COLORS[item.tone];
            const isAct = activeIdx === i;
            return (
              <Pressable
                key={item.tag}
                style={[styles.modePill, isAct && { backgroundColor: sc.fg, borderColor: sc.fg }]}
                onPress={() => {
                  setActiveIdx(i);
                  tapHaptic('light');
                  speakText(item.sentence);
                }}
              >
                <Text style={[styles.modePillTxt, isAct && { color: '#FFFFFF' }]}>{item.tag}</Text>
              </Pressable>
            );
          })}
        </View>

        <Pressable
          style={[styles.speakBanner, { backgroundColor: SYNTAX_COLORS[pt.tone].bg }]}
          onPress={() => speakText(pt.sentence)}
        >
          <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
            <Text style={[styles.microTag, { color: SYNTAX_COLORS[pt.tone].fg }]}>{pt.tag}</Text>
            <Text style={styles.speakBannerSentence}>{pt.sentence}</Text>
            <Text style={styles.speakBannerTip}>{pt.caption}</Text>
          </View>
          <View style={[styles.roundSpeak, { backgroundColor: SYNTAX_COLORS[pt.tone].fg }]}>
            <IconVolume size={16} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    );
  }

  if (lab.kind === 'flip') {
    const pair = lab.pairs[activeIdx] ?? lab.pairs[0];
    return (
      <View style={styles.labCard}>
        {header}
        {lab.pairs.length > 1 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
            {lab.pairs.map((p, i) => (
              <Pressable
                key={p.label}
                style={[styles.modePill, activeIdx === i && { backgroundColor: accent, borderColor: accent }]}
                onPress={() => {
                  setActiveIdx(i);
                  setFlipped(true);
                  tapHaptic('light');
                  speakText(p.after);
                }}
              >
                <Text style={[styles.modePillTxt, activeIdx === i && { color: '#FFFFFF' }]}>{p.label}</Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.flipBox}>
          <Pressable
            style={[styles.flipCard, !flipped && { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft }]}
            onPress={() => {
              setFlipped(false);
              tapHaptic('light');
              speakText(pair.before);
            }}
          >
            <Text style={[styles.microTag, { color: COLORS.inkTertiary }]}>{pair.beforeTag}</Text>
            <Text style={styles.flipSentence}>{pair.before}</Text>
          </Pressable>

          {/* DK Style Dual Swap Arrow Indicator */}
          <View style={styles.flipArrowRow}>
            <Svg width={44} height={28} viewBox="0 0 44 28">
              <Path d="M8 8 C18 2, 26 2, 34 8" stroke="#EA580C" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <Polygon points="37,9 30,4 32,12" fill="#EA580C" />
              <Path d="M36 20 C26 26, 18 26, 10 20" stroke="#0D9488" strokeWidth="2.5" fill="none" strokeLinecap="round" />
              <Polygon points="7,19 14,24 12,16" fill="#0D9488" />
            </Svg>
            <Pressable
              style={[styles.flipBtn, { backgroundColor: accent }]}
              onPress={() => {
                const next = !flipped;
                setFlipped(next);
                tapHaptic('light');
                speakText(next ? pair.after : pair.before);
              }}
            >
              <Text style={styles.flipBtnTxt}>{labels.flipBtnLabel}</Text>
            </Pressable>
          </View>

          <Pressable
            style={[styles.flipCard, flipped && { borderColor: accent, backgroundColor: accentSoft }]}
            onPress={() => {
              setFlipped(true);
              tapHaptic('light');
              speakText(pair.after);
            }}
          >
            <Text style={[styles.microTag, { color: accent }]}>{pair.afterTag}</Text>
            <Text style={[styles.flipSentence, flipped && { color: COLORS.inkHeading }]}>{pair.after}</Text>
          </Pressable>
        </View>
        <Text style={styles.speakBannerTip}>{pair.note}</Text>
      </View>
    );
  }

  if (lab.kind === 'spectrum') {
    const step = lab.steps[activeIdx] ?? lab.steps[0];
    return (
      <View style={styles.labCard}>
        {header}
        {/* Visual Percentage Gradient Track */}
        <View style={styles.spectrumBarWrap}>
          <View style={styles.spectrumTrack}>
            <View style={[styles.spectrumFill, { width: `${Math.max(8, step.pct)}%`, backgroundColor: accent }]} />
          </View>
          <Text style={[styles.spectrumPct, { color: accent }]}>{step.pct}%</Text>
        </View>

        <View style={styles.chipWrap}>
          {lab.steps.map((s, i) => (
            <Pressable
              key={s.label}
              style={[styles.modePill, activeIdx === i && { backgroundColor: accent, borderColor: accent }]}
              onPress={() => {
                setActiveIdx(i);
                tapHaptic('light');
                speakText(s.sentence);
              }}
            >
              <Text style={[styles.modePillTxt, activeIdx === i && { color: '#FFFFFF' }]}>{s.label}</Text>
            </Pressable>
          ))}
        </View>

        <Pressable
          style={[styles.spectrumCard, { backgroundColor: accentSoft }]}
          onPress={() => speakText(step.sentence)}
        >
          <EpisodeVisualArt visual={{ scene: step.scene, svg: step.svg }} size={68} borderRadius={16} />
          <View style={{ flex: 1, minWidth: 0, gap: 3 }}>
            <Text style={[styles.microTag, { color: accent }]}>{step.label} · {step.pct}%</Text>
            <Text style={styles.speakBannerSentence}>{step.sentence}</Text>
            <Text style={styles.speakBannerTip}>{step.note}</Text>
          </View>
          <IconVolume size={18} color={accent} />
        </Pressable>
      </View>
    );
  }

  if (lab.kind === 'contrast') {
    const pair = lab.pairs[activeIdx] ?? lab.pairs[0];
    return (
      <View style={styles.labCard}>
        {header}
        {lab.pairs.length > 1 ? (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 7 }}>
            {lab.pairs.map((p, i) => (
              <Pressable
                key={`${p.leftTag}-${i}`}
                style={[styles.modePill, activeIdx === i && { backgroundColor: accent, borderColor: accent }]}
                onPress={() => {
                  setActiveIdx(i);
                  tapHaptic('light');
                }}
              >
                <Text style={[styles.modePillTxt, activeIdx === i && { color: '#FFFFFF' }]}>
                  {p.leftTag} vs {p.rightTag}
                </Text>
              </Pressable>
            ))}
          </ScrollView>
        ) : null}

        <View style={styles.contrastRow}>
          <Pressable
            style={[styles.contrastCol, { borderColor: '#A7F3D0', backgroundColor: '#ECFDF5' }]}
            onPress={() => {
              tapHaptic('light');
              speakText(pair.leftText);
            }}
          >
            <EpisodeVisualArt visual={{ scene: pair.leftScene, svg: pair.leftSvg }} size={60} borderRadius={14} />
            <Text style={[styles.microTag, { color: '#047857' }]}>{pair.leftTag}</Text>
            <Text style={styles.contrastTxt}>{pair.leftText}</Text>
          </Pressable>

          <Pressable
            style={[styles.contrastCol, { borderColor: '#C4B5FD', backgroundColor: '#F5F3FF' }]}
            onPress={() => {
              tapHaptic('light');
              speakText(pair.rightText);
            }}
          >
            <EpisodeVisualArt visual={{ scene: pair.rightScene, svg: pair.rightSvg }} size={60} borderRadius={14} />
            <Text style={[styles.microTag, { color: '#6D28D9' }]}>{pair.rightTag}</Text>
            <Text style={styles.contrastTxt}>{pair.rightText}</Text>
          </Pressable>
        </View>
        <Text style={styles.speakBannerTip}>{pair.tip}</Text>
      </View>
    );
  }

  if (lab.kind === 'comic') {
    return (
      <View style={styles.labCard}>
        {header}
        <View style={{ gap: 10 }}>
          {lab.lines.map((ln, i) => {
            const isRight = i % 2 === 1;
            return (
              <Pressable
                key={`${ln.speaker}-${i}`}
                style={[styles.comicRow, isRight && styles.comicRowRev]}
                onPress={() => {
                  tapHaptic('light');
                  speakText(ln.line);
                }}
              >
                <AvatarSvg id={ln.avatar} size={44} />
                <View
                  style={[
                    styles.comicBubble,
                    isRight
                      ? { backgroundColor: accentSoft, borderColor: accent }
                      : { backgroundColor: COLORS.canvas, borderColor: COLORS.borderDefault },
                  ]}
                >
                  <View style={styles.rowBetween}>
                    <Text style={[styles.microTag, { color: isRight ? accent : COLORS.inkTertiary }]}>
                      {ln.speaker}
                    </Text>
                    <IconVolume size={13} color={accent} />
                  </View>
                  <HighlightedSentence text={ln.line} highlight={ln.focus} accent={accent} fontSize={14} />
                  <Text style={styles.comicGloss}>{ln.gloss}</Text>
                </View>
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  if (lab.kind === 'flowchart') {
    const assembled = lab.columns.map((col, idx) => col.items[flowPick[idx] ?? 0] ?? col.items[0]).join(' ');
    return (
      <View style={styles.labCard}>
        {header}
        <View style={styles.flowColsWrap}>
          {lab.columns.map((col, cIdx) => {
            const sc = SYNTAX_COLORS[col.tone];
            return (
              <View key={col.role} style={[styles.flowColBox, { borderColor: sc.bd, backgroundColor: sc.bg }]}>
                <Text style={[styles.microTag, { color: sc.fg }]}>{col.role}</Text>
                <View style={{ gap: 5 }}>
                  {col.items.map((item, iIdx) => {
                    const active = (flowPick[cIdx] ?? 0) === iIdx;
                    return (
                      <Pressable
                        key={item}
                        style={[
                          styles.flowOpt,
                          active && { backgroundColor: sc.fg, borderColor: sc.fg },
                        ]}
                        onPress={() => {
                          const next = { ...flowPick, [cIdx]: iIdx };
                          setFlowPick(next);
                          const sentence = lab.columns
                            .map((cl, k) => cl.items[next[k] ?? 0] ?? cl.items[0])
                            .join(' ');
                          tapHaptic('light');
                          speakText(sentence);
                          setHeardCombos((prev) => (prev.includes(sentence) ? prev : [...prev, sentence]));
                        }}
                      >
                        <Text style={[styles.flowOptTxt, active && { color: '#FFFFFF' }]}>{item}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </View>

        <Pressable
          style={[styles.speakBanner, { backgroundColor: accentSoft }]}
          onPress={() => {
            tapHaptic('success');
            speakText(assembled);
            setHeardCombos((prev) => (prev.includes(assembled) ? prev : [...prev, assembled]));
          }}
        >
          <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
            <Text style={[styles.microTag, { color: accent }]}>
              {labels.combosBuiltLabel}: {heardCombos.length}
            </Text>
            <Text style={styles.speakBannerSentence}>{assembled}</Text>
          </View>
          <View style={[styles.roundSpeak, { backgroundColor: accent }]}>
            <IconVolume size={16} color="#FFFFFF" />
          </View>
        </Pressable>
      </View>
    );
  }

  // Default: 'scene_board' interactive visual card grid
  const activeCard = lab.cards[activeIdx] ?? lab.cards[0];
  const cardBasis = lab.cards.length === 2 || lab.cards.length === 4 ? '48.2%' : '31.4%';
  return (
    <View style={styles.labCard}>
      {header}
      <View style={styles.sceneGrid}>
        {lab.cards.map((card, i) => {
          const isAct = activeIdx === i;
          return (
            <Pressable
              key={`${card.label}-${i}`}
              style={[
                styles.sceneMiniCard,
                { width: cardBasis },
                isAct && { borderColor: accent, backgroundColor: accentSoft },
              ]}
              onPress={() => {
                setActiveIdx(i);
                tapHaptic('light');
                speakText(card.sentence);
              }}
            >
              <EpisodeVisualArt visual={{ scene: card.scene, svg: card.svg, cdnImg: card.cdnImg }} size={60} borderRadius={12} />
              <Text style={[styles.sceneMiniLabel, isAct && { color: accent }]} numberOfLines={2}>
                {card.label}
              </Text>
            </Pressable>
          );
        })}
      </View>
      <Pressable
        style={[styles.speakBanner, { backgroundColor: accentSoft }]}
        onPress={() => speakText(activeCard.sentence)}
      >
        <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
          <Text style={[styles.microTag, { color: accent }]}>{activeCard.label}</Text>
          <Text style={styles.speakBannerSentence}>{activeCard.sentence}</Text>
          <Text style={styles.speakBannerTip}>{activeCard.note}</Text>
        </View>
        <View style={[styles.roundSpeak, { backgroundColor: accent }]}>
          <IconVolume size={16} color="#FFFFFF" />
        </View>
      </Pressable>
    </View>
  );
};

const styles = StyleSheet.create({
  exMainText: {
    fontFamily: FONTS.sansBold,
    color: COLORS.inkHeading,
  },
  labCard: {
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.xl,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    padding: 15,
    gap: 12,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 3 },
    shadowOpacity: 0.04,
    shadowRadius: 8,
    elevation: 2,
  },
  labHeader: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  labIconCircle: {
    width: 34,
    height: 34,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  labTitle: { fontFamily: FONTS.display, fontSize: 16.5, lineHeight: 22, color: COLORS.inkHeading },
  labSub: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  modePill: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
  },
  modePillTxt: { fontFamily: FONTS.sansBold, fontSize: 12, color: COLORS.inkHeading },
  speakBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderRadius: RADIUS.md,
    padding: 12,
  },
  speakBannerSentence: { fontFamily: FONTS.sansExtra, fontSize: 14.5, lineHeight: 21, color: COLORS.inkHeading },
  speakBannerTip: { fontFamily: FONTS.sans, fontSize: 12, lineHeight: 17, color: COLORS.inkSecondary },
  roundSpeak: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  svgFrame: { borderRadius: RADIUS.md, borderWidth: 1, paddingVertical: 6, overflow: 'hidden' },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  microTag: { fontFamily: FONTS.monoBold, fontSize: 10, letterSpacing: 0.5, textTransform: 'uppercase' },
  flipBox: { gap: 8 },
  flipCard: {
    padding: 12,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
    gap: 3,
  },
  flipSentence: { fontFamily: FONTS.sansBold, fontSize: 14.5, lineHeight: 21, color: COLORS.ink },
  flipArrowRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 10 },
  flipBtn: { paddingHorizontal: 14, paddingVertical: 6, borderRadius: RADIUS.pill },
  flipBtnTxt: { fontFamily: FONTS.sansBold, fontSize: 12, color: '#FFFFFF' },
  spectrumBarWrap: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  spectrumTrack: { flex: 1, height: 12, borderRadius: 6, backgroundColor: COLORS.subtle, overflow: 'hidden' },
  spectrumFill: { height: 12, borderRadius: 6 },
  spectrumPct: { fontFamily: FONTS.monoBold, fontSize: 13 },
  spectrumCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 12, borderRadius: RADIUS.md },
  contrastRow: { flexDirection: 'row', gap: 10 },
  contrastCol: {
    flex: 1,
    minWidth: 0,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    padding: 11,
    alignItems: 'center',
    gap: 6,
  },
  contrastTxt: { fontFamily: FONTS.sansBold, fontSize: 12.5, lineHeight: 18, color: COLORS.inkHeading, textAlign: 'center' },
  comicRow: { flexDirection: 'row', alignItems: 'flex-start', gap: 9 },
  comicRowRev: { flexDirection: 'row-reverse' },
  comicBubble: { flex: 1, minWidth: 0, borderRadius: RADIUS.md, borderWidth: 1.5, padding: 10, gap: 4 },
  comicGloss: { fontFamily: FONTS.sans, fontSize: 11.5, lineHeight: 16, color: COLORS.inkSecondary },
  flowColsWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 9, justifyContent: 'space-between' },
  flowColBox: { flexGrow: 1, minWidth: '47%', borderRadius: RADIUS.md, borderWidth: 1, padding: 10, gap: 6 },
  flowOpt: {
    paddingHorizontal: 9,
    paddingVertical: 7,
    borderRadius: RADIUS.sm,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  flowOptTxt: { fontFamily: FONTS.sansBold, fontSize: 12.2, color: COLORS.inkHeading },
  sceneGrid: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 9 },
  sceneMiniCard: {
    flexGrow: 0,
    borderRadius: RADIUS.md,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
    padding: 9,
    alignItems: 'center',
    gap: 5,
  },
  sceneMiniLabel: { fontFamily: FONTS.sansBold, fontSize: 11.2, lineHeight: 15, color: COLORS.inkHeading, textAlign: 'center' },
  readingCard: { borderRadius: RADIUS.lg, borderWidth: 1.5, padding: 14, gap: 8 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  rowGap6: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  readingHead: { fontFamily: FONTS.sansExtra, fontSize: 13.5, color: COLORS.inkHeading },
  readingBody: { fontFamily: FONTS.sans, fontSize: 13, lineHeight: 20, color: COLORS.inkBody },
  highlightRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 2 },
  highlightChip: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderRadius: RADIUS.pill,
    paddingHorizontal: 9,
    paddingVertical: 3,
  },
  highlightChipTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5 },
});
