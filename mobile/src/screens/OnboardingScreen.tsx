import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ALL_AVATARS, AvatarSvg, type AvatarId } from '../components/AvatarSvg';
import { BrandMark, IconArrowLeft, IconCheck, IconChevronRight, IconVolume } from '../components/Icons';
import {
  AuthGatewaySvg,
  BuddyDialogueSvg,
  DailyGoalRingSvg,
  EightBooksAtlasSvg,
  GoogleLogoSvg,
  HeroJourneySvg,
  IdentityStageSvg,
  PictureQuizArtSvg,
  PrivacyVaultSvg,
  SnapGrammarTrackSvg,
  TrackCompassSvg,
} from '../components/OnboardingVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import { DEFAULT_GOOGLE_CLIENT_ID } from '../core/cloudSync';
import type { MyProfile } from '../data/social';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface OnboardingScreenProps {
  initialStep?: number;
  initialProfile: MyProfile;
  onCompleteGuest: (profile: MyProfile, mode: 'offline' | 'cloud-guest') => Promise<void>;
  onCompleteEmailAuth: (
    mode: 'signin' | 'signup',
    email: string,
    password: string,
    profile: MyProfile
  ) => Promise<string | null>;
  onCancel?: () => void;
}

const BOOK_PREVIEWS = [
  { code: 'L1', desc: 'Level 1 Beginner: 48 units & 128 visual games.' },
  { code: 'L2', desc: 'Level 2 Elementary: 25 hands-on story & modal games.' },
  { code: 'L3', desc: 'Level 3 Intermediate: B1 timelines & passive diagrams.' },
  { code: 'L4', desc: 'Level 4 Advanced: C1 inversion & conditionals lab.' },
  { code: 'VB', desc: 'Vocabulary Builder: 78 themes & US/UK word drills.' },
  { code: 'DICT', desc: 'Illustrated Dictionary: 112 searchable custom SVGs.' },
  { code: '1500', desc: 'Everyday Phrases: 30 real scenarios + Compass Map.' },
  { code: 'GRAM', desc: 'Grammar Guide: 20 block blueprints across 120 units.' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialStep = 0,
  initialProfile,
  onCompleteGuest,
  onCompleteEmailAuth,
  onCancel,
}) => {
  const [step, setStep] = useState(initialStep);
  const [bookIdx, setBookIdx] = useState(0);
  const [goal, setGoal] = useState<1 | 3 | 5>(
    initialProfile.dailyGoal === 5 ? 5 : initialProfile.dailyGoal === 1 ? 1 : 3
  );
  const [track, setTrack] = useState<'A1' | 'A2' | 'B1' | 'C1'>('A1');
  const [picSolved, setPicSolved] = useState<boolean | null>(null);
  const [gramChoice, setGramChoice] = useState<string | null>(null);
  const [chatTopic, setChatTopic] = useState('Cafe');
  const [draftName, setDraftName] = useState(
    initialProfile.displayName === 'Guest Learner' ? '' : initialProfile.displayName
  );
  const [draftAvatar, setDraftAvatar] = useState<AvatarId>(initialProfile.avatarId);

  const [authTab, setAuthTab] = useState<'signup' | 'signin'>('signup');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [authErr, setAuthErr] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const buildProfile = (): MyProfile => {
    const cleanName = draftName.trim() || 'Learner';
    const rawHandle = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'learner';
    return {
      ...initialProfile,
      displayName: cleanName,
      handle: initialProfile.handle && initialProfile.handle !== '@learner' ? initialProfile.handle : `@${rawHandle}`,
      avatarId: draftAvatar,
      dailyGoal: goal,
      bio: `Level ${track} track · Building calm daily English fluency.`,
    };
  };

  const next = () => {
    tapHaptic('light');
    setStep((s) => Math.min(9, s + 1));
  };

  const back = () => {
    tapHaptic('light');
    if (step === 0 && onCancel) {
      onCancel();
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  };

  const handleGooglePress = () => {
    tapHaptic('light');
    if (!DEFAULT_GOOGLE_CLIENT_ID) {
      setAuthErr(
        'Google Sign-In requires a Web Client ID in your build config. Use Email & Password or Continue as Guest right below.'
      );
      return;
    }
    setAuthErr('Opening Google Sign-In...');
  };

  const handleEmailSubmit = async () => {
    if (!email.trim() || password.length < 6) {
      setAuthErr('Enter a valid email and a password of at least 6 characters.');
      return;
    }
    setAuthErr(null);
    setBusy(true);
    const err = await onCompleteEmailAuth(authTab, email.trim(), password, buildProfile());
    setBusy(false);
    if (err) setAuthErr(err);
  };

  const handleGuestStart = async (mode: 'offline' | 'cloud-guest') => {
    setAuthErr(null);
    setBusy(true);
    await onCompleteGuest(buildProfile(), mode);
    setBusy(false);
  };

  const progressPct = ((step + 1) / 10) * 100;

  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        {/* Top Progress Header */}
        <View style={styles.topBar}>
          {step > 0 || onCancel ? (
            <Pressable style={styles.backBtn} onPress={back} hitSlop={8}>
              <IconArrowLeft size={18} color={COLORS.ink} />
            </Pressable>
          ) : (
            <View style={{ width: 34, alignItems: 'center' }}>
              <BrandMark size={26} />
            </View>
          )}

          <View style={styles.progWrap}>
            <View style={styles.progTrack}>
              <View style={[styles.progFill, { width: `${progressPct}%` }]} />
            </View>
            <Text style={styles.progText}>{step + 1} / 10</Text>
          </View>

          {step < 9 ? (
            <Pressable
              style={styles.skipBtn}
              onPress={() => {
                tapHaptic('light');
                setAuthTab('signin');
                setStep(9);
              }}
            >
              <Text style={styles.skipTxt}>Sign In</Text>
            </Pressable>
          ) : (
            <View style={{ width: 52 }} />
          )}
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {step === 0 && (
            <View style={styles.slide}>
              <HeroJourneySvg />
              <Text style={ui.kicker}>WELCOME TO LEARN ENGLISH ONLINE</Text>
              <Text style={ui.screenTitle}>Visual English fluency, step by step.</Text>
              <Text style={ui.screenSub}>
                Zero boring flashcards. Master vocabulary, grammar patterns, and real conversations through interactive scenes and audio.
              </Text>
              <Pressable
                style={styles.listenRow}
                onPress={() => {
                  tapHaptic('light');
                  speakText('Welcome to Learn English online! Tap next to begin your visual journey.');
                }}
              >
                <IconVolume size={16} color={COLORS.foundations} />
                <Text style={styles.listenTxt}>Hear welcome greeting</Text>
              </Pressable>
            </View>
          )}

          {step === 1 && (
            <View style={styles.slide}>
              <EightBooksAtlasSvg activeIndex={bookIdx} />
              <Text style={ui.kicker}>8 ILLUSTRATED VOLUMES</Text>
              <Text style={ui.screenTitle}>Every book turned into playable labs.</Text>
              <View style={styles.chipWrap}>
                {BOOK_PREVIEWS.map((b, idx) => (
                  <Pressable
                    key={b.code}
                    style={[ui.chip, bookIdx === idx && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setBookIdx(idx);
                    }}
                  >
                    <Text style={[ui.chipText, bookIdx === idx && ui.chipTextActive]}>{b.code}</Text>
                  </Pressable>
                ))}
              </View>
              <View style={styles.infoBox}>
                <Text style={styles.infoTxt}>{BOOK_PREVIEWS[bookIdx].desc}</Text>
              </View>
            </View>
          )}

          {step === 2 && (
            <View style={styles.slide}>
              <DailyGoalRingSvg goal={goal} />
              <Text style={ui.kicker}>DAILY MOMENTUM</Text>
              <Text style={ui.screenTitle}>Pick a calm daily rhythm.</Text>
              <View style={{ gap: 8 }}>
                {(
                  [
                    [1, '1 Unit / day', '5 min daily · Casual pace'],
                    [3, '3 Units / day', '15 min daily · Recommended'],
                    [5, '5 Units / day', '25 min daily · Rapid fluency'],
                  ] as const
                ).map(([gVal, title, sub]) => (
                  <Pressable
                    key={gVal}
                    style={[styles.choiceCard, goal === gVal && styles.choiceCardActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setGoal(gVal);
                    }}
                  >
                    <View style={{ flex: 1 }}>
                      <Text style={styles.choiceTitle}>{title}</Text>
                      <Text style={ui.screenSub}>{sub}</Text>
                    </View>
                    {goal === gVal && <IconCheck size={18} color={COLORS.foundations} />}
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {step === 3 && (
            <View style={styles.slide}>
              <TrackCompassSvg level={track} />
              <Text style={ui.kicker}>YOUR LEVEL</Text>
              <Text style={ui.screenTitle}>Where should we start?</Text>
              <View style={styles.grid2}>
                {(
                  [
                    ['A1', 'Foundations', 'Greetings, times, cafe & routines'],
                    ['A2', 'Elementary', 'Travel, past tense & everyday life'],
                    ['B1', 'Intermediate', 'Modals, passive & story tenses'],
                    ['C1', 'Advanced', 'Inversion, nuance & business flow'],
                  ] as const
                ).map(([lvl, label, desc]) => (
                  <Pressable
                    key={lvl}
                    style={[styles.trackTile, track === lvl && styles.choiceCardActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setTrack(lvl);
                    }}
                  >
                    <Text style={styles.trackKicker}>{lvl}</Text>
                    <Text style={styles.choiceTitle}>{label}</Text>
                    <Text style={styles.miniSub}>{desc}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {step === 4 && (
            <View style={styles.slide}>
              <PictureQuizArtSvg solved={picSolved} />
              <Text style={ui.kicker}>INTERACTIVE PREVIEW 1 OF 2</Text>
              <Text style={ui.screenTitle}>See it. Hear it. Remember it.</Text>
              <Text style={ui.screenSub}>Tap the English word matching the illustration above:</Text>
              <View style={{ gap: 8 }}>
                {(['Passport', 'Compass', 'Umbrella'] as const).map((opt) => {
                  const chosen = picSolved !== null && opt === 'Compass';
                  return (
                    <Pressable
                      key={opt}
                      style={[
                        styles.choiceCard,
                        chosen && picSolved === true && styles.okCard,
                      ]}
                      onPress={() => {
                        const ok = opt === 'Compass';
                        setPicSolved(ok);
                        tapHaptic(ok ? 'success' : 'light');
                        if (ok) speakText('Compass. Shows direction when traveling.');
                      }}
                    >
                      <Text style={styles.choiceTitle}>{opt}</Text>
                      {chosen && picSolved === true && <IconCheck size={18} color={COLORS.home} />}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {step === 5 && (
            <View style={styles.slide}>
              <SnapGrammarTrackSvg choice={gramChoice} />
              <Text style={ui.kicker}>INTERACTIVE PREVIEW 2 OF 2</Text>
              <Text style={ui.screenTitle}>Color-coded Snap Grammar.</Text>
              <Text style={ui.screenSub}>
                Complete the visual block sentence without memorizing dry tables:
              </Text>
              <View style={{ flexDirection: 'row', gap: 8 }}>
                {(['am', 'is', 'are'] as const).map((word) => {
                  const isCur = gramChoice === word;
                  return (
                    <Pressable
                      key={word}
                      style={[
                        styles.snapBtn,
                        isCur && (word === 'is' ? styles.okCard : styles.badCard),
                      ]}
                      onPress={() => {
                        setGramChoice(word);
                        tapHaptic(word === 'is' ? 'success' : 'light');
                        if (word === 'is') speakText('She is wearing a coat.');
                      }}
                    >
                      <Text style={styles.choiceTitle}>{word}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {step === 6 && (
            <View style={styles.slide}>
              <BuddyDialogueSvg topic={chatTopic} />
              <Text style={ui.kicker}>STUDY CIRCLE & CHAT</Text>
              <Text style={ui.screenTitle}>Practice real dialogues together.</Text>
              <Text style={ui.screenSub}>
                Tap a scenario below to preview how study buddies keep conversations flowing:
              </Text>
              <View style={styles.chipWrap}>
                {(['Cafe', 'Travel', 'Meetings', 'Weekend'] as const).map((t) => (
                  <Pressable
                    key={t}
                    style={[ui.chip, chatTopic === t && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setChatTopic(t);
                      speakText(`Sure! Ready to practice ${t}.`);
                    }}
                  >
                    <Text style={[ui.chipText, chatTopic === t && ui.chipTextActive]}>{t}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {step === 7 && (
            <View style={styles.slide}>
              <IdentityStageSvg name={draftName} />
              <Text style={ui.kicker}>YOUR LEARNER IDENTITY</Text>
              <Text style={ui.screenTitle}>Pick an avatar and name.</Text>
              <View style={styles.avatarRow}>
                {ALL_AVATARS.map((id) => (
                  <Pressable
                    key={id}
                    style={[styles.avatarPick, draftAvatar === id && styles.avatarPickActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setDraftAvatar(id);
                    }}
                  >
                    <AvatarSvg id={id} size={46} />
                  </Pressable>
                ))}
              </View>
              <TextInput
                style={ui.input}
                placeholder="Your display name (e.g. Chandan)"
                placeholderTextColor={COLORS.inkMuted}
                value={draftName}
                onChangeText={setDraftName}
              />
            </View>
          )}

          {step === 8 && (
            <View style={styles.slide}>
              <PrivacyVaultSvg />
              <Text style={ui.kicker}>LOCAL-FIRST PRIVACY</Text>
              <Text style={ui.screenTitle}>Zero ads. Instant phone speed.</Text>
              <View style={{ gap: 8 }}>
                {[
                  ['Works offline anytime', 'Lessons, dictionary SVGs & audio live on your device.'],
                  ['Full chat history is yours', 'Stored privately on your phone with instant open speed.'],
                  ['Free cloud backup optional', 'Sign in on the next step only if you want multi-device sync.'],
                ].map(([h, b]) => (
                  <View key={h} style={styles.infoBox}>
                    <Text style={styles.choiceTitle}>{h}</Text>
                    <Text style={ui.screenSub}>{b}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {step === 9 && (
            <View style={styles.slide}>
              <AuthGatewaySvg avatarId={draftAvatar} />
              <Text style={ui.kicker}>GET STARTED</Text>
              <Text style={ui.screenTitle}>Choose how you want to join.</Text>

              {/* Google Sign-In */}
              <Pressable
                style={[ui.btnSecondary, { gap: 10 }]}
                disabled={busy}
                onPress={handleGooglePress}
              >
                <GoogleLogoSvg size={18} />
                <Text style={ui.btnSecondaryText}>Continue with Google</Text>
              </Pressable>

              {/* Divider */}
              <View style={styles.orRow}>
                <View style={styles.orLine} />
                <Text style={styles.orTxt}>OR WITH EMAIL</Text>
                <View style={styles.orLine} />
              </View>

              {/* Email / Password Card */}
              <View style={[ui.card, { gap: 10 }]}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {(
                    [
                      ['signup', 'Create Account'],
                      ['signin', 'Sign In'],
                    ] as const
                  ).map(([tKey, tLbl]) => (
                    <Pressable
                      key={tKey}
                      style={[
                        authTab === tKey ? ui.btnPrimary : ui.btnSecondary,
                        ui.btnSmall,
                        { flex: 1 },
                      ]}
                      onPress={() => {
                        setAuthTab(tKey);
                        setAuthErr(null);
                      }}
                    >
                      <Text style={authTab === tKey ? ui.btnPrimaryText : ui.btnSecondaryText}>
                        {tLbl}
                      </Text>
                    </Pressable>
                  ))}
                </View>

                <TextInput
                  style={ui.input}
                  placeholder="Email address"
                  placeholderTextColor={COLORS.inkMuted}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  value={email}
                  onChangeText={setEmail}
                />
                <TextInput
                  style={ui.input}
                  placeholder="Password (6+ characters)"
                  placeholderTextColor={COLORS.inkMuted}
                  secureTextEntry
                  value={password}
                  onChangeText={setPassword}
                />

                {authErr ? <Text style={styles.errTxt}>{authErr}</Text> : null}

                <Pressable
                  style={[ui.btnPrimary, busy && { opacity: 0.6 }]}
                  disabled={busy}
                  onPress={() => {
                    void handleEmailSubmit();
                  }}
                >
                  <Text style={ui.btnPrimaryText}>
                    {busy
                      ? 'Please wait...'
                      : authTab === 'signin'
                      ? 'Sign In & Start Learning'
                      : 'Create Free Account'}
                  </Text>
                </Pressable>
              </View>

              {/* Guest Access */}
              <Pressable
                style={[ui.btnSecondary, busy && { opacity: 0.6 }]}
                disabled={busy}
                onPress={() => {
                  void handleGuestStart('offline');
                }}
              >
                <Text style={ui.btnSecondaryText}>Continue as Guest (No Sign-Up Needed)</Text>
              </Pressable>

              <Pressable
                style={styles.guestCloudLink}
                disabled={busy}
                onPress={() => {
                  void handleGuestStart('cloud-guest');
                }}
              >
                <Text style={styles.guestCloudTxt}>Or try Instant Cloud Guest Sync (1-Tap)</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>

        {/* Bottom Primary Continue Footer (Slides 1..9) */}
        {step < 9 && (
          <View style={styles.footer}>
            <Pressable style={ui.btnPrimary} onPress={next}>
              <Text style={ui.btnPrimaryText}>
                {step === 8 ? 'Continue to Sign In / Guest' : 'Continue'}
              </Text>
              <IconChevronRight size={17} color={COLORS.inkInverse} />
            </Pressable>
          </View>
        )}
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  topBar: {
    height: 54,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  backBtn: {
    width: 34,
    height: 34,
    borderRadius: 17,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  progWrap: { flex: 1, flexDirection: 'row', alignItems: 'center', gap: 8 },
  progTrack: { flex: 1, height: 6, borderRadius: 3, backgroundColor: COLORS.muted, overflow: 'hidden' },
  progFill: { height: '100%', backgroundColor: COLORS.foundations, borderRadius: 3 },
  progText: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkTertiary, width: 36, textAlign: 'right' },
  skipBtn: { paddingHorizontal: 10, paddingVertical: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  skipTxt: { fontSize: 12, fontWeight: '700', color: COLORS.ink },
  scroll: { padding: 18, paddingBottom: 28 },
  slide: { gap: 13 },
  listenRow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  listenTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.foundations },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  infoBox: {
    padding: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    gap: 3,
  },
  infoTxt: { fontSize: 13.5, fontWeight: '600', color: COLORS.ink, lineHeight: 20 },
  choiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  choiceCardActive: {
    borderColor: COLORS.foundations,
    backgroundColor: COLORS.foundationsSoft,
  },
  choiceTitle: { fontSize: 14.5, fontWeight: '700', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  trackTile: {
    width: '48.5%',
    padding: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    gap: 3,
  },
  trackKicker: { fontSize: 11, fontWeight: '800', color: COLORS.town },
  miniSub: { fontSize: 11.5, color: COLORS.inkSecondary, lineHeight: 16 },
  okCard: { borderColor: COLORS.home, backgroundColor: COLORS.homeSoft },
  badCard: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  snapBtn: {
    flex: 1,
    height: 48,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarRow: { flexDirection: 'row', justifyContent: 'space-between' },
  avatarPick: {
    padding: 4,
    borderRadius: 16,
    borderWidth: 2,
    borderColor: 'transparent',
  },
  avatarPickActive: {
    borderColor: COLORS.ink,
    backgroundColor: COLORS.elevated,
  },
  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orLine: { flex: 1, height: 1, backgroundColor: COLORS.borderDefault },
  orTxt: { fontSize: 10.5, fontWeight: '700', color: COLORS.inkMuted, letterSpacing: 0.6 },
  errTxt: { fontSize: 12, color: COLORS.abilities, fontWeight: '600' },
  guestCloudLink: { alignItems: 'center', paddingVertical: 4 },
  guestCloudTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.foundations },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
  },
});
