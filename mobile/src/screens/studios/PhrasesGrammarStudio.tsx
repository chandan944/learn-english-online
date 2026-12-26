import React, { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { IconCheck, IconMessage, IconVolume } from '../../components/Icons';
import { IllustratedWordSvg } from '../../components/IllustratedWord';
import {
  DirectionsCompassSvg,
  GrammarModalScaleSvg,
  IdiomContrastSvg,
  type CompassPoint,
  type RouteMode,
} from '../../components/PhrasesGrammarVisuals';
import { speakText, tapHaptic } from '../../core/adapters';
import {
  EVERYDAY_PHRASES,
  GRAMMAR_BLUEPRINTS,
  GRAMMAR_GUIDE_SECTIONS,
  LEVEL_2_UNITS,
  WORK_IDIOM_DRILLS,
  type PhraseCard,
} from '../../data/multiBooks';
import { useI18n } from '../../i18n/I18nContext';
import { useLevel2BaseLocale } from '../../i18n/curriculum/level2.base';
import {
  getGrammarBlueprintGloss,
  getGrammarSectionGloss,
  useGrammarStudioLocale,
} from '../../i18n/curriculum/library.grammar';
import {
  getIdiomGloss,
  getPhraseGloss,
  usePhrasesStudioLocale,
} from '../../i18n/curriculum/library.phrases';
import { COLORS, RADIUS } from '../../theme/tokens';
import { ui } from '../../theme/ui';
import { AdvancedStudio } from './AdvancedStudio';
import { L2Unit03Wearing } from '../games/level2/L2Unit03Wearing';
import { L2Unit04WhatsHappening } from '../games/level2/L2Unit04WhatsHappening';
import { L2Unit05ActionState } from '../games/level2/L2Unit05ActionState';
import { L2Unit06Feelings } from '../games/level2/L2Unit06Feelings';
import { L2Unit08Transport } from '../games/level2/L2Unit08Transport';
import { L2Unit09Exceptions } from '../games/level2/L2Unit09Exceptions';
import { L2Unit10BodyHealth } from '../games/level2/L2Unit10BodyHealth';
import { L2Unit12Weather } from '../games/level2/L2Unit12Weather';
import { L2Unit15Comparisons } from '../games/level2/L2Unit15Comparisons';
import { L2Unit16Superlatives } from '../games/level2/L2Unit16Superlatives';
import { L2Unit17Geography } from '../games/level2/L2Unit17Geography';
import { L2Unit18ChoicesIrregular } from '../games/level2/L2Unit18ChoicesIrregular';
import { L2Unit19NumbersDates } from '../games/level2/L2Unit19NumbersDates';
import { L2Unit22PastToBe } from '../games/level2/L2Unit22PastToBe';
import { L2Unit23PastRegular } from '../games/level2/L2Unit23PastRegular';
import { L2Unit24PastCould } from '../games/level2/L2Unit24PastCould';
import { L2Unit26IrregularStory } from '../games/level2/L2Unit26IrregularStory';
import { L2Unit27Tools } from '../games/level2/L2Unit27Tools';
import { L2Unit28StoryDid } from '../games/level2/L2Unit28StoryDid';
import { L2Unit36FutureGoingTo } from '../games/level2/L2Unit36FutureGoingTo';
import { L2Unit38AnimalsWill } from '../games/level2/L2Unit38AnimalsWill';
import { L2Unit40AdviceRules } from '../games/level2/L2Unit40AdviceRules';
import { L2Unit46PresentPerfect } from '../games/level2/L2Unit46PresentPerfect';
import { L2Unit48EatingOut } from '../games/level2/L2Unit48EatingOut';
import { L2Unit49Achievements } from '../games/level2/L2Unit49Achievements';

type ScenarioFilter = 'All' | PhraseCard['scenario'] | 'Idioms';

const SCENARIOS: ScenarioFilter[] = [
  'All',
  'Cafe',
  'Travel',
  'Shopping',
  'Clinic',
  'Directions',
  'Work',
  'Weekend',
  'Opinions',
  'Idioms',
];

export const PhrasesStudio: React.FC<{ onPracticeInChat: (phrase?: string) => void }> = ({
  onPracticeInChat,
}) => {
  const pl = usePhrasesStudioLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [tone, setTone] = useState<'polite' | 'casual'>('polite');
  const [scenario, setScenario] = useState<ScenarioFilter>('All');
  const [idiomAns, setIdiomAns] = useState<Record<number, string>>({});
  const [route, setRoute] = useState<RouteMode>('straight');
  const [heading, setHeading] = useState<CompassPoint>('N');

  const visible =
    scenario === 'All'
      ? EVERYDAY_PHRASES
      : EVERYDAY_PHRASES.filter((p) => p.scenario === scenario);

  return (
    <View style={{ gap: 11 }}>
      <View style={styles.toggleRow}>
        {(['polite', 'casual'] as const).map((t) => (
          <Pressable key={t} style={[ui.chip, tone === t && ui.chipActive]} onPress={() => setTone(t)}>
            <Text style={[ui.chipText, tone === t && ui.chipTextActive]}>
              {t === 'polite' ? pl.polite : pl.casual}
            </Text>
          </Pressable>
        ))}
      </View>

      <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
        {SCENARIOS.map((s) => (
          <Pressable key={s} style={[ui.chip, scenario === s && ui.chipActive]} onPress={() => { tapHaptic('light'); setScenario(s); }}>
            <Text style={[ui.chipText, scenario === s && ui.chipTextActive]}>
              {s === 'All' ? pl.allCountFmt(EVERYDAY_PHRASES.length) : pl.scenarios[s]}
            </Text>
          </Pressable>
        ))}
      </ScrollView>

      {scenario === 'Idioms' ? (
        <View style={[ui.card, { gap: 10 }]}>
          <Text style={styles.title}>
            {pl.idiomsHeadingFmt(WORK_IDIOM_DRILLS.length)}
          </Text>
          {WORK_IDIOM_DRILLS.map((d, i) => {
            const iGloss =
              sourceLang !== 'en' && showNativeHints ? getIdiomGloss(i, sourceLang) : null;
            return (
              <View key={d.idiom} style={styles.vCard}>
                <IdiomContrastSvg kind={d.visual} size={50} />
                <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                  <View style={styles.rowBetween}>
                    <Text style={[styles.eyebrow, { flex: 1, flexShrink: 1 }]}>{pl.fixPrefix} “{d.wrong}”</Text>
                    <Pressable onPress={() => speakText(`${d.idiom}. ${d.note}`)}>
                      <IconVolume size={15} color={COLORS.foundations} />
                    </Pressable>
                  </View>
                  {iGloss ? <Text style={styles.nativeQuote}>{iGloss.meaning}</Text> : null}
                  <Text style={ui.screenSub}>{iGloss?.note ?? d.note}</Text>
                  <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6 }}>
                    {d.opts.map((opt) => (
                      <Pressable
                        key={opt}
                        style={[styles.btn, idiomAns[i] === opt && (opt === d.ans ? styles.ok : styles.bad)]}
                        onPress={() => { setIdiomAns((p) => ({ ...p, [i]: opt })); tapHaptic(opt === d.ans ? 'success' : 'light'); }}
                      >
                        <Text style={[styles.bold, { textAlign: 'center', flexShrink: 1 }]}>{opt}</Text>
                      </Pressable>
                    ))}
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <>
          {(scenario === 'Directions' || scenario === 'All') && (
            <View style={[ui.card, { gap: 9 }]}>
              <View style={styles.rowBetween}>
                <Text style={[styles.title, { flex: 1, flexShrink: 1 }]}>{pl.directionsMapTitle}</Text>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    speakText(
                      route === 'straight'
                        ? 'Go straight ahead past the cafe.'
                        : route === 'left'
                        ? 'Take the first left past the corner cafe.'
                        : route === 'right'
                        ? 'Turn right at the crossroads by the bank.'
                        : 'Go past the first street and take the second right.'
                    );
                  }}
                >
                  <IconVolume size={16} color={COLORS.foundations} />
                </Pressable>
              </View>
              <DirectionsCompassSvg route={route} heading={heading} />
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{pl.routeHints[route]}</Text>
              ) : null}
              <View style={styles.miniRow}>
                {(
                  [
                    ['straight', pl.routes.straight],
                    ['left', pl.routes.left],
                    ['right', pl.routes.right],
                    ['second_right', pl.routes.second_right],
                  ] as const
                ).map(([rKey, rLabel]) => (
                  <Pressable
                    key={rKey}
                    style={[ui.chip, route === rKey && ui.chipActive]}
                    onPress={() => { tapHaptic('light'); setRoute(rKey); }}
                  >
                    <Text style={[ui.chipText, route === rKey && ui.chipTextActive]}>{rLabel}</Text>
                  </Pressable>
                ))}
              </View>
              <View style={styles.miniRow}>
                {(['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'] as const).map((pt) => (
                  <Pressable
                    key={pt}
                    style={[styles.compassPill, heading === pt && styles.compassPillActive]}
                    onPress={() => { tapHaptic('light'); setHeading(pt); }}
                  >
                    <Text style={[styles.compassTxt, heading === pt && { color: COLORS.inkInverse }]}>
                      {pt}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {visible.map((p) => {
            const line = tone === 'polite' ? p.polite : p.casual;
            const pGloss =
              sourceLang !== 'en' && showNativeHints ? getPhraseGloss(p.id, sourceLang) : null;
            const scenarioLbl = pl.scenarios[p.scenario] ?? p.scenario;
            return (
              <View key={p.id} style={[ui.card, { gap: 10 }]}>
                <View style={styles.row}>
                  <IllustratedWordSvg icon={p.icon} size={52} />
                  <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                    <Text style={styles.eyebrow}>{pl.scenarioEyebrowFmt(scenarioLbl)}</Text>
                    <Text style={styles.quote}>“{line}”</Text>
                    {pGloss ? (
                      <Text style={styles.nativeQuote}>
                        {tone === 'polite' ? pGloss.polite : pGloss.casual}
                      </Text>
                    ) : null}
                    <Text style={ui.screenSub}>{pGloss?.note ?? p.note}</Text>
                  </View>
                </View>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  <Pressable style={[ui.btnSecondary, ui.btnSmall, { flex: 1 }]} onPress={() => speakText(line)}>
                    <IconVolume size={14} color={COLORS.foundations} />
                    <Text style={ui.btnSecondaryText}>{pl.speakBtn}</Text>
                  </Pressable>
                  <Pressable style={[ui.btnPrimary, ui.btnSmall, { flex: 1 }]} onPress={() => onPracticeInChat(line)}>
                    <IconMessage size={14} color={COLORS.inkInverse} />
                    <Text style={ui.btnPrimaryText}>{pl.sendToFriendBtn}</Text>
                  </Pressable>
                </View>
              </View>
            );
          })}
        </>
      )}
    </View>
  );
};

export const GrammarStudio: React.FC = () => {
  const gr = useGrammarStudioLocale();
  const { sourceLang, showNativeHints } = useI18n();
  const [picked, setPicked] = useState<Record<string, string>>({});
  const [lv, setLv] = useState<'ALL' | 'L2' | 'L3' | 'L4'>('ALL');
  const [viewMode, setViewMode] = useState<'blueprints' | 'map'>('blueprints');
  const [deduction, setDeduction] = useState<'must' | 'might' | 'cant'>('must');

  const visible = lv === 'ALL' ? GRAMMAR_BLUEPRINTS : GRAMMAR_BLUEPRINTS.filter((g) => g.level === lv);
  const solvedCount = GRAMMAR_BLUEPRINTS.filter((g) => picked[g.id] === g.ans).length;

  return (
    <View style={{ gap: 11 }}>
      <View style={styles.toggleRow}>
        <Pressable
          style={[ui.chip, viewMode === 'blueprints' && ui.chipActive]}
          onPress={() => { tapHaptic('light'); setViewMode('blueprints'); }}
        >
          <Text style={[ui.chipText, viewMode === 'blueprints' && ui.chipTextActive]}>
            {gr.cardsTabFmt(solvedCount, GRAMMAR_BLUEPRINTS.length)}
          </Text>
        </Pressable>
        <Pressable
          style={[ui.chip, viewMode === 'map' && ui.chipActive]}
          onPress={() => { tapHaptic('light'); setViewMode('map'); }}
        >
          <Text style={[ui.chipText, viewMode === 'map' && ui.chipTextActive]}>
            {gr.mapTabFmt(120)}
          </Text>
        </Pressable>
      </View>

      {viewMode === 'map' ? (
        <View style={{ gap: 10 }}>
          {GRAMMAR_GUIDE_SECTIONS.map((sec, sIdx) => {
            const sGloss =
              sourceLang !== 'en' && showNativeHints
                ? getGrammarSectionGloss(sIdx, sourceLang)
                : null;
            return (
              <View key={sec.range} style={[ui.card, { gap: 8, borderLeftWidth: 4, borderLeftColor: sec.accent }]}>
                <View style={styles.rowBetween}>
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.eyebrow, { color: sec.accent }]}>
                      {sec.range} · {sec.level}
                    </Text>
                    <Text style={styles.title}>{sGloss?.title ?? sec.title}</Text>
                    {sGloss ? <Text style={ui.screenSub}>{sGloss.summary}</Text> : null}
                  </View>
                  <Pressable onPress={() => speakText(`${sec.title}. Topics include ${sec.units.join(', ')}`)}>
                    <IconVolume size={16} color={sec.accent} />
                  </Pressable>
                </View>
                <View style={styles.miniRow}>
                  {sec.units.map((u) => (
                    <View key={u} style={styles.unitTag}>
                      <Text style={styles.unitTagTxt}>{u}</Text>
                    </View>
                  ))}
                </View>
              </View>
            );
          })}
        </View>
      ) : (
        <>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
            {(['ALL', 'L2', 'L3', 'L4'] as const).map((f) => (
              <Pressable key={f} style={[ui.chip, lv === f && ui.chipActive]} onPress={() => setLv(f)}>
                <Text style={[ui.chipText, lv === f && ui.chipTextActive]}>
                  {f === 'ALL' ? gr.allBlueprintsFmt(GRAMMAR_BLUEPRINTS.length) : f}
                </Text>
              </Pressable>
            ))}
          </ScrollView>

          {(lv === 'ALL' || lv === 'L3') && (
            <View style={[ui.card, { gap: 9 }]}>
              <View style={styles.rowBetween}>
                <Text style={[styles.title, { flex: 1, flexShrink: 1 }]}>{gr.deductionTitle}</Text>
                <Pressable
                  onPress={() => {
                    tapHaptic();
                    speakText(
                      deduction === 'must'
                        ? 'The lights are on, so he must be at work.'
                        : deduction === 'might'
                        ? 'She is late, so she might be on the train.'
                        : 'That cannot be Sam, he is in Tokyo.'
                    );
                  }}
                >
                  <IconVolume size={16} color={COLORS.questions} />
                </Pressable>
              </View>
              <GrammarModalScaleSvg mode={deduction} />
              {sourceLang !== 'en' && showNativeHints ? (
                <Text style={styles.nativeSub}>{gr.deductionHints[deduction]}</Text>
              ) : null}
              <View style={styles.miniRow}>
                {(
                  [
                    ['cant', gr.deductionModes.cant],
                    ['might', gr.deductionModes.might],
                    ['must', gr.deductionModes.must],
                  ] as const
                ).map(([mKey, mLbl]) => (
                  <Pressable
                    key={mKey}
                    style={[ui.chip, deduction === mKey && ui.chipActive]}
                    onPress={() => { tapHaptic('light'); setDeduction(mKey); }}
                  >
                    <Text style={[ui.chipText, deduction === mKey && ui.chipTextActive]}>{mLbl}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {visible.map((g) => {
            const gGloss =
              sourceLang !== 'en' && showNativeHints
                ? getGrammarBlueprintGloss(g.id, sourceLang)
                : null;
            return (
              <View key={g.id} style={[ui.card, { gap: 10 }]}>
                <View style={styles.rowBetween}>
                  <Text style={[styles.title, { flex: 1 }]}>{gGloss?.title ?? g.title}</Text>
                  <View style={ui.badge}><Text style={ui.badgeText}>{g.level}</Text></View>
                </View>
                <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 6 }}>
                  {g.blocks.map((b) => (
                    <View key={b.label} style={[styles.blk, { backgroundColor: b.bg }]}>
                      <Text style={styles.blkTxt}>{b.label}</Text>
                    </View>
                  ))}
                </ScrollView>
                <Pressable style={styles.sayBox} onPress={() => speakText(g.example)}>
                  <Text style={[styles.bold, { flex: 1 }]}>{g.example}</Text>
                  <IconVolume size={16} color={COLORS.abilities} />
                </Pressable>
                {gGloss ? <Text style={styles.nativeQuote}>{gGloss.exampleNative}</Text> : null}
                <Text style={ui.screenSub}>{gGloss?.tip ?? g.tip}</Text>
                <Text style={styles.bold}>{gr.checkPrefix} {g.q}</Text>
                <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                  {g.opts.map((opt) => {
                    const ok = picked[g.id] === opt && opt === g.ans;
                    const bad = picked[g.id] === opt && opt !== g.ans;
                    return (
                      <Pressable
                        key={opt}
                        style={[styles.btn, ok && styles.ok, bad && styles.bad]}
                        onPress={() => { setPicked((p) => ({ ...p, [g.id]: opt })); tapHaptic(opt === g.ans ? 'success' : 'light'); }}
                      >
                        <Text style={[styles.bold, { textAlign: 'center', flexShrink: 1 }]}>{opt}</Text>
                      </Pressable>
                    );
                  })}
                </View>
              </View>
            );
          })}
        </>
      )}
    </View>
  );
};

const L2_PLAYABLE = new Set(Array.from({ length: 49 }, (_, i) => String(i + 1).padStart(2, '0')));

export const Level2to4Studio: React.FC<{
  level: '2' | '3' | '4';
  completedCodes?: string[];
  activeSubCode?: string | null;
  onSelectSub?: (next: { code: string; title: string } | null) => void;
  onMarkComplete?: (code: string) => void;
}> = ({ level, completedCodes = [], activeSubCode, onSelectSub, onMarkComplete }) => {
  const l2 = useLevel2BaseLocale();
  const [ans, setAns] = useState<Record<number, string>>({});
  const [localL2, setLocalL2] = useState<string | null>(null);
  const [doneL2, setDoneL2] = useState<string[]>([]);
  const activeL2 = activeSubCode !== undefined ? activeSubCode : localL2;

  const chooseL2 = (code: string | null, label?: string) => {
    setLocalL2(code);
    onSelectSub?.(code ? { code, title: label || l2.unitTitleFmt(code, code) } : null);
  };

  if (level === '2') {
    if (activeL2) {
      const finishL2 = (code: string) => {
        tapHaptic('success');
        if (!doneL2.includes(code)) setDoneL2((p) => [...p, code]);
        onMarkComplete?.(`L2-${code}`);
        chooseL2(null);
      };
      return (
        <View style={{ gap: 11 }}>
          {(activeL2 === '01' || activeL2 === '02' || activeL2 === '03') && (
            <L2Unit03Wearing onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '04' && <L2Unit04WhatsHappening onFinish={() => finishL2('04')} />}
          {activeL2 === '05' && <L2Unit05ActionState onFinish={() => finishL2('05')} />}
          {(activeL2 === '06' || activeL2 === '07') && (
            <L2Unit06Feelings onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '08' && <L2Unit08Transport onFinish={() => finishL2('08')} />}
          {activeL2 === '09' && <L2Unit09Exceptions onFinish={() => finishL2('09')} />}
          {(activeL2 === '10' || activeL2 === '11') && (
            <L2Unit10BodyHealth onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '12' || activeL2 === '13') && (
            <L2Unit12Weather onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '14' || activeL2 === '15') && (
            <L2Unit15Comparisons onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '16' && <L2Unit16Superlatives onFinish={() => finishL2('16')} />}
          {activeL2 === '17' && <L2Unit17Geography onFinish={() => finishL2('17')} />}
          {activeL2 === '18' && <L2Unit18ChoicesIrregular onFinish={() => finishL2('18')} />}
          {(activeL2 === '19' || activeL2 === '20' || activeL2 === '21') && (
            <L2Unit19NumbersDates onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '22' && <L2Unit22PastToBe onFinish={() => finishL2('22')} />}
          {activeL2 === '23' && <L2Unit23PastRegular onFinish={() => finishL2('23')} />}
          {activeL2 === '24' && <L2Unit24PastCould onFinish={() => finishL2('24')} />}
          {(activeL2 === '25' || activeL2 === '26') && (
            <L2Unit26IrregularStory onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '27' && <L2Unit27Tools onFinish={() => finishL2('27')} />}
          {['28', '29', '30', '31', '32', '33', '34', '35'].includes(activeL2) && (
            <L2Unit28StoryDid onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '36' || activeL2 === '37') && (
            <L2Unit36FutureGoingTo onFinish={() => finishL2(activeL2)} />
          )}
          {(activeL2 === '38' || activeL2 === '39') && (
            <L2Unit38AnimalsWill onFinish={() => finishL2(activeL2)} />
          )}
          {['40', '41', '42', '43', '44'].includes(activeL2) && (
            <L2Unit40AdviceRules onFinish={() => finishL2(activeL2)} />
          )}
          {['45', '46', '47'].includes(activeL2) && (
            <L2Unit46PresentPerfect onFinish={() => finishL2(activeL2)} />
          )}
          {activeL2 === '48' && <L2Unit48EatingOut onFinish={() => finishL2('48')} />}
          {activeL2 === '49' && <L2Unit49Achievements onFinish={() => finishL2('49')} />}
        </View>
      );
    }

    const featured = [
      { code: '03', icon: 'cloth:coat' as const, label: '03 Wearing' },
      { code: '04', icon: 'obj:tablet' as const, label: '04 Gadgets' },
      { code: '05', icon: 'atlas:heart_organ' as const, label: '05 Action/State' },
      { code: '06', icon: 'atlas:sun' as const, label: '06 Feelings' },
      { code: '08', icon: 'atlas:helicopter' as const, label: '08 Transport' },
      { code: '09', icon: 'sport:cycling' as const, label: '09 Exceptions' },
      { code: '10', icon: 'atlas:hand' as const, label: '10 Body/Health' },
      { code: '12', icon: 'atlas:storm' as const, label: '12 Weather' },
      { code: '15', icon: 'town:airport' as const, label: '15 Compare' },
      { code: '16', icon: 'scene:mountain' as const, label: '16 Extremes' },
      { code: '17', icon: 'atlas:volcano' as const, label: '17 Geography' },
      { code: '18', icon: 'sport:tennis' as const, label: '18 Choices' },
      { code: '19', icon: 'town:bank' as const, label: '19 Numbers' },
      { code: '22', icon: 'obj:watch' as const, label: '22 Past to be' },
      { code: '23', icon: 'hobby:cook' as const, label: '23 Past -ed' },
      { code: '24', icon: 'abil:climb' as const, label: '24 Could' },
      { code: '26', icon: 'hobby:camping' as const, label: '26 Bear Story' },
      { code: '27', icon: 'obj:laptop' as const, label: '27 Tools' },
      { code: '28', icon: 'subj:drama' as const, label: '28 Did / Story' },
      { code: '36', icon: 'home:house' as const, label: '36 Going to' },
      { code: '38', icon: 'atlas:lion' as const, label: '38 Animals/Will' },
      { code: '40', icon: 'atlas:cloud' as const, label: '40 Modals' },
      { code: '46', icon: 'obj:passport' as const, label: '46 Been/Yet' },
      { code: '48', icon: 'food:fish' as const, label: '48 Eating Out' },
      { code: '49', icon: 'atlas:rocket' as const, label: '49 Finale' },
    ];

    return (
      <View style={{ gap: 11 }}>
        <View style={[ui.card, { gap: 9 }]}>
          <Text style={styles.title}>{l2.playableHeader}</Text>
          <View style={styles.l2Grid}>
            {featured.map((f) => {
              const isDone = doneL2.includes(f.code);
              const fLabel = l2.featuredLabels[f.code] ?? f.label;
              const uLoc = l2.units[f.code];
              return (
                <Pressable
                  key={f.code}
                  style={[styles.l2Tile, isDone && styles.ok]}
                  onPress={() => {
                    tapHaptic('light');
                    chooseL2(f.code, l2.unitTitleFmt(f.code, uLoc?.title ?? fLabel));
                  }}
                >
                  <IllustratedWordSvg icon={f.icon} size={46} />
                  <Text style={styles.l2Lbl} numberOfLines={2} adjustsFontSizeToFit minimumFontScale={0.76}>{fLabel}</Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View style={[ui.card, { gap: 8 }]}>
          <Text style={styles.title}>{l2.allUnitsFmt(LEVEL_2_UNITS.length)}</Text>
          {LEVEL_2_UNITS.map((u) => {
            const playable = L2_PLAYABLE.has(u.code);
            const uLoc = l2.units[u.code];
            const secLoc = l2.sections[u.section] ?? u.section;
            const unitTitle = uLoc?.title ?? u.title;
            const unitFocus = uLoc?.focus ?? u.focus;
            return (
              <Pressable
                key={u.code}
                style={[styles.uRow, playable && { borderColor: COLORS.routinesBorder }]}
                onPress={() => {
                  tapHaptic('light');
                  if (playable) chooseL2(u.code, l2.unitTitleFmt(u.code, unitTitle));
                  else speakText(`${u.title}. ${u.focus}`);
                }}
              >
                <IllustratedWordSvg icon={u.icon} size={40} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.eyebrow}>
                    {l2.unitEyebrowPrefix} {u.code} · {secLoc.toUpperCase()}{playable ? ` · ${l2.playableTag}` : ''}
                  </Text>
                  <Text style={styles.bold}>{unitTitle}</Text>
                  <Text style={ui.screenSub}>{unitFocus}</Text>
                </View>
                <IconVolume size={15} color={COLORS.routines} />
              </Pressable>
            );
          })}
        </View>
      </View>
    );
  }

  return (
    <AdvancedStudio
      level={level}
      completedCodes={completedCodes}
      activeSubCode={activeSubCode}
      onSelectSub={onSelectSub}
      onMarkComplete={onMarkComplete}
    />
  );
};

const styles = StyleSheet.create({
  toggleRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 11 },
  rowBetween: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 },
  eyebrow: { fontSize: 10, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.6 },
  quote: { fontSize: 15, fontWeight: '700', color: COLORS.ink, lineHeight: 21 },
  nativeQuote: { fontSize: 13.5, fontWeight: '600', color: COLORS.foundations, lineHeight: 20 },
  nativeSub: { fontSize: 12.5, fontWeight: '600', color: COLORS.town, lineHeight: 18 },
  title: { fontSize: 16, fontWeight: '700', color: COLORS.ink },
  bold: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  blk: { paddingHorizontal: 11, paddingVertical: 6, borderRadius: RADIUS.sm },
  blkTxt: { fontSize: 12.5, fontWeight: '800', color: '#FFFFFF' },
  sayBox: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  btn: { flex: 1, minWidth: 96, minHeight: 37, paddingHorizontal: 10, paddingVertical: 7, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1.5, borderColor: COLORS.borderDefault, alignItems: 'center', justifyContent: 'center' },
  drillRow: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 6, borderTopWidth: 1, borderTopColor: COLORS.borderSubtle },
  uRow: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  backPill: { alignSelf: 'flex-start', paddingHorizontal: 13, paddingVertical: 7, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  l2Grid: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  l2Tile: { width: '22.5%', alignItems: 'center', gap: 4, paddingVertical: 8, paddingHorizontal: 3, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1.5, borderColor: COLORS.borderSubtle },
  l2Lbl: { fontSize: 9.8, lineHeight: 13.5, fontWeight: '700', color: COLORS.ink, textAlign: 'center', width: '100%' },
  vCard: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  miniRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  compassPill: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: RADIUS.pill, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderDefault },
  compassPillActive: { backgroundColor: COLORS.foundations, borderColor: COLORS.foundations },
  compassTxt: { fontSize: 11, fontWeight: '800', color: COLORS.ink },
  unitTag: { paddingHorizontal: 9, paddingVertical: 5, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  unitTagTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkSecondary },
  ok: { borderColor: COLORS.foundations, backgroundColor: COLORS.foundationsSoft },
  bad: { borderColor: COLORS.questions, backgroundColor: COLORS.questionsSoft },
});
