import React, { useEffect, useMemo, useState } from 'react';
import {
  KeyboardAvoidingView,
  Modal,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  useWindowDimensions,
  View,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { AmbientMintGlow } from '../components/BotanicalVisuals';
import { ALL_AVATARS, AvatarSvg, type AvatarId } from '../components/AvatarSvg';
import { AchievementBadgeSvg, StreakFlameSvg, type BadgeId } from '../components/BadgeSvg';
import { IconCheck, IconClose, IconCloud, IconMessage, IconPlus, IconRefresh, IconSearch, IconVolume } from '../components/Icons';
import { cyclePreferredVoice, getSelectedVoiceLabel, refreshEnglishVoices, speakText, tapHaptic } from '../core/adapters';
import { useI18n } from '../i18n/I18nContext';
import { useFriendsLocale } from '../i18n/social.localized';
import { ALL_SOURCE_LANGUAGES, LANGUAGE_TRACKS } from '../i18n/types';
import { LEGACY_BOT_IDS, type CloudSession, type MyProfile, type PeerProfile } from '../data/social';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface FriendsScreenProps {
  profile: MyProfile;
  peers: PeerProfile[];
  completedCount: number;
  cloudSession: CloudSession | null;
  cloudLeaderRows: Array<{ id: string; name: string; avatarId: AvatarId; xp: number }>;
  cloudStatus: 'offline' | 'syncing' | 'synced' | 'error';
  cloudError: string | null;
  cloudSearchPeers: PeerProfile[];
  onSaveProfile: (patch: MyProfile) => void;
  onRelationChange: (peerId: string, relation: PeerProfile['relation']) => void;
  onOpenChat: (peerId: string) => void;
  onOpenAuthGate: () => void;
  onReplayTour: () => void;
  onSyncNow: () => void;
  onSignOut: () => void;
  onSearchCloud: (query: string) => void;
}

export const FriendsScreen: React.FC<FriendsScreenProps> = ({
  profile,
  peers,
  completedCount,
  cloudSession,
  cloudLeaderRows,
  cloudStatus,
  cloudError,
  cloudSearchPeers,
  onSaveProfile,
  onRelationChange,
  onOpenChat,
  onOpenAuthGate,
  onReplayTour,
  onSyncNow,
  onSignOut,
  onSearchCloud,
}) => {
  const { width: winW } = useWindowDimensions();
  const insets = useSafeAreaInsets();
  const badgeW = Math.floor((winW - 72 - 20) / 3);
  const {
    sourceLang,
    showNativeHints,
    showTranslit,
    nativeTextStyle,
    setSourceLang,
    setShowNativeHints,
    setShowTranslit,
    t,
  } = useI18n();
  const loc = useFriendsLocale();
  const [query, setQuery] = useState('');
  const [voiceLabel, setVoiceLabel] = useState(() => getSelectedVoiceLabel());

  useEffect(() => {
    void refreshEnglishVoices().then(() => {
      setVoiceLabel(getSelectedVoiceLabel());
    });
  }, []);
  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftHandle, setDraftHandle] = useState(profile.handle);
  const [draftBio, setDraftBio] = useState(profile.bio);
  const [draftGoal, setDraftGoal] = useState(profile.dailyGoal);
  const [draftAvatar, setDraftAvatar] = useState<AvatarId>(profile.avatarId);

  const myXp = profile.xp ?? completedCount * 50;
  const myStreak = profile.streakDays ?? 1;

  const friends = useMemo(
    () => peers.filter((p) => p.relation === 'friend' && !LEGACY_BOT_IDS.has(p.id)),
    [peers]
  );
  const incoming = useMemo(
    () => peers.filter((p) => p.relation === 'incoming' && !LEGACY_BOT_IDS.has(p.id)),
    [peers]
  );
  const leaderboard = useMemo(() => {
    const map = new Map<string, { id: string; name: string; avatarId: AvatarId; xp: number; isMe: boolean }>();
    const meKey = cloudSession?.uid ?? 'me';
    map.set(meKey, { id: meKey, name: loc.youTagFmt(profile.displayName), avatarId: profile.avatarId, xp: myXp, isMe: true });
    for (const f of friends) {
      if (!map.has(f.id)) {
        map.set(f.id, { id: f.id, name: f.displayName, avatarId: f.avatarId, xp: f.xp ?? 200, isMe: false });
      }
    }
    for (const row of cloudLeaderRows) {
      if (!map.has(row.id)) {
        map.set(row.id, { ...row, isMe: row.id === cloudSession?.uid });
      }
    }
    return [...map.values()].sort((a, b) => b.xp - a.xp).slice(0, 8);
  }, [profile.displayName, profile.avatarId, myXp, friends, cloudLeaderRows, cloudSession?.uid, loc]);
  const maxXp = Math.max(100, leaderboard[0]?.xp ?? 100);

  const badges: Array<{ id: BadgeId; label: string; ok: boolean }> = [
    { id: 'first_step', label: loc.badgeLabels.first_step, ok: completedCount >= 1 },
    { id: 'chapter_ace', label: loc.badgeLabels.chapter_ace, ok: completedCount >= 8 },
    { id: 'social_circle', label: loc.badgeLabels.social_circle, ok: friends.length >= 2 },
    { id: 'chat_spark', label: loc.badgeLabels.chat_spark, ok: myXp >= 150 },
    { id: 'vocab_collector', label: loc.badgeLabels.vocab_collector, ok: myXp >= 500 },
    { id: 'daily_habit', label: loc.badgeLabels.daily_habit, ok: myStreak >= 3 },
  ];

  const discover = useMemo(() => {
    const q = query.trim().toLowerCase();
    const knownIds = new Set(peers.map((p) => p.id));
    const merged = [
      ...peers.filter((p) => p.relation === 'suggested' || p.relation === 'outgoing'),
      ...cloudSearchPeers.filter((p) => !knownIds.has(p.id)),
    ];
    return merged.filter(
      (p) =>
        !q ||
        p.displayName.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q) ||
        p.focus.toLowerCase().includes(q)
    );
  }, [peers, cloudSearchPeers, query]);

  const openEditor = () => {
    setDraftName(profile.displayName);
    setDraftHandle(profile.handle);
    setDraftBio(profile.bio);
    setDraftGoal(profile.dailyGoal);
    setDraftAvatar(profile.avatarId);
    setEditOpen(true);
  };

  return (
    <View style={styles.screen}>
      <AmbientMintGlow height={175} />
      <ScrollView style={styles.scrollFlex} contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[ui.card, { gap: 12 }]}>
          <View style={styles.row}>
            <AvatarSvg id={profile.avatarId} size={54} />
            <View style={{ flex: 1, minWidth: 0 }}>
              <Text style={styles.name}>{profile.displayName}</Text>
              <Text style={styles.handle}>{profile.handle}</Text>
            </View>
            <Pressable style={[ui.btnSecondary, ui.btnSmall]} onPress={openEditor}>
              <Text style={[ui.btnSecondaryText, { fontSize: 12.5 }]}>{loc.editBtn}</Text>
            </Pressable>
          </View>
          <Text style={ui.screenSub}>{profile.bio}</Text>
          <View style={styles.cloudBar}>
            <View style={styles.offlineBadge}>
              <IconCloud size={13} color={COLORS.foundations} />
              <Text style={styles.offlineText} numberOfLines={1} ellipsizeMode="middle">
                {cloudSession
                  ? cloudStatus === 'syncing'
                    ? loc.updatingStatus
                    : cloudSession.email || loc.signedInStatus
                  : loc.guestStatus}
              </Text>
            </View>
            <View style={{ flexDirection: 'row', gap: 6, flexShrink: 0 }}>
              {cloudSession ? (
                <>
                  <Pressable
                    style={[ui.btnSecondary, ui.btnSmall]}
                    onPress={() => {
                      tapHaptic('light');
                      onSyncNow();
                    }}
                  >
                    <IconRefresh size={13} color={COLORS.foundations} />
                  </Pressable>
                  <Pressable
                    style={[ui.btnSecondary, ui.btnSmall]}
                    onPress={() => {
                      tapHaptic('light');
                      onSignOut();
                    }}
                  >
                    <Text style={[ui.btnSecondaryText, { fontSize: 11.5 }]}>{loc.signOutBtn}</Text>
                  </Pressable>
                </>
              ) : (
                <Pressable
                  style={[ui.btnPrimary, ui.btnSmall]}
                  onPress={() => {
                    tapHaptic('light');
                    onOpenAuthGate();
                  }}
                >
                  <Text style={[ui.btnPrimaryText, { fontSize: 11.5 }]}>{loc.signInBtn}</Text>
                </Pressable>
              )}
            </View>
          </View>
          <View style={styles.cloudBar}>
            <View style={styles.offlineBadge}>
              <IconVolume size={13} color={COLORS.foundations} />
              <Text style={styles.offlineText} numberOfLines={1}>
                {t('voiceLabelPrefix')}: {voiceLabel}
              </Text>
            </View>
            <Pressable
              style={[ui.btnSecondary, ui.btnSmall]}
              onPress={() => {
                tapHaptic('light');
                cyclePreferredVoice().then((label) => {
                  setVoiceLabel(label);
                  speakText(loc.voiceSampleLine);
                });
              }}
            >
              <Text style={[ui.btnSecondaryText, { fontSize: 11.5 }]}>{t('switchVoice')}</Text>
            </Pressable>
          </View>
          {cloudError && <Text style={styles.errTxt}>{cloudError}</Text>}
          <View style={styles.statsRow}>
              <View style={styles.statBox}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                <StreakFlameSvg active={myStreak >= 1} size={17} />
                <Text style={styles.statVal}>{myStreak}d</Text>
              </View>
              <Text style={styles.statKey} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{loc.statDays}</Text>
            </View>
            {[
              [String(myXp), loc.statPoints],
              [String(completedCount), loc.statLessons],
              [String(friends.length), loc.statFriends],
            ].map(([v, k]) => (
              <View key={k} style={styles.statBox}>
                <Text style={styles.statVal}>{v}</Text>
                <Text style={styles.statKey} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.75}>{k}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Language Track & Bilingual Aids Card */}
        <View style={[ui.card, { gap: 10 }]}>
          <View style={{ gap: 2 }}>
            <Text style={[styles.sectionLabel, nativeTextStyle]}>{t('friendsTrackHeading')}</Text>
            <Text style={[ui.screenSub, nativeTextStyle]}>{t('friendsTrackSub')}</Text>
          </View>
          <View style={styles.langPillRow}>
            {ALL_SOURCE_LANGUAGES.map((code) => {
              const meta = LANGUAGE_TRACKS[code];
              const active = sourceLang === code;
              const isDirect = code === 'en';
              return (
                <Pressable
                  key={code}
                  onPress={() => {
                    setSourceLang(code);
                    speakText(meta.sampleNative, { lang: meta.bcp47 });
                  }}
                  style={[
                    styles.langTrackBtn,
                    isDirect && styles.langTrackBtnFull,
                    active && { borderColor: meta.accent, backgroundColor: meta.soft },
                  ]}
                >
                  <Text style={[styles.langTrackBadge, active && { color: meta.accent }]}>
                    {meta.badge}
                  </Text>
                  <Text
                    style={[styles.langTrackName, active && { color: meta.accent }]}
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

          {sourceLang !== 'en' ? (
            <View style={{ gap: 7, marginTop: 2 }}>
              <Pressable
                onPress={() => setShowNativeHints(!showNativeHints)}
                style={styles.toggleRow}
              >
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={[styles.toggleTitle, nativeTextStyle]}>{t('nativeHintsLabel')}</Text>
                  <Text style={[styles.peerSub, nativeTextStyle]}>{t('nativeHintsDesc')}</Text>
                </View>
                <View style={[styles.togglePill, showNativeHints && styles.togglePillOn]}>
                  <Text style={[styles.togglePillTxt, showNativeHints && { color: '#FFFFFF' }]}>
                    {showNativeHints ? loc.toggleOn : loc.toggleOff}
                  </Text>
                </View>
              </Pressable>

              {LANGUAGE_TRACKS[sourceLang]?.supportsTranslit ? (
                <Pressable
                  onPress={() => setShowTranslit(!showTranslit)}
                  style={styles.toggleRow}
                >
                  <View style={{ flex: 1, minWidth: 0 }}>
                    <Text style={[styles.toggleTitle, nativeTextStyle]}>
                      {sourceLang === 'zh'
                        ? t('zhTranslitLabel')
                        : sourceLang === 'ar'
                        ? t('arTranslitLabel')
                        : t('hindiTranslitLabel')}
                    </Text>
                    <Text style={[styles.peerSub, nativeTextStyle]}>
                      {sourceLang === 'zh'
                        ? t('zhTranslitDesc')
                        : sourceLang === 'ar'
                        ? t('arTranslitDesc')
                        : t('hindiTranslitDesc')}
                    </Text>
                  </View>
                  <View style={[styles.togglePill, showTranslit && styles.togglePillOn]}>
                    <Text style={[styles.togglePillTxt, showTranslit && { color: '#FFFFFF' }]}>
                      {showTranslit ? loc.toggleOn : loc.toggleOff}
                    </Text>
                  </View>
                </Pressable>
              ) : null}
            </View>
          ) : null}
        </View>

        {/* Earned SVG Badges */}
        <View style={[ui.card, { gap: 10 }]}>
          <Text style={styles.sectionLabel}>{loc.badgesHeading}</Text>
          <View style={styles.badgeGrid}>
            {badges.map((b) => (
              <View key={b.id} style={[styles.badgeItem, { width: badgeW }]}>
                <AchievementBadgeSvg id={b.id} unlocked={b.ok} size={46} />
                <Text style={[styles.badgeLbl, !b.ok && { opacity: 0.5 }]} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.82}>
                  {b.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Study Circle Leaderboard */}
        <View style={[ui.card, { gap: 9 }]}>
          <Text style={styles.sectionLabel}>{loc.topLearnersHeading}</Text>
          {leaderboard.map((row, idx) => (
            <View key={row.id} style={[styles.lbRow, row.isMe && styles.lbMe]}>
              <Text style={styles.lbRank}>#{idx + 1}</Text>
              <AvatarSvg id={row.avatarId} size={34} />
              <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                  <Text style={[styles.peerName, { flex: 1, flexShrink: 1 }]} numberOfLines={1}>{row.name}</Text>
                  <Text style={[styles.lbXp, { flexShrink: 0 }]}>{row.xp} XP</Text>
                </View>
                <View style={styles.lbTrack}>
                  <View
                    style={[
                      styles.lbFill,
                      {
                        width: `${Math.max(8, Math.round((row.xp / maxXp) * 100))}%`,
                        backgroundColor: row.isMe ? COLORS.foundations : COLORS.town,
                      },
                    ]}
                  />
                </View>
              </View>
            </View>
          ))}
        </View>

        {incoming.length > 0 && (
          <View style={{ gap: 8 }}>
            <Text style={styles.sectionLabel}>{loc.requestsHeadingFmt(incoming.length)}</Text>
            {incoming.map((p) => (
              <View key={p.id} style={styles.peerRow}>
                <AvatarSvg id={p.avatarId} size={42} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.peerName}>{p.displayName}</Text>
                  <Text style={styles.peerSub} numberOfLines={2}>{p.focus}</Text>
                </View>
                <View style={styles.peerBtns}>
                  <Pressable
                    style={[ui.btnPrimary, ui.btnSmall, { paddingHorizontal: 10 }]}
                    onPress={() => {
                      tapHaptic('success');
                      onRelationChange(p.id, 'friend');
                    }}
                  >
                    <IconCheck size={14} color={COLORS.inkInverse} />
                  </Pressable>
                  <Pressable
                    style={[ui.btnSecondary, ui.btnSmall, { paddingHorizontal: 10 }]}
                    onPress={() => {
                      tapHaptic('light');
                      onRelationChange(p.id, 'suggested');
                    }}
                  >
                    <IconClose size={14} color={COLORS.ink} />
                  </Pressable>
                </View>
              </View>
            ))}
          </View>
        )}

        <View style={{ gap: 8 }}>
          <Text style={styles.sectionLabel}>{loc.friendsHeadingFmt(friends.length)}</Text>
          {friends.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.peerName}>{loc.noFriendsTitle}</Text>
              <Text style={styles.peerSub}>{loc.noFriendsSub}</Text>
            </View>
          ) : (
            friends.map((p) => (
              <View key={p.id} style={styles.peerRow}>
                <AvatarSvg id={p.avatarId} size={42} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.peerName}>
                    {p.displayName}{' '}
                    <Text style={styles.unitPill}>{p.handle} · U{p.unitCode}</Text>
                  </Text>
                  <Text style={styles.peerSub} numberOfLines={2}>
                    {p.focus}
                  </Text>
                </View>
                <Pressable
                  style={[ui.btnSecondary, ui.btnSmall]}
                  onPress={() => {
                    tapHaptic('light');
                    onOpenChat(p.id);
                  }}
                >
                  <IconMessage size={14} color={COLORS.ink} />
                  <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{t('chatBtn')}</Text>
                </Pressable>
              </View>
            ))
          )}
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.sectionLabel}>{loc.addFriendsHeadingFmt(discover.length)}</Text>
          <View style={styles.searchWrap}>
            <IconSearch size={15} color={COLORS.inkTertiary} />
            <TextInput
              style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
              placeholder={loc.searchPlaceholder}
              placeholderTextColor={COLORS.inkMuted}
              value={query}
              onChangeText={(txt) => {
                setQuery(txt);
                if (cloudSession?.edgeUrl) onSearchCloud(txt);
              }}
            />
            {cloudSession?.edgeUrl ? (
              <Pressable
                style={[ui.btnSecondary, ui.btnSmall, { minHeight: 30, paddingHorizontal: 9, paddingVertical: 4 }]}
                onPress={() => {
                  tapHaptic('light');
                  onSearchCloud(query);
                }}
              >
                <Text style={[ui.btnSecondaryText, { fontSize: 11.5 }]}>{loc.refreshBtn}</Text>
              </Pressable>
            ) : null}
          </View>
          {discover.length === 0 ? (
            <View style={styles.emptyCard}>
              <Text style={styles.peerSub}>
                {cloudSession?.edgeUrl ? loc.noCloudLearners : loc.signInToDiscover}
              </Text>
            </View>
          ) : (
            discover.map((p) => (
              <View key={p.id} style={styles.peerRow}>
                <AvatarSvg id={p.avatarId} size={42} />
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.peerName}>
                    {p.displayName} <Text style={styles.unitPill}>{p.handle}</Text>
                  </Text>
                  <Text style={styles.peerSub} numberOfLines={2}>{p.focus}</Text>
                </View>
                {p.relation === 'outgoing' ? (
                  <View style={ui.badge}>
                    <Text style={ui.badgeText}>{loc.requestedBadge}</Text>
                  </View>
                ) : (
                  <Pressable
                    style={[ui.btnPrimary, ui.btnSmall]}
                    onPress={() => {
                      tapHaptic('light');
                      onRelationChange(p.id, 'outgoing');
                    }}
                  >
                    <IconPlus size={12} color={COLORS.inkInverse} />
                    <Text style={[ui.btnPrimaryText, { fontSize: 12 }]}>{loc.addBtn}</Text>
                  </Pressable>
                )}
              </View>
            ))
          )}
        </View>

        <Pressable
          style={[ui.btnSecondary, ui.btnSmall, { alignSelf: 'center', marginTop: 4 }]}
          onPress={() => {
            tapHaptic('light');
            onReplayTour();
          }}
        >
          <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{loc.viewWelcomeGuideBtn}</Text>
        </Pressable>
      </ScrollView>

      <Modal visible={editOpen} transparent animationType="slide" onRequestClose={() => setEditOpen(false)}>
        <KeyboardAvoidingView
          behavior={Platform.OS === 'ios' ? 'padding' : 'padding'}
          style={styles.modalBackdrop}
        >
          <Pressable style={{ flex: 1 }} onPress={() => setEditOpen(false)} />
          <View style={[styles.sheet, { paddingBottom: Math.max(24, insets.bottom + 12) }]}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHead}>
              <Text style={[styles.name, { flex: 1, flexShrink: 1 }]}>{loc.editProfileTitle}</Text>
              <Pressable onPress={() => setEditOpen(false)} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <ScrollView
              showsVerticalScrollIndicator={false}
              keyboardShouldPersistTaps="handled"
              contentContainerStyle={{ gap: 12, paddingBottom: 4 }}
            >
              <View style={styles.avatarRow}>
                {ALL_AVATARS.map((id) => (
                  <Pressable
                    key={id}
                    style={[styles.avatarOpt, draftAvatar === id && styles.avatarOptActive]}
                    onPress={() => setDraftAvatar(id)}
                  >
                    <AvatarSvg id={id} size={36} />
                  </Pressable>
                ))}
              </View>
              <TextInput style={ui.input} value={draftName} onChangeText={setDraftName} placeholder={loc.displayNamePlaceholder} />
              <TextInput style={ui.input} value={draftHandle} onChangeText={setDraftHandle} placeholder={loc.handlePlaceholder} />
              <TextInput style={ui.input} value={draftBio} onChangeText={setDraftBio} placeholder={loc.shortBioPlaceholder} />
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
                {[1, 3, 5].map((g) => (
                  <Pressable
                    key={g}
                    style={[
                      g === draftGoal ? ui.btnPrimary : ui.btnSecondary,
                      ui.btnSmall,
                      { flex: 1, minWidth: 82 },
                    ]}
                    onPress={() => setDraftGoal(g)}
                  >
                    <Text style={g === draftGoal ? ui.btnPrimaryText : ui.btnSecondaryText}>
                      {loc.perDayFmt(g)}
                    </Text>
                  </Pressable>
                ))}
              </View>
              <Pressable
                style={ui.btnPrimary}
                onPress={() => {
                  tapHaptic('success');
                  onSaveProfile({
                    ...profile,
                    displayName: draftName.trim() || loc.defaultLearnerFallback,
                    handle: draftHandle.trim().startsWith('@')
                      ? draftHandle.trim().toLowerCase()
                      : `@${draftHandle.trim().toLowerCase()}`,
                    bio: draftBio.trim(),
                    dailyGoal: draftGoal,
                    avatarId: draftAvatar,
                  });
                  setEditOpen(false);
                }}
              >
                <Text style={ui.btnPrimaryText}>{loc.saveProfileBtn}</Text>
              </Pressable>
            </ScrollView>
          </View>
        </KeyboardAvoidingView>
      </Modal>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  scrollFlex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 14, paddingBottom: 32, gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  handle: { fontSize: 12.5, color: COLORS.inkTertiary },
  cloudBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  offlineBadge: { flexShrink: 1, maxWidth: '100%', flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADIUS.pill, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  offlineText: { flexShrink: 1, fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  errTxt: { fontSize: 12, color: COLORS.abilities, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: { flex: 1, minWidth: 0, paddingVertical: 9, paddingHorizontal: 4, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center' },
  statVal: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  statKey: { fontSize: 10.5, color: COLORS.inkTertiary, textAlign: 'center' },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.7, color: COLORS.inkMuted },
  peerRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  peerName: { fontSize: 14.5, fontWeight: '600', color: COLORS.ink },
  unitPill: { fontSize: 11, fontWeight: '700', color: COLORS.foundations },
  peerSub: { fontSize: 12, lineHeight: 18, color: COLORS.inkSecondary },
  emptyCard: { padding: 14, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, gap: 4 },
  peerBtns: { flexDirection: 'row', gap: 6 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, minHeight: 42, paddingHorizontal: 12, paddingVertical: 4, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,23,20,0.36)', justifyContent: 'flex-end' },
  sheet: { maxHeight: '88%', backgroundColor: COLORS.elevated, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18, paddingBottom: 28, gap: 12 },
  sheetHandle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  avatarRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  avatarOpt: { borderRadius: 14, borderWidth: 2, borderColor: 'transparent', padding: 2 },
  avatarOptActive: { borderColor: COLORS.ink },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badgeItem: { alignItems: 'center', gap: 5, paddingVertical: 6 },
  langPillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  langTrackBtn: {
    width: '48.5%',
    minWidth: 0,
    paddingVertical: 9,
    paddingHorizontal: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    gap: 2,
  },
  langTrackBtnFull: {
    width: '100%',
  },
  langTrackBadge: { fontSize: 10.5, fontWeight: '800', color: COLORS.inkTertiary },
  langTrackName: { fontSize: 13, fontWeight: '800', color: COLORS.ink },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  toggleTitle: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  togglePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.muted,
  },
  togglePillOn: { backgroundColor: COLORS.foundations },
  togglePillTxt: { fontSize: 11, fontWeight: '800', color: COLORS.inkSecondary },
  badgeLbl: { fontSize: 10.5, fontWeight: '700', color: COLORS.ink },
  lbRow: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  lbMe: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  lbRank: { width: 24, fontSize: 12.5, fontWeight: '800', color: COLORS.inkSecondary, textAlign: 'center' },
  lbXp: { fontSize: 12, fontWeight: '800', color: COLORS.foundations },
  lbTrack: { height: 5, borderRadius: 99, backgroundColor: COLORS.muted, overflow: 'hidden' },
  lbFill: { height: '100%', borderRadius: 99 },
});
