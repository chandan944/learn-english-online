import React, { useState } from 'react';
import {
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { ALL_AVATARS, AvatarSvg, type AvatarId } from '../components/AvatarSvg';
import { AmbientMintGlow, PipMascotHeroSvg } from '../components/BotanicalVisuals';
import {
  BrandMark,
  IconArrowLeft,
  IconCheck,
  IconChevronRight,
  IconVolume,
} from '../components/Icons';
import {
  AuthGatewaySvg,
  BuddyDialogueSvg,
  CafeArcadePreviewSvg,
  DailyGoalRingSvg,
  EightBooksAtlasSvg,
  GoogleLogoSvg,
  IdentityStageSvg,
  KidsVoicePreviewSvg,
  MethodFlowBotanicalSvg,
  PictureQuizArtSvg,
  PrivacyVaultSvg,
  SnapGrammarTrackSvg,
  TrackCompassSvg,
} from '../components/OnboardingVisuals';
import { speakText, tapHaptic } from '../core/adapters';
import { sendPasswordResetEmail } from '../core/cloudSync';
import { runGoogleSignInFlow } from '../core/googleAuth';
import type { MyProfile } from '../data/social';
import { useI18n } from '../i18n/I18nContext';
import { useOnboardingLocale } from '../i18n/onboarding.localized';
import { ALL_SOURCE_LANGUAGES, LANGUAGE_TRACKS } from '../i18n/types';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

export const ONBOARDING_TOTAL_STEPS = 13;
export const ONBOARDING_AUTH_STEP = ONBOARDING_TOTAL_STEPS - 1;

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
  onCompleteGoogleAuth: (
    googleIdToken: string,
    profile: MyProfile,
    suggestedName?: string | null
  ) => Promise<string | null>;
  onCancel?: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function evaluatePasswordStrength(pw: string): {
  score: 0 | 1 | 2 | 3 | 4;
  hasLen: boolean;
  hasLetter: boolean;
  hasNumber: boolean;
  hasSpecial: boolean;
  validPolicy: boolean;
} {
  const hasLen = pw.length >= 8;
  const hasLetter = /[A-Za-z]/.test(pw);
  const hasNumber = /\d/.test(pw);
  const hasSpecial = /[^A-Za-z0-9]/.test(pw);
  let scoreNum = 0;
  if (hasLen) scoreNum += 1;
  if (hasLetter) scoreNum += 1;
  if (hasNumber) scoreNum += 1;
  if (hasSpecial || pw.length >= 12) scoreNum += 1;
  const score = Math.min(4, scoreNum) as 0 | 1 | 2 | 3 | 4;
  return {
    score,
    hasLen,
    hasLetter,
    hasNumber,
    hasSpecial,
    validPolicy: hasLen && hasLetter && hasNumber,
  };
}

export const OnboardingScreen: React.FC<OnboardingScreenProps> = ({
  initialStep = 0,
  initialProfile,
  onCompleteGuest,
  onCompleteEmailAuth,
  onCompleteGoogleAuth,
  onCancel,
}) => {
  const { width: winW } = useWindowDimensions();
  const insets = useSafeAreaInsets();

  const trackTileW = Math.floor((winW - 40 - 12) / 2);
  const snapBtnW = Math.floor((winW - 40 - 20) / 3);
  const avatarCardW = Math.floor((winW - 40 - 20) / 3);

  const { sourceLang, setSourceLang, trackMeta, t } = useI18n();
  const loc = useOnboardingLocale();

  const clampedStart = Math.max(0, Math.min(ONBOARDING_AUTH_STEP, initialStep));
  const [step, setStep] = useState(clampedStart);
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
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [authErr, setAuthErr] = useState<string | null>(null);
  const [authInfo, setAuthInfo] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const pwStats = evaluatePasswordStrength(password);
  const passwordsMatch = confirmPassword.length > 0 && password === confirmPassword;

  const buildProfile = (overrideName?: string | null): MyProfile => {
    const cleanName = (overrideName ?? '').trim() || draftName.trim() || loc.defaultLearnerName;
    const rawHandle = cleanName.toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 14) || 'learner';
    return {
      ...initialProfile,
      displayName: cleanName,
      handle:
        initialProfile.handle && initialProfile.handle !== '@learner'
          ? initialProfile.handle
          : `@${rawHandle}`,
      avatarId: draftAvatar,
      dailyGoal: goal,
      sourceLang,
      bio: loc.defaultBio,
    };
  };

  const next = () => {
    tapHaptic('light');
    setStep((s) => Math.min(ONBOARDING_AUTH_STEP, s + 1));
  };

  const back = () => {
    tapHaptic('light');
    if (step === 0 && onCancel) {
      onCancel();
      return;
    }
    setStep((s) => Math.max(0, s - 1));
  };

  const handleGooglePress = async () => {
    tapHaptic('light');
    setAuthErr(null);
    setAuthInfo(null);
    setBusy(true);
    try {
      const oauth = await runGoogleSignInFlow();
      if (oauth.cancelled) {
        setBusy(false);
        return;
      }
      const err = await onCompleteGoogleAuth(
        oauth.idToken,
        buildProfile(draftName.trim() ? draftName : oauth.suggestedName),
        oauth.suggestedName
      );
      setBusy(false);
      if (err) setAuthErr(err);
    } catch (e) {
      setBusy(false);
      setAuthErr(e instanceof Error ? e.message : 'Google Sign-In could not be completed.');
    }
  };

  const handleEmailSubmit = async () => {
    setAuthErr(null);
    setAuthInfo(null);
    const cleanEmail = email.trim().toLowerCase();

    if (authTab === 'signup') {
      const effectiveName = draftName.trim();
      if (effectiveName.length < 2) {
        setAuthErr(loc.nameTooShortErr);
        return;
      }
      if (!EMAIL_REGEX.test(cleanEmail)) {
        setAuthErr(loc.emailInvalidErr);
        return;
      }
      if (!pwStats.validPolicy) {
        setAuthErr(loc.pwWeakErr);
        return;
      }
      if (password !== confirmPassword) {
        setAuthErr(loc.passwordMismatchErr);
        return;
      }
    } else {
      if (!EMAIL_REGEX.test(cleanEmail) || password.length < 6) {
        setAuthErr(loc.emailInvalidErr);
        return;
      }
    }

    setBusy(true);
    const err = await onCompleteEmailAuth(authTab, cleanEmail, password, buildProfile());
    setBusy(false);
    if (err) setAuthErr(err);
  };

  const handleForgotPassword = async () => {
    setAuthErr(null);
    setAuthInfo(null);
    const cleanEmail = email.trim().toLowerCase();
    if (!EMAIL_REGEX.test(cleanEmail)) {
      setAuthErr(loc.emailInvalidErr);
      return;
    }
    setBusy(true);
    try {
      await sendPasswordResetEmail(cleanEmail);
      setAuthInfo(`${loc.resetSentPrefix} ${cleanEmail}`);
    } catch (e) {
      setAuthErr(e instanceof Error ? e.message : loc.emailInvalidErr);
    } finally {
      setBusy(false);
    }
  };

  const handleGuestStart = async (mode: 'offline' | 'cloud-guest') => {
    setAuthErr(null);
    setAuthInfo(null);
    setBusy(true);
    await onCompleteGuest(buildProfile(), mode);
    setBusy(false);
  };

  const progressPct = ((step + 1) / ONBOARDING_TOTAL_STEPS) * 100;

  // ============================================================
  // STEP 0: BOTANICAL EMERALD WELCOME HERO SPLASH
  // ============================================================
  if (step === 0) {
    return (
      <SafeAreaView style={styles.splashRoot} edges={['top', 'bottom', 'left', 'right']}>
        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.splashScroll}
          showsVerticalScrollIndicator={false}
        >
          <View style={styles.splashHeroWrap}>
            <PipMascotHeroSvg height={290} />
            {onCancel ? (
              <Pressable style={styles.splashBackBtn} onPress={back} hitSlop={8}>
                <IconArrowLeft size={18} color={COLORS.ink} />
              </Pressable>
            ) : null}
          </View>

          <View style={styles.splashDeck}>
            <Text style={styles.splashTitle}>{loc.splashHeadline}</Text>
            <Text style={styles.splashSub}>{loc.splashSub}</Text>

            <View style={styles.splashTrackRow}>
              {ALL_SOURCE_LANGUAGES.map((code) => {
                const meta = LANGUAGE_TRACKS[code];
                const active = sourceLang === code;
                const isDirect = code === 'en';
                return (
                  <Pressable
                    key={code}
                    onPress={() => {
                      tapHaptic('light');
                      setSourceLang(code);
                      speakText(meta.sampleNative, { lang: meta.bcp47 });
                    }}
                    style={[
                      styles.splashTrackPill,
                      isDirect && styles.splashTrackPillFull,
                      active && styles.splashTrackPillActive,
                    ]}
                  >
                    <Text
                      style={[styles.splashTrackBadge, active && styles.splashTrackTxtActive]}
                      numberOfLines={1}
                    >
                      {meta.badge}
                    </Text>
                    <Text
                      style={[styles.splashTrackTxt, active && styles.splashTrackTxtActive]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.78}
                    >
                      {meta.shortLabel}
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <Pressable style={styles.splashStartBtn} onPress={next}>
              <Text style={styles.splashStartBtnTxt}>{loc.startLearningBtn}</Text>
            </Pressable>

            <Pressable
              style={styles.splashLoginRow}
              onPress={() => {
                tapHaptic('light');
                setAuthTab('signin');
                setStep(ONBOARDING_AUTH_STEP);
              }}
              hitSlop={8}
            >
              <Text style={styles.splashLoginTxt}>
                {loc.alreadyAccountPrefix}{' '}
                <Text style={styles.splashLoginAccent}>{loc.loginLinkText}</Text>
              </Text>
            </Pressable>
          </View>
        </ScrollView>
      </SafeAreaView>
    );
  }

  const strengthColor =
    pwStats.score <= 1
      ? COLORS.abilities
      : pwStats.score === 2
      ? '#D97706'
      : pwStats.score === 3
      ? COLORS.emeraldBtn
      : '#15803D';

  // ============================================================
  // STEPS 1..12: BOTANICAL EMERALD GUIDED TOUR + ACCOUNT GATEWAY
  // ============================================================
  return (
    <SafeAreaView style={styles.root} edges={['top', 'bottom', 'left', 'right']}>
      <AmbientMintGlow height={175} />
      <View style={styles.topBar}>
        <Pressable style={styles.backBtn} onPress={back} hitSlop={8}>
          <IconArrowLeft size={18} color={COLORS.ink} />
        </Pressable>

        <View style={styles.progWrap}>
          <View style={styles.progTrack}>
            <View style={[styles.progFill, { width: `${progressPct}%` }]} />
          </View>
          <Text style={styles.progText} numberOfLines={1}>
            {step + 1}/{ONBOARDING_TOTAL_STEPS}
          </Text>
        </View>

        {step < ONBOARDING_AUTH_STEP ? (
          <Pressable
            style={styles.skipBtn}
            onPress={() => {
              tapHaptic('light');
              setAuthTab('signin');
              setStep(ONBOARDING_AUTH_STEP);
            }}
          >
            <Text style={styles.skipTxt}>{t('signIn')}</Text>
          </Pressable>
        ) : (
          <View style={styles.brandSpacer}>
            <BrandMark size={24} />
          </View>
        )}
      </View>

      <KeyboardAvoidingView
        style={{ flex: 1 }}
        behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
        keyboardVerticalOffset={insets.top + 58}
      >

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.scroll}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {/* STEP 1 (NEW): Visual 4-Step Method */}
          {step === 1 && (
            <View style={styles.slide}>
              <MethodFlowBotanicalSvg />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.methodTitle}</Text>
                <Text style={styles.stepSub}>{loc.methodSub}</Text>
              </View>
              <Pressable
                style={styles.voiceActionPill}
                onPress={() => {
                  tapHaptic('light');
                  speakText('Good morning! Nice to see you today.');
                }}
              >
                <IconVolume size={16} color={COLORS.emeraldBtnEdge} />
                <Text style={styles.voiceActionTxt}>{loc.methodDemoBtn}</Text>
              </Pressable>
              <View style={{ gap: 10 }}>
                {loc.methodSteps.map(([title, sub]) => (
                  <View key={title} style={styles.infoCard}>
                    <Text style={styles.choiceTitle}>{title}</Text>
                    <Text style={styles.infoCardSub}>{sub}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* STEP 2: 8 Visual Books & 1,800 Words */}
          {step === 2 && (
            <View style={styles.slide}>
              <EightBooksAtlasSvg activeIndex={bookIdx} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.booksTitle}</Text>
                <Text style={styles.stepSub}>{loc.booksSub}</Text>
              </View>
              <View style={styles.chipWrap}>
                {loc.bookPreviews.map((b, idx) => (
                  <Pressable
                    key={b.code}
                    style={[ui.chip, bookIdx === idx && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setBookIdx(idx);
                      speakText(`${b.code}. ${b.desc}`, { lang: trackMeta.bcp47 });
                    }}
                  >
                    <Text style={[ui.chipText, bookIdx === idx && ui.chipTextActive]}>{b.code}</Text>
                  </Pressable>
                ))}
              </View>
              <View style={styles.highlightBox}>
                <Text style={styles.highlightTxt}>{loc.bookPreviews[bookIdx]?.desc}</Text>
              </View>
            </View>
          )}

          {/* STEP 3 (NEW): Real-World Sunny Cafe Simulation & 16+ Arcade Games */}
          {step === 3 && (
            <View style={styles.slide}>
              <CafeArcadePreviewSvg />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.cafeTitle}</Text>
                <Text style={styles.stepSub}>{loc.cafeSub}</Text>
              </View>
              <Pressable
                style={styles.voiceActionPill}
                onPress={() => {
                  tapHaptic('light');
                  speakText('One iced coffee, please!');
                }}
              >
                <IconVolume size={16} color={COLORS.emeraldBtnEdge} />
                <Text style={styles.voiceActionTxt}>{loc.cafeSampleBtn}</Text>
              </Pressable>
              <View style={{ gap: 10 }}>
                {loc.cafeHighlights.map((line) => (
                  <View key={line} style={styles.bulletRowCard}>
                    <View style={styles.checkDot}>
                      <IconCheck size={13} color="#FFFFFF" strokeWidth={2.5} />
                    </View>
                    <Text style={styles.bulletRowTxt}>{line}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* STEP 4 (NEW): Kids Studio & Natural HD Voice */}
          {step === 4 && (
            <View style={styles.slide}>
              <KidsVoicePreviewSvg />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.kidsVoiceTitle}</Text>
                <Text style={styles.stepSub}>{loc.kidsVoiceSub}</Text>
              </View>
              <Pressable
                style={styles.voiceActionPill}
                onPress={() => {
                  tapHaptic('light');
                  speakText('A is for Apple! Learning English together is fun.');
                }}
              >
                <IconVolume size={16} color={COLORS.emeraldBtnEdge} />
                <Text style={styles.voiceActionTxt}>{loc.kidsSampleBtn}</Text>
              </Pressable>
              <View style={{ gap: 10 }}>
                {loc.kidsHighlights.map(([title, sub]) => (
                  <View key={title} style={styles.infoCard}>
                    <Text style={styles.choiceTitle}>{title}</Text>
                    <Text style={styles.infoCardSub}>{sub}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* STEP 5: Daily Goal */}
          {step === 5 && (
            <View style={styles.slide}>
              <DailyGoalRingSvg goal={goal} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{t('onboardTitleGoal')}</Text>
                <Text style={styles.stepSub}>{loc.goalSub}</Text>
              </View>
              <View style={{ gap: 10 }}>
                {loc.goals.map(({ goal: gVal, title, sub }) => (
                  <Pressable
                    key={gVal}
                    style={[styles.choiceCard, goal === gVal && styles.choiceCardActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setGoal(gVal);
                      speakText(title, { lang: trackMeta.bcp47 });
                    }}
                  >
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={styles.choiceTitle}>{title}</Text>
                      <Text style={styles.infoCardSub}>{sub}</Text>
                    </View>
                    {goal === gVal ? <IconCheck size={18} color={COLORS.emeraldBtnEdge} /> : null}
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* STEP 6: Level Selector (Aligned 2x2 Grid) */}
          {step === 6 && (
            <View style={styles.slide}>
              <TrackCompassSvg level={track} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.levelTitle}</Text>
                <Text style={styles.stepSub}>{loc.levelSub}</Text>
              </View>
              <View style={styles.grid2}>
                {loc.levelOptions.map(({ lvl, label, desc }) => {
                  const active = track === lvl;
                  return (
                    <Pressable
                      key={lvl}
                      style={[
                        styles.trackTile,
                        { width: trackTileW },
                        active && styles.choiceCardActive,
                      ]}
                      onPress={() => {
                        tapHaptic('light');
                        setTrack(lvl);
                        speakText(`${label}. ${desc}`, { lang: trackMeta.bcp47 });
                      }}
                    >
                      <View style={[styles.lvlPill, active && styles.lvlPillActive]}>
                        <Text style={[styles.lvlPillTxt, active && { color: '#FFFFFF' }]}>{lvl}</Text>
                      </View>
                      <Text style={styles.choiceTitle}>{label}</Text>
                      <Text style={styles.miniSub}>{desc}</Text>
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {/* STEP 7: Visual Vocabulary Puzzle */}
          {step === 7 && (
            <View style={styles.slide}>
              <PictureQuizArtSvg solved={picSolved} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.picTitle}</Text>
                <Text style={styles.stepSub}>{loc.picSub}</Text>
              </View>
              <View style={{ gap: 10 }}>
                {(['Passport', 'Compass', 'Umbrella'] as const).map((opt) => {
                  const chosen = picSolved !== null && opt === 'Compass';
                  return (
                    <Pressable
                      key={opt}
                      style={[styles.choiceCard, chosen && picSolved === true && styles.okCard]}
                      onPress={() => {
                        const ok = opt === 'Compass';
                        setPicSolved(ok);
                        tapHaptic(ok ? 'success' : 'light');
                        speakText(opt);
                      }}
                    >
                      <Text style={[styles.choiceTitle, { flex: 1, flexShrink: 1 }]}>{opt}</Text>
                      {chosen && picSolved === true ? (
                        <IconCheck size={18} color={COLORS.emeraldBtnEdge} />
                      ) : null}
                    </Pressable>
                  );
                })}
              </View>
            </View>
          )}

          {/* STEP 8: Color Sentence Snap (Exact 3-Col Row) */}
          {step === 8 && (
            <View style={styles.slide}>
              <SnapGrammarTrackSvg choice={gramChoice} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.gramTitle}</Text>
                <Text style={styles.stepSub}>{loc.gramSub}</Text>
              </View>
              <View style={styles.grid3}>
                {(['am', 'is', 'are'] as const).map((word) => {
                  const isCur = gramChoice === word;
                  return (
                    <Pressable
                      key={word}
                      style={[
                        styles.snapBtn,
                        { width: snapBtnW },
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

          {/* STEP 9: Chat Partner & Coach Tips */}
          {step === 9 && (
            <View style={styles.slide}>
              <BuddyDialogueSvg topic={chatTopic} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.chatTitle}</Text>
                <Text style={styles.stepSub}>{loc.chatSub}</Text>
              </View>
              <View style={styles.chipWrap}>
                {loc.chatTopics.map(({ key, label }) => (
                  <Pressable
                    key={key}
                    style={[ui.chip, chatTopic === key && ui.chipActive]}
                    onPress={() => {
                      tapHaptic('light');
                      setChatTopic(key);
                      speakText(key);
                    }}
                  >
                    <Text style={[ui.chipText, chatTopic === key && ui.chipTextActive]}>{label}</Text>
                  </Pressable>
                ))}
              </View>
            </View>
          )}

          {/* STEP 10: Avatar & Name Card (Exact 3x2 Avatar Grid) */}
          {step === 10 && (
            <View style={styles.slide}>
              <IdentityStageSvg name={draftName} avatarId={draftAvatar} />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.identityTitle}</Text>
                <Text style={styles.stepSub}>{loc.identitySub}</Text>
              </View>
              <View style={styles.avatarGrid}>
                {ALL_AVATARS.map((id) => {
                  const active = draftAvatar === id;
                  return (
                    <Pressable
                      key={id}
                      style={[
                        styles.avatarGridCard,
                        { width: avatarCardW },
                        active && styles.avatarGridCardActive,
                      ]}
                      onPress={() => {
                        tapHaptic('light');
                        setDraftAvatar(id);
                      }}
                    >
                      <AvatarSvg id={id} size={50} />
                    </Pressable>
                  );
                })}
              </View>
              <TextInput
                style={styles.cleanInput}
                placeholder={loc.namePlaceholder}
                placeholderTextColor={COLORS.inkMuted}
                value={draftName}
                onChangeText={setDraftName}
                maxLength={40}
              />
            </View>
          )}

          {/* STEP 11: Privacy & Speed */}
          {step === 11 && (
            <View style={styles.slide}>
              <PrivacyVaultSvg />
              <View style={styles.headBlock}>
                <Text style={styles.stepTitle}>{loc.privacyTitle}</Text>
                <Text style={styles.stepSub}>{loc.privacySub}</Text>
              </View>
              <View style={{ gap: 10 }}>
                {loc.privacyPoints.map(([h, b]) => (
                  <View key={h} style={styles.infoCard}>
                    <Text style={styles.choiceTitle}>{h}</Text>
                    <Text style={styles.infoCardSub}>{b}</Text>
                  </View>
                ))}
              </View>
            </View>
          )}

          {/* STEP 12: STRONG ACCOUNT GATEWAY (Google, Email+Confirm+Strength, Guest) */}
          {step === ONBOARDING_AUTH_STEP && (
            <View style={styles.slide}>
              <AuthGatewaySvg
                avatarId={draftAvatar}
                title={authTab === 'signup' ? loc.authHeroTitle : loc.startNowTitle}
                subtitle={authTab === 'signup' ? loc.authHeroSubSignup : loc.authHeroSubSignin}
              />

              <Pressable
                style={[styles.googleBtn, busy && { opacity: 0.65 }]}
                disabled={busy}
                onPress={() => {
                  void handleGooglePress();
                }}
              >
                <GoogleLogoSvg size={20} />
                <Text style={styles.googleBtnTxt}>{loc.continueGoogle}</Text>
              </Pressable>

              <View style={styles.orRow}>
                <View style={styles.orLine} />
                <Text style={styles.orTxt}>{loc.orEmail}</Text>
                <View style={styles.orLine} />
              </View>

              <View style={[ui.card, styles.authCard]}>
                <View style={styles.authTabRow}>
                  {(
                    [
                      ['signup', loc.authTabSignup],
                      ['signin', loc.authTabSignin],
                    ] as const
                  ).map(([tKey, tLbl]) => {
                    const active = authTab === tKey;
                    return (
                      <Pressable
                        key={tKey}
                        style={[styles.authTabPill, active && styles.authTabPillActive]}
                        onPress={() => {
                          tapHaptic('light');
                          setAuthTab(tKey);
                          setAuthErr(null);
                          setAuthInfo(null);
                        }}
                      >
                        <Text style={[styles.authTabTxt, active && styles.authTabTxtActive]}>
                          {tLbl}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>

                {authTab === 'signup' ? (
                  <TextInput
                    style={styles.cleanInput}
                    placeholder={loc.fullNamePlaceholder}
                    placeholderTextColor={COLORS.inkMuted}
                    value={draftName}
                    onChangeText={setDraftName}
                    autoCapitalize="words"
                    maxLength={40}
                  />
                ) : null}

                <TextInput
                  style={styles.cleanInput}
                  placeholder={loc.emailPlaceholder}
                  placeholderTextColor={COLORS.inkMuted}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                  value={email}
                  onChangeText={setEmail}
                />

                <View style={styles.pwInputWrap}>
                  <TextInput
                    style={styles.pwInputField}
                    placeholder={loc.passwordPlaceholder}
                    placeholderTextColor={COLORS.inkMuted}
                    secureTextEntry={!showPassword}
                    autoCapitalize="none"
                    autoComplete={authTab === 'signup' ? 'new-password' : 'current-password'}
                    value={password}
                    onChangeText={setPassword}
                  />
                  <Pressable
                    style={styles.pwToggleBtn}
                    onPress={() => setShowPassword((v) => !v)}
                    hitSlop={6}
                  >
                    <Text style={styles.pwToggleTxt}>
                      {showPassword ? loc.hidePw : loc.showPw}
                    </Text>
                  </Pressable>
                </View>

                {authTab === 'signup' && password.length > 0 ? (
                  <View style={styles.strengthBox}>
                    <View style={styles.strengthBarsRow}>
                      {[1, 2, 3, 4].map((idx) => (
                        <View
                          key={idx}
                          style={[
                            styles.strengthBar,
                            pwStats.score >= idx && { backgroundColor: strengthColor },
                          ]}
                        />
                      ))}
                      <Text style={[styles.strengthLbl, { color: strengthColor }]}>
                        {loc.pwStrengthLabels[Math.max(0, pwStats.score - 1)]}
                      </Text>
                    </View>
                    <View style={styles.rulesRow}>
                      {(
                        [
                          [pwStats.hasLen, loc.pwRuleLen],
                          [pwStats.hasLetter, loc.pwRuleLetter],
                          [pwStats.hasNumber, loc.pwRuleNumber],
                        ] as const
                      ).map(([met, label]) => (
                        <View key={label} style={[styles.ruleChip, met && styles.ruleChipMet]}>
                          <Text style={[styles.ruleChipTxt, met && styles.ruleChipTxtMet]}>
                            {met ? `✓ ${label}` : label}
                          </Text>
                        </View>
                      ))}
                    </View>
                  </View>
                ) : null}

                {authTab === 'signup' ? (
                  <>
                    <View style={styles.pwInputWrap}>
                      <TextInput
                        style={styles.pwInputField}
                        placeholder={loc.confirmPasswordPlaceholder}
                        placeholderTextColor={COLORS.inkMuted}
                        secureTextEntry={!showConfirm}
                        autoCapitalize="none"
                        value={confirmPassword}
                        onChangeText={setConfirmPassword}
                      />
                      <Pressable
                        style={styles.pwToggleBtn}
                        onPress={() => setShowConfirm((v) => !v)}
                        hitSlop={6}
                      >
                        <Text style={styles.pwToggleTxt}>
                          {showConfirm ? loc.hidePw : loc.showPw}
                        </Text>
                      </Pressable>
                    </View>
                    {confirmPassword.length > 0 ? (
                      <Text
                        style={[
                          styles.matchHintTxt,
                          { color: passwordsMatch ? COLORS.emeraldBtnEdge : COLORS.abilities },
                        ]}
                      >
                        {passwordsMatch ? `✓ ${loc.pwMatchOk}` : loc.pwMatchErr}
                      </Text>
                    ) : null}
                  </>
                ) : (
                  <Pressable
                    style={styles.forgotBtn}
                    disabled={busy}
                    onPress={() => {
                      void handleForgotPassword();
                    }}
                  >
                    <Text style={styles.forgotTxt}>{loc.forgotPasswordBtn}</Text>
                  </Pressable>
                )}

                {authErr ? <Text style={styles.errTxt}>{authErr}</Text> : null}
                {authInfo ? <Text style={styles.okTxt}>{authInfo}</Text> : null}

                <Pressable
                  style={[ui.btnPrimary, busy && { opacity: 0.65 }]}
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
                style={[ui.btnSecondary, busy && { opacity: 0.65 }]}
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

        {step < ONBOARDING_AUTH_STEP && (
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
  splashRoot: { flex: 1, backgroundColor: COLORS.forestDark },
  splashScroll: { flexGrow: 1, backgroundColor: COLORS.forestDark, justifyContent: 'space-between' },
  splashHeroWrap: { position: 'relative' },
  splashBackBtn: {
    position: 'absolute',
    top: 14,
    left: 16,
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: 'rgba(255,255,255,0.92)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  splashDeck: {
    flex: 1,
    backgroundColor: COLORS.forestDark,
    paddingHorizontal: 24,
    paddingTop: 14,
    paddingBottom: 28,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 16,
  },
  splashTitle: {
    fontSize: 27,
    lineHeight: 35,
    fontWeight: '800',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: -0.4,
  },
  splashSub: {
    fontSize: 13.5,
    lineHeight: 20,
    color: '#B8DAC8',
    textAlign: 'center',
    maxWidth: 324,
  },
  splashTrackRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginTop: 2,
    width: '100%',
    maxWidth: 344,
    justifyContent: 'center',
  },
  splashTrackPill: {
    width: '48%',
    minWidth: 0,
    paddingHorizontal: 10,
    paddingVertical: 9,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.forestCard,
    borderWidth: 1.5,
    borderColor: COLORS.forestBorder,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 2,
  },
  splashTrackPillFull: {
    width: '100%',
  },
  splashTrackPillActive: {
    backgroundColor: '#1E5B42',
    borderColor: '#4ADE80',
  },
  splashTrackBadge: {
    fontSize: 9.5,
    fontWeight: '800',
    letterSpacing: 0.5,
    color: '#7DD3A8',
  },
  splashTrackTxt: { fontSize: 13.5, lineHeight: 19, fontWeight: '700', color: '#B8DAC8', textAlign: 'center' },
  splashTrackTxtActive: { color: '#FFFFFF' },
  splashStartBtn: {
    width: '100%',
    minHeight: 52,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.emeraldBtn,
    borderBottomWidth: 3.5,
    borderBottomColor: COLORS.emeraldBtnEdge,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 4,
    paddingHorizontal: 18,
    paddingVertical: 10,
  },
  splashStartBtnTxt: { fontSize: 16, lineHeight: 22, fontWeight: '800', color: '#FFFFFF', textAlign: 'center' },
  splashLoginRow: { paddingVertical: 6 },
  splashLoginTxt: { fontSize: 13.5, lineHeight: 19, color: '#A7CBB9' },
  splashLoginAccent: { color: '#4ADE80', fontWeight: '800' },

  root: { flex: 1, backgroundColor: COLORS.canvas },
  topBar: {
    height: 58,
    paddingHorizontal: 20,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  backBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  brandSpacer: { minWidth: 52, alignItems: 'flex-end', justifyContent: 'center', flexShrink: 0 },
  progWrap: { flex: 1, minWidth: 0, flexDirection: 'row', alignItems: 'center', gap: 8 },
  progTrack: { flex: 1, height: 7, borderRadius: 4, backgroundColor: '#D9EBE0', overflow: 'hidden' },
  progFill: { height: '100%', backgroundColor: COLORS.emeraldBtn, borderRadius: 4 },
  progText: {
    fontSize: 11.5,
    fontWeight: '800',
    color: COLORS.inkSecondary,
    minWidth: 38,
    textAlign: 'right',
    flexShrink: 0,
  },
  skipBtn: {
    paddingHorizontal: 12,
    paddingVertical: 7,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    flexShrink: 0,
  },
  skipTxt: { fontSize: 12, fontWeight: '700', color: COLORS.ink },

  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32 },
  slide: { gap: 16 },
  headBlock: { gap: 5 },
  stepTitle: {
    fontSize: 25,
    lineHeight: 33,
    fontWeight: '800',
    letterSpacing: -0.5,
    color: COLORS.ink,
  },
  stepSub: { fontSize: 13.5, lineHeight: 20, color: COLORS.inkSecondary, fontWeight: '500' },

  voiceActionPill: {
    alignSelf: 'flex-start',
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 9,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  voiceActionTxt: { flexShrink: 1, fontSize: 13, lineHeight: 18, fontWeight: '700', color: COLORS.emeraldBtnEdge },

  infoCard: {
    padding: 15,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    gap: 4,
  },
  infoCardSub: { fontSize: 13, lineHeight: 19, color: COLORS.inkSecondary },
  bulletRowCard: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  checkDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: COLORS.emeraldBtn,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bulletRowTxt: { flex: 1, fontSize: 13.5, lineHeight: 20, fontWeight: '600', color: COLORS.ink },

  chipWrap: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  highlightBox: {
    padding: 15,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  highlightTxt: { fontSize: 14, fontWeight: '700', color: COLORS.ink, lineHeight: 21 },

  choiceCard: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    padding: 16,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
  },
  choiceCardActive: {
    borderColor: COLORS.emeraldBtn,
    backgroundColor: COLORS.foundationsSoft,
  },
  choiceTitle: { fontSize: 15, lineHeight: 22, fontWeight: '800', color: COLORS.ink },

  grid2: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  trackTile: {
    padding: 15,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    gap: 6,
  },
  lvlPill: {
    alignSelf: 'flex-start',
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.subtle,
  },
  lvlPillActive: { backgroundColor: COLORS.emeraldBtn },
  lvlPillTxt: { fontSize: 11, fontWeight: '800', color: COLORS.inkSecondary },
  miniSub: { fontSize: 12, color: COLORS.inkSecondary, lineHeight: 18 },

  okCard: { borderColor: COLORS.emeraldBtn, backgroundColor: COLORS.foundationsSoft },
  badCard: { borderColor: COLORS.abilities, backgroundColor: COLORS.abilitiesSoft },
  grid3: { flexDirection: 'row', gap: 10 },
  snapBtn: {
    minHeight: 50,
    paddingHorizontal: 8,
    paddingVertical: 6,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    justifyContent: 'center',
  },

  avatarGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  avatarGridCard: {
    paddingVertical: 12,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
  },
  avatarGridCardActive: {
    borderColor: COLORS.emeraldBtn,
    backgroundColor: COLORS.foundationsSoft,
  },

  cleanInput: {
    minHeight: 48,
    borderRadius: RADIUS.md,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    paddingHorizontal: 14,
    paddingVertical: 10,
    fontSize: 14.5,
    color: COLORS.ink,
  },

  googleBtn: {
    minHeight: 50,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 8,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 6,
    elevation: 2,
  },
  googleBtnTxt: { flexShrink: 1, textAlign: 'center', fontSize: 14.5, lineHeight: 20, fontWeight: '800', color: COLORS.ink },

  orRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  orLine: { flex: 1, height: 1, backgroundColor: COLORS.borderDefault },
  orTxt: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkMuted, letterSpacing: 0.6 },

  authCard: { padding: 16, gap: 12 },
  authTabRow: {
    flexDirection: 'row',
    backgroundColor: COLORS.canvas,
    padding: 4,
    borderRadius: RADIUS.md,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    gap: 4,
  },
  authTabPill: {
    flex: 1,
    paddingVertical: 9,
    borderRadius: RADIUS.sm,
    alignItems: 'center',
    justifyContent: 'center',
  },
  authTabPillActive: {
    backgroundColor: COLORS.emeraldBtn,
  },
  authTabTxt: { fontSize: 13.5, fontWeight: '700', color: COLORS.inkSecondary },
  authTabTxtActive: { color: '#FFFFFF', fontWeight: '800' },

  pwInputWrap: {
    minHeight: 48,
    borderRadius: RADIUS.md,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
    backgroundColor: COLORS.canvas,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingLeft: 14,
    paddingRight: 8,
  },
  pwInputField: { flex: 1, minWidth: 0, fontSize: 14, color: COLORS.ink, paddingVertical: 10 },
  pwToggleBtn: {
    flexShrink: 0,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.sm,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  pwToggleTxt: { fontSize: 11.5, fontWeight: '700', color: COLORS.inkSecondary },

  strengthBox: { gap: 7 },
  strengthBarsRow: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  strengthBar: {
    flex: 1,
    height: 5,
    borderRadius: 3,
    backgroundColor: '#E2EBE6',
  },
  strengthLbl: { fontSize: 11.5, fontWeight: '800', marginLeft: 4 },
  rulesRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 6 },
  ruleChip: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  ruleChipMet: {
    backgroundColor: COLORS.foundationsSoft,
    borderColor: COLORS.foundationsBorder,
  },
  ruleChipTxt: { fontSize: 11, fontWeight: '600', color: COLORS.inkTertiary },
  ruleChipTxtMet: { color: COLORS.emeraldBtnEdge, fontWeight: '700' },
  matchHintTxt: { fontSize: 12, fontWeight: '700', marginTop: -4 },
  forgotBtn: { alignSelf: 'flex-end', paddingVertical: 2 },
  forgotTxt: { fontSize: 12.5, fontWeight: '700', color: COLORS.emeraldBtnEdge },

  errTxt: { fontSize: 12.5, lineHeight: 18, color: COLORS.abilities, fontWeight: '700' },
  okTxt: { fontSize: 12.5, lineHeight: 18, color: COLORS.emeraldBtnEdge, fontWeight: '700' },

  guestCloudLink: { alignItems: 'center', paddingVertical: 6 },
  guestCloudTxt: { fontSize: 13, fontWeight: '600', color: COLORS.inkTertiary },
  footer: {
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    backgroundColor: COLORS.canvas,
  },
});
