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
import {
  IconCheck,
  IconClose,
  IconCloud,
  IconMedal,
  IconMessage,
  IconPlus,
  IconRefresh,
  IconSearch,
  IconUsers,
  IconVolume,
} from '../components/Icons';
import {
  cyclePreferredVoice,
  getSelectedVoiceLabel,
  refreshEnglishVoices,
  speakText,
  tapHaptic,
} from '../core/adapters';
import { useI18n } from '../i18n/I18nContext';
import { useFriendsLocale } from '../i18n/social.localized';
import { ALL_SOURCE_LANGUAGES, LANGUAGE_TRACKS, type SourceLanguage } from '../i18n/types';
import { LEGACY_BOT_IDS, type CloudSession, type MyProfile, type PeerProfile } from '../data/social';
import { COLORS, FONTS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

export type FriendsSection = 'friends' | 'ranks' | 'account';

interface FriendsUiExt {
  tabFriends: string;
  tabRanks: string;
  tabAccount: string;
  acceptBtn: string;
  guestBannerTitle: string;
  guestBannerSub: string;
  onlineTag: string;
  friendsCountFmt: (count: number) => string;
  rankHeroKicker: string;
  yourRankFmt: (rank: number) => string;
  leagueBronze: string;
  leagueSilver: string;
  leagueGold: string;
  badgesProgressFmt: (earned: number, total: number) => string;
  voiceHeading: string;
  dailyGoalLabel: string;
  discoverLead: string;
}

const FRIENDS_UI_EXT: Record<SourceLanguage, FriendsUiExt> = {
  en: {
    tabFriends: 'Friends',
    tabRanks: 'Rank',
    tabAccount: 'Profile',
    acceptBtn: 'Accept',
    guestBannerTitle: 'Connect with English learners',
    guestBannerSub: 'Sign in to add friends, sync progress, and chat 1-on-1.',
    onlineTag: 'Online',
    friendsCountFmt: (n) => `${n} ${n === 1 ? 'friend' : 'friends'} connected`,
    rankHeroKicker: 'YOUR STUDY STANDING',
    yourRankFmt: (r) => `Rank #${r}`,
    leagueBronze: 'Bronze League',
    leagueSilver: 'Silver League',
    leagueGold: 'Gold League',
    badgesProgressFmt: (e, t) => `${e} / ${t} earned`,
    voiceHeading: 'SPEECH VOICE',
    dailyGoalLabel: 'Daily Goal',
    discoverLead: 'Find people learning English',
  },
  hi: {
    tabFriends: 'मित्र',
    tabRanks: 'रैंक',
    tabAccount: 'प्रोफ़ाइल',
    acceptBtn: 'स्वीकार करें',
    guestBannerTitle: 'अन्य शिक्षार्थियों से जुड़ें',
    guestBannerSub: 'मित्र जोड़ने, प्रगति सहेजने और 1-ऑन-1 चैट करने के लिए साइन इन करें।',
    onlineTag: 'ऑनलाइन',
    friendsCountFmt: (n) => `${n} मित्र जुड़े हैं`,
    rankHeroKicker: 'आपकी अध्ययन स्थिति',
    yourRankFmt: (r) => `रैंक #${r}`,
    leagueBronze: 'ब्रॉन्ज़ लीग',
    leagueSilver: 'सिल्वर लीग',
    leagueGold: 'गोल्ड लीग',
    badgesProgressFmt: (e, t) => `${e} / ${t} अर्जित`,
    voiceHeading: 'अंग्रेज़ी आवाज़',
    dailyGoalLabel: 'दैनिक लक्ष्य',
    discoverLead: 'अंग्रेज़ी सीखने वाले साथी खोजें',
  },
  de: {
    tabFriends: 'Freunde',
    tabRanks: 'Rang',
    tabAccount: 'Profil',
    acceptBtn: 'Annehmen',
    guestBannerTitle: 'Mit Lernpartnern vernetzen',
    guestBannerSub: 'Melde dich an, um Freunde zu finden, Fortschritte zu sichern und 1-zu-1 zu chatten.',
    onlineTag: 'Online',
    friendsCountFmt: (n) => `${n} ${n === 1 ? 'Freund' : 'Freunde'} verbunden`,
    rankHeroKicker: 'DEIN LERNSTAND',
    yourRankFmt: (r) => `Platz #${r}`,
    leagueBronze: 'Bronze-Liga',
    leagueSilver: 'Silber-Liga',
    leagueGold: 'Gold-Liga',
    badgesProgressFmt: (e, t) => `${e} / ${t} erreicht`,
    voiceHeading: 'AUSSPRACHE-STIMME',
    dailyGoalLabel: 'Tagesziel',
    discoverLead: 'Englisch-Lernende finden',
  },
  es: {
    tabFriends: 'Amigos',
    tabRanks: 'Ranking',
    tabAccount: 'Perfil',
    acceptBtn: 'Aceptar',
    guestBannerTitle: 'Conecta con otros estudiantes',
    guestBannerSub: 'Inicia sesión para agregar amigos, guardar tu avance y chatear 1 a 1.',
    onlineTag: 'En línea',
    friendsCountFmt: (n) => `${n} ${n === 1 ? 'amigo conectado' : 'amigos conectados'}`,
    rankHeroKicker: 'TU PROGRESO ACTUAL',
    yourRankFmt: (r) => `Puesto #${r}`,
    leagueBronze: 'Liga Bronce',
    leagueSilver: 'Liga Plata',
    leagueGold: 'Liga Oro',
    badgesProgressFmt: (e, t) => `${e} / ${t} logradas`,
    voiceHeading: 'VOZ DE PRÁCTICA',
    dailyGoalLabel: 'Meta diaria',
    discoverLead: 'Busca personas que practican inglés',
  },
  ar: {
    tabFriends: 'الأصدقاء',
    tabRanks: 'الترتيب',
    tabAccount: 'حسابي',
    acceptBtn: 'قبول',
    guestBannerTitle: 'تواصل مع متعلمي الإنجليزية',
    guestBannerSub: 'سجّل الدخول لإضافة أصدقاء وحفظ تقدمك والدردشة فردياً.',
    onlineTag: 'متصل',
    friendsCountFmt: (n) => `${n} أصدقاء متصلون`,
    rankHeroKicker: 'مستواك الدراسي',
    yourRankFmt: (r) => `المركز #${r}`,
    leagueBronze: 'الدوري البرونزي',
    leagueSilver: 'الدوري الفضي',
    leagueGold: 'الدوري الذهبي',
    badgesProgressFmt: (e, t) => `مكتسب ${e} / ${t}`,
    voiceHeading: 'صوت النطق',
    dailyGoalLabel: 'الهدف اليومي',
    discoverLead: 'ابحث عن شركاء لتعلم الإنجليزية',
  },
  fr: {
    tabFriends: 'Amis',
    tabRanks: 'Classement',
    tabAccount: 'Profil',
    acceptBtn: 'Accepter',
    guestBannerTitle: 'Rejoindre la communauté',
    guestBannerSub: 'Connecte-toi pour ajouter des amis, sauvegarder tes progrès et discuter.',
    onlineTag: 'En ligne',
    friendsCountFmt: (n) => `${n} ${n <= 1 ? 'ami connecté' : 'amis connectés'}`,
    rankHeroKicker: 'TON CLASSEMENT',
    yourRankFmt: (r) => `Rang #${r}`,
    leagueBronze: 'Ligue Bronze',
    leagueSilver: 'Ligue Argent',
    leagueGold: 'Ligue Or',
    badgesProgressFmt: (e, t) => `${e} / ${t} obtenus`,
    voiceHeading: 'VOIX D’ÉCOUTE',
    dailyGoalLabel: 'Objectif du jour',
    discoverLead: 'Trouver des apprenants d’anglais',
  },
  zh: {
    tabFriends: '好友',
    tabRanks: '排行',
    tabAccount: '我的',
    acceptBtn: '接受',
    guestBannerTitle: '连接英语学习伙伴',
    guestBannerSub: '登录后可添加好友、同步学习进度并开展一对一英语对话。',
    onlineTag: '在线',
    friendsCountFmt: (n) => `已连接 ${n} 位好友`,
    rankHeroKicker: '学习排位与徽章',
    yourRankFmt: (r) => `第 #${r} 名`,
    leagueBronze: '青铜联赛',
    leagueSilver: '白银联赛',
    leagueGold: '黄金联赛',
    badgesProgressFmt: (e, t) => `已获得 ${e} / ${t} 枚`,
    voiceHeading: '英语朗读音色',
    dailyGoalLabel: '每日目标',
    discoverLead: '发现正在学英语的伙伴',
  },
};

interface FriendsScreenProps {
  profile: MyProfile;
  peers: PeerProfile[];
  completedCount: number;
  cloudSession: CloudSession | null;
  cloudLeaderRows: { id: string; name: string; avatarId: AvatarId; xp: number }[];
  cloudStatus: 'offline' | 'syncing' | 'synced' | 'error';
  cloudError: string | null;
  cloudSearchPeers: PeerProfile[];
  activeSection?: FriendsSection;
  onChangeSection?: (next: FriendsSection) => void;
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
  activeSection,
  onChangeSection,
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
  const ext = useMemo(
    () => (showNativeHints || sourceLang === 'en' ? FRIENDS_UI_EXT[sourceLang] ?? FRIENDS_UI_EXT.en : FRIENDS_UI_EXT.en),
    [sourceLang, showNativeHints]
  );

  const [localSection, setLocalSection] = useState<FriendsSection>('friends');
  const section = activeSection ?? localSection;
  const setSection = (next: FriendsSection) => {
    tapHaptic('light');
    if (onChangeSection) onChangeSection(next);
    else setLocalSection(next);
  };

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
    map.set(meKey, {
      id: meKey,
      name: loc.youTagFmt(profile.displayName),
      avatarId: profile.avatarId,
      xp: myXp,
      isMe: true,
    });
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

  const myRank = Math.max(1, leaderboard.findIndex((r) => r.isMe) + 1);
  const maxXp = Math.max(100, leaderboard[0]?.xp ?? 100);
  const leagueLabel =
    myXp >= 600 ? ext.leagueGold : myXp >= 250 ? ext.leagueSilver : ext.leagueBronze;

  const badges: { id: BadgeId; label: string; ok: boolean }[] = [
    { id: 'first_step', label: loc.badgeLabels.first_step, ok: completedCount >= 1 },
    { id: 'chapter_ace', label: loc.badgeLabels.chapter_ace, ok: completedCount >= 8 },
    { id: 'social_circle', label: loc.badgeLabels.social_circle, ok: friends.length >= 2 },
    { id: 'chat_spark', label: loc.badgeLabels.chat_spark, ok: myXp >= 150 },
    { id: 'vocab_collector', label: loc.badgeLabels.vocab_collector, ok: myXp >= 500 },
    { id: 'daily_habit', label: loc.badgeLabels.daily_habit, ok: myStreak >= 3 },
  ];
  const earnedBadgesCount = badges.filter((b) => b.ok).length;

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
    tapHaptic('light');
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

      {/* Crisp Segmented Switcher separating Social / Rank / Settings */}
      <View style={styles.segWrap}>
        <View style={styles.segBar}>
          <Pressable
            onPress={() => setSection('friends')}
            style={[styles.segBtn, section === 'friends' && styles.segBtnActive]}
          >
            <IconUsers size={15} color={section === 'friends' ? COLORS.foundations : COLORS.inkSecondary} />
            <Text
              style={[styles.segLabel, section === 'friends' && styles.segLabelActive, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {ext.tabFriends}
            </Text>
            {incoming.length > 0 ? (
              <View style={styles.segCountBadge}>
                <Text style={styles.segCountTxt}>{incoming.length}</Text>
              </View>
            ) : null}
          </Pressable>

          <Pressable
            onPress={() => setSection('ranks')}
            style={[styles.segBtn, section === 'ranks' && styles.segBtnActive]}
          >
            <IconMedal size={15} color={section === 'ranks' ? COLORS.foundations : COLORS.inkSecondary} />
            <Text
              style={[styles.segLabel, section === 'ranks' && styles.segLabelActive, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {ext.tabRanks}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setSection('account')}
            style={[styles.segBtn, section === 'account' && styles.segBtnActive]}
          >
            <AvatarSvg id={profile.avatarId} size={18} />
            <Text
              style={[styles.segLabel, section === 'account' && styles.segLabelActive, nativeTextStyle]}
              numberOfLines={1}
              adjustsFontSizeToFit
              minimumFontScale={0.8}
            >
              {ext.tabAccount}
            </Text>
          </Pressable>
        </View>
      </View>

      <ScrollView
        style={styles.scrollFlex}
        contentContainerStyle={styles.scroll}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {cloudError ? (
          <View style={styles.errorBanner}>
            <Text style={styles.errTxt}>{cloudError}</Text>
          </View>
        ) : null}

        {/* ============================================================
            SECTION 1: FRIENDS, REQUESTS & DISCOVER PEOPLE
            ============================================================ */}
        {section === 'friends' ? (
          <View style={{ gap: 18 }}>
            {/* Compact Social Status Strip */}
            {!cloudSession ? (
              <View style={styles.connectBanner}>
                <View style={styles.connectIconWrap}>
                  <IconCloud size={18} color={COLORS.foundations} />
                </View>
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <Text style={[styles.bannerTitle, nativeTextStyle]}>{ext.guestBannerTitle}</Text>
                  <Text style={[styles.peerSub, nativeTextStyle]}>{ext.guestBannerSub}</Text>
                </View>
                <Pressable
                  style={[ui.btnPrimary, ui.btnSmall]}
                  onPress={() => {
                    tapHaptic('light');
                    onOpenAuthGate();
                  }}
                >
                  <Text style={[ui.btnPrimaryText, { fontSize: 12 }]}>{loc.signInBtn}</Text>
                </Pressable>
              </View>
            ) : (
              <View style={styles.statusStrip}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                  <View style={styles.onlinePulseDot} />
                  <Text style={[styles.statusSummaryTxt, nativeTextStyle]} numberOfLines={1}>
                    {ext.friendsCountFmt(friends.length)}
                  </Text>
                </View>
                <Pressable
                  style={styles.syncChipBtn}
                  onPress={() => {
                    tapHaptic('light');
                    onSyncNow();
                  }}
                >
                  <IconRefresh size={13} color={COLORS.foundations} />
                  <Text style={styles.syncChipTxt}>
                    {cloudStatus === 'syncing' ? loc.updatingStatus : loc.refreshBtn}
                  </Text>
                </Pressable>
              </View>
            )}

            {/* Incoming Friend Requests */}
            {incoming.length > 0 ? (
              <View style={{ gap: 10 }}>
                <Text style={styles.sectionLabel}>{loc.requestsHeadingFmt(incoming.length)}</Text>
                {incoming.map((p) => (
                  <View key={p.id} style={styles.requestCard}>
                    <View style={styles.row}>
                      <AvatarSvg id={p.avatarId} size={46} />
                      <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                        <Text style={styles.peerName} numberOfLines={1}>{p.displayName}</Text>
                        <Text style={styles.handleLine} numberOfLines={1}>{p.handle} · U{p.unitCode}</Text>
                        <Text style={styles.peerSub} numberOfLines={2}>{p.focus}</Text>
                      </View>
                    </View>
                    <View style={styles.reqActionRow}>
                      <Pressable
                        style={[ui.btnPrimary, ui.btnSmall, { flex: 1 }]}
                        onPress={() => {
                          tapHaptic('success');
                          onRelationChange(p.id, 'friend');
                        }}
                      >
                        <IconCheck size={14} color={COLORS.inkInverse} />
                        <Text style={[ui.btnPrimaryText, { fontSize: 12.5 }]}>{ext.acceptBtn}</Text>
                      </Pressable>
                      <Pressable
                        style={[ui.btnSecondary, ui.btnSmall, { paddingHorizontal: 14 }]}
                        onPress={() => {
                          tapHaptic('light');
                          onRelationChange(p.id, 'suggested');
                        }}
                      >
                        <IconClose size={14} color={COLORS.inkSecondary} />
                      </Pressable>
                    </View>
                  </View>
                ))}
              </View>
            ) : null}

            {/* Connected Friends */}
            <View style={{ gap: 10 }}>
              <Text style={styles.sectionLabel}>{loc.friendsHeadingFmt(friends.length)}</Text>
              {friends.length === 0 ? (
                <View style={styles.emptyCard}>
                  <Text style={styles.emptyTitle}>{loc.noFriendsTitle}</Text>
                  <Text style={styles.peerSub}>{loc.noFriendsSub}</Text>
                </View>
              ) : (
                friends.map((p) => (
                  <View key={p.id} style={styles.peerRow}>
                    <View style={{ position: 'relative' }}>
                      <AvatarSvg id={p.avatarId} size={46} />
                      {p.isCloud ? <View style={styles.avatarOnlineDot} /> : null}
                    </View>
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={styles.peerName} numberOfLines={1}>{p.displayName}</Text>
                      <Text style={styles.handleLine} numberOfLines={1}>
                        {p.handle} · U{p.unitCode}
                        {p.isCloud ? ` · ${ext.onlineTag}` : ''}
                      </Text>
                      {p.focus ? (
                        <Text style={styles.peerSub} numberOfLines={1}>{p.focus}</Text>
                      ) : null}
                    </View>
                    <Pressable
                      style={[ui.btnSecondary, ui.btnSmall]}
                      onPress={() => {
                        tapHaptic('light');
                        onOpenChat(p.id);
                      }}
                    >
                      <IconMessage size={14} color={COLORS.foundations} />
                      <Text style={[ui.btnSecondaryText, { fontSize: 12.5, color: COLORS.foundations }]}>
                        {t('chatBtn')}
                      </Text>
                    </Pressable>
                  </View>
                ))
              )}
            </View>

            {/* Discover & Search Learners */}
            <View style={{ gap: 10 }}>
              <View style={styles.sectionHeadRow}>
                <Text style={styles.sectionLabel}>{loc.addFriendsHeadingFmt(discover.length)}</Text>
                {cloudSession?.edgeUrl ? (
                  <Pressable
                    onPress={() => {
                      tapHaptic('light');
                      onSearchCloud(query);
                    }}
                    hitSlop={8}
                  >
                    <Text style={styles.linkTxt}>{loc.refreshBtn}</Text>
                  </Pressable>
                ) : null}
              </View>

              <View style={styles.searchWrap}>
                <IconSearch size={16} color={COLORS.inkTertiary} />
                <TextInput
                  style={styles.searchInput}
                  placeholder={loc.searchPlaceholder}
                  placeholderTextColor={COLORS.inkMuted}
                  value={query}
                  onChangeText={(txt) => {
                    setQuery(txt);
                    if (cloudSession?.edgeUrl) onSearchCloud(txt);
                  }}
                />
                {query.length > 0 ? (
                  <Pressable onPress={() => setQuery('')} hitSlop={8}>
                    <IconClose size={15} color={COLORS.inkMuted} />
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
                    <AvatarSvg id={p.avatarId} size={44} />
                    <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                      <Text style={styles.peerName} numberOfLines={1}>{p.displayName}</Text>
                      <Text style={styles.handleLine} numberOfLines={1}>{p.handle}</Text>
                      {p.focus ? <Text style={styles.peerSub} numberOfLines={1}>{p.focus}</Text> : null}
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
                        <Text style={[ui.btnPrimaryText, { fontSize: 12.5 }]}>{loc.addBtn}</Text>
                      </Pressable>
                    )}
                  </View>
                ))
              )}
            </View>
          </View>
        ) : null}

        {/* ============================================================
            SECTION 2: RANK, LEADERBOARD & BADGES
            ============================================================ */}
        {section === 'ranks' ? (
          <View style={{ gap: 18 }}>
            <View style={[ui.card, { gap: 14 }]}>
              <View style={styles.rowBetween}>
                <Text style={[ui.kicker, { color: COLORS.foundations }]}>{ext.rankHeroKicker}</Text>
                <View style={styles.leaguePill}>
                  <Text style={styles.leaguePillTxt}>{leagueLabel}</Text>
                </View>
              </View>

              <View style={styles.statsRow}>
                <View style={styles.statBox}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                    <StreakFlameSvg active={myStreak >= 1} size={18} />
                    <Text style={styles.statVal}>{myStreak}d</Text>
                  </View>
                  <Text style={styles.statKey} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.78}>
                    {loc.statDays}
                  </Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{myXp}</Text>
                  <Text style={styles.statKey} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.78}>
                    {loc.statPoints}
                  </Text>
                </View>
                <View style={styles.statBox}>
                  <Text style={styles.statVal}>{completedCount}</Text>
                  <Text style={styles.statKey} numberOfLines={1} adjustsFontSizeToFit minimumFontScale={0.78}>
                    {loc.statLessons}
                  </Text>
                </View>
              </View>
            </View>

            {/* Study Circle Leaderboard */}
            <View style={[ui.card, { gap: 11 }]}>
              <View style={styles.rowBetween}>
                <Text style={styles.sectionLabel}>{loc.topLearnersHeading}</Text>
                <View style={styles.rankChip}>
                  <Text style={styles.rankChipTxt}>{ext.yourRankFmt(myRank)}</Text>
                </View>
              </View>

              {leaderboard.map((row, idx) => {
                const medalBg =
                  idx === 0
                    ? '#FEF3C7'
                    : idx === 1
                    ? '#F1F5F9'
                    : idx === 2
                    ? '#FFEDD5'
                    : COLORS.canvas;
                const medalFg =
                  idx === 0
                    ? '#B45309'
                    : idx === 1
                    ? '#475569'
                    : idx === 2
                    ? '#C2410C'
                    : COLORS.inkSecondary;

                return (
                  <View key={row.id} style={[styles.lbRow, row.isMe && styles.lbMe]}>
                    <View style={[styles.lbRankPill, { backgroundColor: medalBg }]}>
                      <Text style={[styles.lbRank, { color: medalFg }]}>#{idx + 1}</Text>
                    </View>
                    <AvatarSvg id={row.avatarId} size={36} />
                    <View style={{ flex: 1, minWidth: 0, gap: 5 }}>
                      <View style={styles.rowBetween}>
                        <Text style={[styles.peerName, { flex: 1, flexShrink: 1 }]} numberOfLines={1}>
                          {row.name}
                        </Text>
                        <Text style={styles.lbXp}>{row.xp} XP</Text>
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
                );
              })}
            </View>

            {/* Earned Achievement Badges */}
            <View style={[ui.card, { gap: 12 }]}>
              <View style={styles.rowBetween}>
                <Text style={styles.sectionLabel}>{loc.badgesHeading}</Text>
                <View style={ui.badge}>
                  <Text style={ui.badgeText}>{ext.badgesProgressFmt(earnedBadgesCount, badges.length)}</Text>
                </View>
              </View>
              <View style={styles.badgeGrid}>
                {badges.map((b) => (
                  <View key={b.id} style={[styles.badgeItem, { width: badgeW }]}>
                    <AchievementBadgeSvg id={b.id} unlocked={b.ok} size={50} />
                    <Text
                      style={[styles.badgeLbl, !b.ok && { color: COLORS.inkTertiary }]}
                      numberOfLines={1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.8}
                    >
                      {b.label}
                    </Text>
                  </View>
                ))}
              </View>
            </View>
          </View>
        ) : null}

        {/* ============================================================
            SECTION 3: MY PROFILE, APP LANGUAGE & SPEECH VOICE
            ============================================================ */}
        {section === 'account' ? (
          <View style={{ gap: 18 }}>
            {/* Profile & Account Card */}
            <View style={[ui.card, { gap: 14 }]}>
              <View style={styles.row}>
                <AvatarSvg id={profile.avatarId} size={58} />
                <View style={{ flex: 1, minWidth: 0, gap: 2 }}>
                  <Text style={styles.profileHeroName} numberOfLines={1}>{profile.displayName}</Text>
                  <Text style={styles.handleLine}>{profile.handle}</Text>
                  <Text style={styles.goalTag}>
                    {ext.dailyGoalLabel}: {loc.perDayFmt(profile.dailyGoal)}
                  </Text>
                </View>
                <Pressable style={[ui.btnSecondary, ui.btnSmall]} onPress={openEditor}>
                  <Text style={[ui.btnSecondaryText, { fontSize: 12.5 }]}>{loc.editBtn}</Text>
                </Pressable>
              </View>

              {profile.bio ? <Text style={ui.screenSub}>{profile.bio}</Text> : null}

              <View style={styles.accountSyncBox}>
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
            </View>

            {/* Learning Language & Study Aids */}
            <View style={[ui.card, { gap: 12 }]}>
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
                <View style={{ gap: 8, marginTop: 2 }}>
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

            {/* English Voice & Welcome Guide */}
            <View style={[ui.card, { gap: 12 }]}>
              <Text style={styles.sectionLabel}>{ext.voiceHeading}</Text>
              <View style={styles.accountSyncBox}>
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
                    void cyclePreferredVoice().then((label) => {
                      setVoiceLabel(label);
                      speakText(loc.voiceSampleLine);
                    });
                  }}
                >
                  <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{t('switchVoice')}</Text>
                </Pressable>
              </View>

              <Pressable
                style={[ui.btnSecondary, ui.btnSmall, { alignSelf: 'flex-start' }]}
                onPress={() => {
                  tapHaptic('light');
                  onReplayTour();
                }}
              >
                <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{loc.viewWelcomeGuideBtn}</Text>
              </Pressable>
            </View>
          </View>
        ) : null}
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
              <Text style={[styles.profileHeroName, { flex: 1, flexShrink: 1 }]}>{loc.editProfileTitle}</Text>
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
              <TextInput
                style={ui.input}
                value={draftName}
                onChangeText={setDraftName}
                placeholder={loc.displayNamePlaceholder}
              />
              <TextInput
                style={ui.input}
                value={draftHandle}
                onChangeText={setDraftHandle}
                placeholder={loc.handlePlaceholder}
              />
              <TextInput
                style={ui.input}
                value={draftBio}
                onChangeText={setDraftBio}
                placeholder={loc.shortBioPlaceholder}
              />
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
  segWrap: { paddingHorizontal: 20, paddingTop: 6, paddingBottom: 8 },
  segBar: {
    flexDirection: 'row',
    backgroundColor: COLORS.elevated,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 4,
    gap: 4,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.04,
    shadowRadius: 6,
    elevation: 2,
  },
  segBtn: {
    flex: 1,
    minHeight: 40,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 6,
    borderRadius: RADIUS.md,
    paddingHorizontal: 8,
  },
  segBtnActive: {
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  segLabel: { fontFamily: FONTS.sansBold, fontSize: 13, color: COLORS.inkSecondary },
  segLabelActive: { color: COLORS.foundations },
  segCountBadge: {
    minWidth: 18,
    height: 18,
    paddingHorizontal: 5,
    borderRadius: 9,
    backgroundColor: COLORS.foundations,
    alignItems: 'center',
    justifyContent: 'center',
  },
  segCountTxt: { fontFamily: FONTS.sansExtra, fontSize: 10.5, color: '#FFFFFF' },

  scrollFlex: { flex: 1 },
  scroll: { paddingHorizontal: 20, paddingTop: 8, paddingBottom: 36, gap: 18 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  rowBetween: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  sectionHeadRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  linkTxt: { fontFamily: FONTS.sansBold, fontSize: 12.5, color: COLORS.foundations },

  connectBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
  },
  connectIconWrap: {
    width: 38,
    height: 38,
    borderRadius: 12,
    backgroundColor: '#FFFFFF',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  },
  bannerTitle: { fontFamily: FONTS.sansBold, fontSize: 14, color: COLORS.inkHeading },

  statusStrip: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  onlinePulseDot: { width: 8, height: 8, borderRadius: 4, backgroundColor: '#16A34A' },
  statusSummaryTxt: { fontFamily: FONTS.sansSemi, fontSize: 13, color: COLORS.inkSecondary },
  syncChipBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  syncChipTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: COLORS.foundations },

  errorBanner: {
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.abilitiesSoft,
    borderWidth: 1,
    borderColor: COLORS.abilitiesBorder,
  },
  errTxt: { fontFamily: FONTS.sansSemi, fontSize: 12.5, color: COLORS.abilities },

  requestCard: {
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.5,
    borderColor: COLORS.foundationsBorder,
    gap: 12,
  },
  reqActionRow: { flexDirection: 'row', gap: 8, alignItems: 'center' },

  peerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 14,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  avatarOnlineDot: {
    position: 'absolute',
    right: 0,
    bottom: 0,
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: COLORS.elevated,
  },
  peerName: { fontFamily: FONTS.sansBold, fontSize: 15, color: COLORS.inkHeading },
  handleLine: { fontFamily: FONTS.sansMed, fontSize: 12, color: COLORS.foundations },
  peerSub: { fontFamily: FONTS.sans, fontSize: 12.5, lineHeight: 18, color: COLORS.inkSecondary },
  emptyCard: {
    padding: 16,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    gap: 5,
  },
  emptyTitle: { fontFamily: FONTS.sansBold, fontSize: 14.5, color: COLORS.inkHeading },
  searchWrap: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
    minHeight: 44,
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1.2,
    borderColor: COLORS.borderDefault,
  },
  searchInput: { flex: 1, fontFamily: FONTS.sans, fontSize: 14, color: COLORS.ink, paddingVertical: 0 },

  sectionLabel: {
    fontFamily: FONTS.sansBold,
    fontSize: 11.5,
    letterSpacing: 0.7,
    color: COLORS.inkTertiary,
  },
  leaguePill: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  leaguePillTxt: { fontFamily: FONTS.sansBold, fontSize: 11.5, color: COLORS.foundations },
  rankChip: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  rankChipTxt: { fontFamily: FONTS.monoBold, fontSize: 11.5, color: COLORS.inkHeading },

  statsRow: { flexDirection: 'row', gap: 10 },
  statBox: {
    flex: 1,
    minWidth: 0,
    paddingVertical: 12,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    gap: 3,
  },
  statVal: { fontFamily: FONTS.monoBold, fontSize: 17, color: COLORS.inkHeading },
  statKey: { fontFamily: FONTS.sansSemi, fontSize: 11, color: COLORS.inkTertiary, textAlign: 'center' },

  lbRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 10,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  lbMe: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  lbRankPill: {
    minWidth: 32,
    height: 26,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
  },
  lbRank: { fontFamily: FONTS.monoBold, fontSize: 12, textAlign: 'center' },
  lbXp: { fontFamily: FONTS.monoBold, fontSize: 12, color: COLORS.foundations, flexShrink: 0 },
  lbTrack: { height: 6, borderRadius: 99, backgroundColor: COLORS.muted, overflow: 'hidden' },
  lbFill: { height: '100%', borderRadius: 99 },

  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 10 },
  badgeItem: { alignItems: 'center', gap: 6, paddingVertical: 8 },
  badgeLbl: { fontFamily: FONTS.sansBold, fontSize: 11, color: COLORS.inkHeading },

  profileHeroName: { fontFamily: FONTS.display, fontSize: 20, color: COLORS.inkHeading },
  goalTag: { fontFamily: FONTS.sansMed, fontSize: 12, color: COLORS.inkSecondary, marginTop: 1 },
  accountSyncBox: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
    flexWrap: 'wrap',
    paddingTop: 4,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
  },
  offlineBadge: {
    flexShrink: 1,
    maxWidth: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    paddingHorizontal: 10,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  offlineText: { flexShrink: 1, fontFamily: FONTS.sansSemi, fontSize: 12, color: COLORS.foundations },

  langPillRow: { flexDirection: 'row', flexWrap: 'wrap', gap: 8, justifyContent: 'space-between' },
  langTrackBtn: {
    width: '48.5%',
    minWidth: 0,
    paddingVertical: 10,
    paddingHorizontal: 8,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1.5,
    borderColor: COLORS.borderDefault,
    alignItems: 'center',
    gap: 2,
  },
  langTrackBtnFull: { width: '100%' },
  langTrackBadge: { fontFamily: FONTS.sansExtra, fontSize: 10.5, color: COLORS.inkTertiary },
  langTrackName: { fontFamily: FONTS.sansBold, fontSize: 13.5, color: COLORS.ink },
  toggleRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    padding: 12,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.canvas,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
  },
  toggleTitle: { fontFamily: FONTS.sansBold, fontSize: 13.5, color: COLORS.inkHeading },
  togglePill: {
    paddingHorizontal: 11,
    paddingVertical: 5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.muted,
  },
  togglePillOn: { backgroundColor: COLORS.foundations },
  togglePillTxt: { fontFamily: FONTS.sansExtra, fontSize: 11, color: COLORS.inkSecondary },

  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,23,20,0.36)', justifyContent: 'flex-end' },
  sheet: {
    maxHeight: '88%',
    backgroundColor: COLORS.elevated,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    padding: 18,
    paddingBottom: 28,
    gap: 12,
  },
  sheetHandle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 10 },
  avatarRow: { flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'center', gap: 8 },
  avatarOpt: { borderRadius: 14, borderWidth: 2, borderColor: 'transparent', padding: 2 },
  avatarOptActive: { borderColor: COLORS.ink },
});
