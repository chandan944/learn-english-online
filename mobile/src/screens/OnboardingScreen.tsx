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
import { useI18n } from '../i18n/I18nContext';
import { LANGUAGE_TRACKS, type SourceLanguage } from '../i18n/types';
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
  { code: 'Book 1', desc: 'First words, hello & family.' },
  { code: 'Book 2', desc: 'Shopping, travel & daily life.' },
  { code: 'Book 3', desc: 'Stories, work & longer talks.' },
  { code: 'Book 4', desc: 'Fluent speaking & writing.' },
  { code: 'Words', desc: 'Topics with clear pictures.' },
  { code: 'Pictures', desc: 'Tap any picture to hear.' },
  { code: 'Phrases', desc: 'Real lines for cafes & trips.' },
  { code: 'Grammar', desc: 'Easy color word blocks.' },
];

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialStep = 0,
  initialProfile,
  onCompleteGuest,
  onCompleteEmailAuth,
  onCancel,
}) => {
  const { sourceLang, setSourceLang, t } = useI18n();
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
      sourceLang,
      bio: 'Learning English step by step.',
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
      setAuthErr('Google Sign-In is not set up yet. Use Email or Guest below.');
      return;
    }
    setAuthErr('Opening Google Sign-In...');
  };

  const handleEmailSubmit = async () => {
    if (!email.trim() || password.length < 6) {
      setAuthErr('Enter an email and password (6+ characters).');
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
            <Text style={styles.progText}>{step + 1}/10</Text>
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
              <Text style={styles.skipTxt}>{t('signIn')}</Text>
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
              <Text style={ui.screenTitle}>{t('onboardTitle0')}</Text>
              <Text style={ui.screenSub}>{t('onboardSub0')}</Text>

              <View style={styles.langDeck}>
                <Text style={ui.kicker}>{t('chooseTrackHeading')}</Text>
                <View style={styles.langList}>
                  {(['en', 'hi', 'de'] as SourceLanguage[]).map((code) => {
                    const meta = LANGUAGE_TRACKS[code];
                    const active = sourceLang === code;
                    return (
                      <Pressable
                        key={code}
                        onPress={() => {
                          setSourceLang(code);
                          speakText(meta.sampleNative, { lang: meta.bcp47 });
                        }}
                        style={[
                          styles.langCard,
                          active && { borderColor: meta.accent, backgroundColor: meta.soft },
                        ]}
                      >
                        <View style={[styles.langBadge, { backgroundColor: active ? meta.accent : COLORS.subtle }]}>
                          <Text style={[styles.langBadgeTxt, active && { color: '#FFFFFF' }]}>
                            {meta.badge}
                          </Text>
                        </View>
                        <View style={{ flex: 1 }}>
                          <Text style={styles.langTitle}>{meta.nativeTitle}</Text>
                          <Text style={styles.miniSub} numberOfLines={2}>{meta.subtitle}</Text>
                        </View>
                        {active ? <IconCheck size={17} color={meta.accent} /> : null}
                      </Pressable>
                    );
                  })}
                </View>
              </View>

              <Pressable
                style={styles.listenRow}
                onPress={() => {
                  tapHaptic('light');
                  speakText(LANGUAGE_TRACKS[sourceLang].sampleTarget, { lang: 'en-US' });
                }}
              >
                <IconVolume size={16} color={COLORS.foundations} />
                <Text style={styles.listenTxt}>{t('listen')}</Text>
              </Pressable>
            </View>
          )}

          {step === 1 && (
            <View style={styles.slide}>
              <EightBooksAtlasSvg activeIndex={bookIdx} />
              <Text style={ui.screenTitle}>8 simple books inside.</Text>
              <View style={styles.chipWrap}>
                {BOOK_PREVIEWS.map((b, idx) => (
                  <Pressable
                    key={b.code}
                    style={[ui.chip, bookIdx === idx && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setBookIdx(idx);
                      speakText(`${b.code}. ${b.desc}`);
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
              <Text style={ui.screenTitle}>{t('onboardTitleGoal')}</Text>
              <View style={{ gap: 8 }}>
                {(
                  [
                    [1, '5 minutes a day', '1 short lesson'],
                    [3, '15 minutes a day', '3 short lessons'],
                    [5, '25 minutes a day', '5 lessons'],
                  ] as const
                ).map(([gVal, title, sub]) => (
                  <Pressable
                    key={gVal}
                    style={[styles.choiceCard, goal === gVal && styles.choiceCardActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setGoal(gVal);
                      speakText(title);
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
              <Text style={ui.screenTitle}>How much English do you know?</Text>
              <View style={styles.grid2}>
                {(
                  [
                    ['A1', 'Brand New', 'Hello, numbers & basics'],
                    ['A2', 'A Little', 'Travel, food & past'],
                    ['B1', 'Can Talk', 'Stories & everyday chat'],
                    ['C1', 'Fluent', 'Work & deep topics'],
                  ] as const
                ).map(([lvl, label, desc]) => (
                  <Pressable
                    key={lvl}
                    style={[styles.trackTile, track === lvl && styles.choiceCardActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setTrack(lvl);
                      speakText(`${label}. ${desc}`);
                    }}
                  >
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
              <Text style={ui.screenTitle}>Tap the matching word.</Text>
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
                        speakText(opt);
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
              <Text style={ui.screenTitle}>Tap the missing word.</Text>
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
                        speakText(word === 'is' ? 'She is wearing a coat.' : word);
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
              <Text style={ui.screenTitle}>Chat with friends.</Text>
              <Text style={ui.screenSub}>
                Add real learners and practice simple messages together.
              </Text>
              <View style={styles.chipWrap}>
                {(['Cafe', 'Travel', 'Work', 'Daily'] as const).map((t) => (
                  <Pressable
                    key={t}
                    style={[ui.chip, chatTopic === t && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setChatTopic(t);
                      speakText(t);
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
              <Text style={ui.screenTitle}>Pick a photo and name.</Text>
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
                placeholder="Your name"
                placeholderTextColor={COLORS.inkMuted}
                value={draftName}
                onChangeText={setDraftName}
              />
            </View>
          )}

          {step === 8 && (
            <View style={styles.slide}>
              <PrivacyVaultSvg />
              <Text style={ui.screenTitle}>Free & private.</Text>
              <View style={{ gap: 8 }}>
                {[
                  ['No ads', 'Clean screens without distractions.'],
                  ['Hear every word', 'Tap speaker icons to listen anytime.'],
                  ['Works everywhere', 'Fast even on slow internet.'],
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
              <Text style={ui.screenTitle}>Start now.</Text>

              <Pressable
                style={[ui.btnSecondary, { gap: 10 }]}
                disabled={busy}
                onPress={handleGooglePress}
              >
                <GoogleLogoSvg size={18} />
                <Text style={ui.btnSecondaryText}>Continue with Google</Text>
              </Pressable>

              <View style={styles.orRow}>
                <View style={styles.orLine} />
                <Text style={styles.orTxt}>OR EMAIL</Text>
                <View style={styles.orLine} />
              </View>

              <View style={[ui.card, { gap: 10 }]}>
                <View style={{ flexDirection: 'row', gap: 8 }}>
                  {(
                    [
                      ['signup', 'New Account'],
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
                  placeholder="Email"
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
                    {busy ? t('pleaseWait') : authTab === 'signin' ? t('signIn') : t('createAccount')}
                  </Text>
                </Pressable>
              </View>

              <Pressable
                style={[ui.btnSecondary, busy && { opacity: 0.6 }]}
                disabled={busy}
                onPress={() => {
                  void handleGuestStart('cloud-guest');
                }}
              >
                <Text style={ui.btnSecondaryText}>{t('startGuest')}</Text>
              </Pressable>

              <Pressable
                style={styles.guestCloudLink}
                disabled={busy}
                onPress={() => {
                  void handleGuestStart('offline');
                }}
              >
                <Text style={styles.guestCloudTxt}>{t('useOffline')}</Text>
              </Pressable>
            </View>
          )}
        </ScrollView>

        {step < 9 && (
          <View style={styles.footer}>
            <Pressable style={ui.btnPrimary} onPress={next}>
              <Text style={ui.btnPrimaryText}>{t('next')}</Text>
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
  langDeck: { gap: 8, marginTop: 2 },
  langList: { gap: 8 },
  langCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 11,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
  },
  langBadge: {
    paddingHorizontal: 8,
    paddingVertical: 5,
    borderRadius: RADIUS.sm,
  },
  langBadgeTxt: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkSecondary },
  langTitle: { fontSize: 14, fontWeight: '800', color: COLORS.ink },
  listenRow: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  listenTxt: { fontSize: 13, fontWeight: '700', color: COLORS.foundations },
  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 7 },
  infoBox: {
    padding: 13,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    gap: 3,
  },
  infoTxt: { fontSize: 14, fontWeight: '600', color: COLORS.ink, lineHeight: 20 },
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
  choiceTitle: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 9 },
  trackTile: {
    width: '48.5%',
    padding: 14,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    gap: 4,
  },
  miniSub: { fontSize: 12, color: COLORS.inkSecondary, lineHeight: 17 },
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
  guestCloudTxt: { fontSize: 12.5, fontWeight: '600', color: COLORS.inkTertiary },
  footer: {
    paddingHorizontal: 18,
    paddingVertical: 12,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
  },
});
