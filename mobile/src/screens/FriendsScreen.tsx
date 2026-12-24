import React, { useMemo, useState } from 'react';
import {
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { ALL_AVATARS, AvatarSvg, type AvatarId } from '../components/AvatarSvg';
import { AchievementBadgeSvg, StreakFlameSvg, type BadgeId } from '../components/BadgeSvg';
import { IconCheck, IconClose, IconCloud, IconMessage, IconPlus, IconRefresh, IconSearch } from '../components/Icons';
import { tapHaptic } from '../core/adapters';
import { DEFAULT_EDGE_URL, DEFAULT_FIREBASE_API_KEY } from '../core/cloudSync';
import type { CloudSession, MyProfile, PeerProfile } from '../data/social';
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
  onConnectCloud: (params: {
    mode: 'anonymous' | 'signup' | 'signin';
    apiKey: string;
    edgeUrl: string;
    email?: string;
    password?: string;
  }) => Promise<boolean>;
  onSyncNow: () => void;
  onDisconnectCloud: () => void;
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
  onConnectCloud,
  onSyncNow,
  onDisconnectCloud,
  onSearchCloud,
}) => {
  const [query, setQuery] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [cloudOpen, setCloudOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'anonymous' | 'signin' | 'signup'>('anonymous');
  const [draftEdgeUrl, setDraftEdgeUrl] = useState(cloudSession?.edgeUrl || DEFAULT_EDGE_URL);
  const [draftApiKey, setDraftApiKey] = useState(cloudSession?.firebaseApiKey || DEFAULT_FIREBASE_API_KEY);
  const [draftEmail, setDraftEmail] = useState('');
  const [draftPass, setDraftPass] = useState('');
  const [localCloudErr, setLocalCloudErr] = useState<string | null>(null);
  const [submittingCloud, setSubmittingCloud] = useState(false);
  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftHandle, setDraftHandle] = useState(profile.handle);
  const [draftBio, setDraftBio] = useState(profile.bio);
  const [draftGoal, setDraftGoal] = useState(profile.dailyGoal);
  const [draftAvatar, setDraftAvatar] = useState<AvatarId>(profile.avatarId);

  const myXp = profile.xp ?? completedCount * 50;
  const myStreak = profile.streakDays ?? 1;

  const friends = useMemo(() => peers.filter((p) => p.relation === 'friend'), [peers]);
  const incoming = useMemo(() => peers.filter((p) => p.relation === 'incoming'), [peers]);
  const leaderboard = useMemo(() => {
    const map = new Map<string, { id: string; name: string; avatarId: AvatarId; xp: number; isMe: boolean }>();
    const meKey = cloudSession?.uid ?? 'me';
    map.set(meKey, { id: meKey, name: `${profile.displayName} (You)`, avatarId: profile.avatarId, xp: myXp, isMe: true });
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
  }, [profile.displayName, profile.avatarId, myXp, friends, cloudLeaderRows, cloudSession?.uid]);
  const maxXp = Math.max(100, leaderboard[0]?.xp ?? 100);

  const badges: Array<{ id: BadgeId; label: string; ok: boolean }> = [
    { id: 'first_step', label: 'First Unit', ok: completedCount >= 1 },
    { id: 'chapter_ace', label: '8+ Units', ok: completedCount >= 8 },
    { id: 'social_circle', label: 'Friends', ok: friends.length >= 2 },
    { id: 'chat_spark', label: '150+ XP', ok: myXp >= 150 },
    { id: 'vocab_collector', label: '500+ XP', ok: myXp >= 500 },
    { id: 'daily_habit', label: '3d Streak', ok: myStreak >= 3 },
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

  const openCloudModal = () => {
    setDraftEdgeUrl(cloudSession?.edgeUrl || DEFAULT_EDGE_URL);
    setDraftApiKey(cloudSession?.firebaseApiKey || DEFAULT_FIREBASE_API_KEY);
    setLocalCloudErr(null);
    setCloudOpen(true);
  };

  const openEditor = () => {
    setDraftName(profile.displayName);
    setDraftHandle(profile.handle);
    setDraftBio(profile.bio);
    setDraftGoal(profile.dailyGoal);
    setDraftAvatar(profile.avatarId);
    setEditOpen(true);
  };

  return (
    <>
      <ScrollView contentContainerStyle={styles.scroll} showsVerticalScrollIndicator={false}>
        <View style={[ui.card, { gap: 12 }]}>
          <View style={styles.row}>
            <AvatarSvg id={profile.avatarId} size={54} />
            <View style={{ flex: 1 }}>
              <Text style={styles.name}>{profile.displayName}</Text>
              <Text style={styles.handle}>{profile.handle}</Text>
            </View>
            <Pressable style={[ui.btnSecondary, ui.btnSmall]} onPress={openEditor}>
              <Text style={[ui.btnSecondaryText, { fontSize: 12.5 }]}>Edit</Text>
            </Pressable>
          </View>
          <Text style={ui.screenSub}>{profile.bio}</Text>
          <View style={styles.cloudBar}>
            <Pressable style={styles.offlineBadge} onPress={openCloudModal}>
              <IconCloud size={13} color={COLORS.foundations} />
              <Text style={styles.offlineText}>
                {cloudSession?.edgeUrl
                  ? cloudStatus === 'syncing'
                    ? 'Syncing Cloudflare D1...'
                    : `Cloud Live · ${cloudSession.email || 'Guest ID'}`
                  : 'Phone Storage ($0) · Connect Cloud'}
              </Text>
            </Pressable>
            {cloudSession?.edgeUrl ? (
              <Pressable
                style={[ui.btnSecondary, ui.btnSmall]}
                onPress={() => {
                  tapHaptic('light');
                  onSyncNow();
                }}
              >
                <IconRefresh size={13} color={COLORS.foundations} />
                <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Sync</Text>
              </Pressable>
            ) : null}
          </View>
          {cloudError && <Text style={styles.errTxt}>{cloudError}</Text>}
          <View style={styles.statsRow}>
            <View style={styles.statBox}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3 }}>
                <StreakFlameSvg active={myStreak >= 1} size={17} />
                <Text style={styles.statVal}>{myStreak}d</Text>
              </View>
              <Text style={styles.statKey}>Streak</Text>
            </View>
            {[
              [String(myXp), 'XP'],
              [String(completedCount), 'Units'],
              [String(friends.length), 'Friends'],
            ].map(([v, k]) => (
              <View key={k} style={styles.statBox}>
                <Text style={styles.statVal}>{v}</Text>
                <Text style={styles.statKey}>{k}</Text>
              </View>
            ))}
          </View>
        </View>

        {/* Earned SVG Badges */}
        <View style={[ui.card, { gap: 10 }]}>
          <Text style={styles.sectionLabel}>ACHIEVEMENT BADGES</Text>
          <View style={styles.badgeGrid}>
            {badges.map((b) => (
              <View key={b.id} style={styles.badgeItem}>
                <AchievementBadgeSvg id={b.id} unlocked={b.ok} size={46} />
                <Text style={[styles.badgeLbl, !b.ok && { opacity: 0.5 }]} numberOfLines={1}>
                  {b.label}
                </Text>
              </View>
            ))}
          </View>
        </View>

        {/* Study Circle Leaderboard */}
        <View style={[ui.card, { gap: 9 }]}>
          <Text style={styles.sectionLabel}>STUDY CIRCLE LEADERBOARD</Text>
          {leaderboard.map((row, idx) => (
            <View key={row.id} style={[styles.lbRow, row.isMe && styles.lbMe]}>
              <Text style={styles.lbRank}>#{idx + 1}</Text>
              <AvatarSvg id={row.avatarId} size={34} />
              <View style={{ flex: 1, gap: 4 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                  <Text style={styles.peerName}>{row.name}</Text>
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
          ))}
        </View>

        {incoming.length > 0 && (
          <View style={{ gap: 8 }}>
            <Text style={styles.sectionLabel}>REQUESTS ({incoming.length})</Text>
            {incoming.map((p) => (
              <View key={p.id} style={styles.peerRow}>
                <AvatarSvg id={p.avatarId} size={42} />
                <View style={{ flex: 1 }}>
                  <Text style={styles.peerName}>{p.displayName}</Text>
                  <Text style={styles.peerSub} numberOfLines={1}>{p.focus}</Text>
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
          <Text style={styles.sectionLabel}>FRIENDS ({friends.length})</Text>
          {friends.map((p) => (
            <View key={p.id} style={styles.peerRow}>
              <AvatarSvg id={p.avatarId} size={42} />
              <View style={{ flex: 1 }}>
                <Text style={styles.peerName}>
                  {p.displayName} <Text style={styles.unitPill}>U{p.unitCode}</Text>
                </Text>
                <Text style={styles.peerSub} numberOfLines={1}>{p.focus}</Text>
              </View>
              <Pressable
                style={[ui.btnSecondary, ui.btnSmall]}
                onPress={() => {
                  tapHaptic('light');
                  onOpenChat(p.id);
                }}
              >
                <IconMessage size={14} color={COLORS.ink} />
                <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Chat</Text>
              </Pressable>
            </View>
          ))}
        </View>

        <View style={{ gap: 8 }}>
          <Text style={styles.sectionLabel}>FIND LEARNERS</Text>
          <View style={styles.searchWrap}>
            <IconSearch size={15} color={COLORS.inkTertiary} />
            <TextInput
              style={{ flex: 1, fontSize: 14, color: COLORS.ink }}
              placeholder="Search name, @handle, or topic..."
              placeholderTextColor={COLORS.inkMuted}
              value={query}
              onChangeText={setQuery}
            />
            {cloudSession?.edgeUrl ? (
              <Pressable
                style={[ui.btnSecondary, ui.btnSmall, { height: 28, paddingHorizontal: 9 }]}
                onPress={() => {
                  tapHaptic('light');
                  onSearchCloud(query);
                }}
              >
                <Text style={[ui.btnSecondaryText, { fontSize: 11.5 }]}>Find D1</Text>
              </Pressable>
            ) : null}
          </View>
          {discover.map((p) => (
            <View key={p.id} style={styles.peerRow}>
              <AvatarSvg id={p.avatarId} size={42} />
              <View style={{ flex: 1 }}>
                <Text style={styles.peerName}>{p.displayName}</Text>
                <Text style={styles.peerSub} numberOfLines={1}>{p.focus}</Text>
              </View>
              {p.relation === 'outgoing' ? (
                <View style={ui.badge}>
                  <Text style={ui.badgeText}>Requested</Text>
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
                  <Text style={[ui.btnPrimaryText, { fontSize: 12 }]}>Add</Text>
                </Pressable>
              )}
            </View>
          ))}
        </View>
      </ScrollView>

      <Modal visible={editOpen} transparent animationType="slide" onRequestClose={() => setEditOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => setEditOpen(false)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHead}>
              <Text style={styles.name}>Edit Profile</Text>
              <Pressable onPress={() => setEditOpen(false)} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <View style={styles.avatarRow}>
              {ALL_AVATARS.map((id) => (
                <Pressable
                  key={id}
                  style={[styles.avatarOpt, draftAvatar === id && styles.avatarOptActive]}
                  onPress={() => setDraftAvatar(id)}
                >
                  <AvatarSvg id={id} size={40} />
                </Pressable>
              ))}
            </View>
            <TextInput style={ui.input} value={draftName} onChangeText={setDraftName} placeholder="Display name" />
            <TextInput style={ui.input} value={draftHandle} onChangeText={setDraftHandle} placeholder="@handle" />
            <TextInput style={ui.input} value={draftBio} onChangeText={setDraftBio} placeholder="Short bio" />
            <View style={{ flexDirection: 'row', gap: 8 }}>
              {[1, 3, 5].map((g) => (
                <Pressable
                  key={g}
                  style={[
                    g === draftGoal ? ui.btnPrimary : ui.btnSecondary,
                    ui.btnSmall,
                    { flex: 1 },
                  ]}
                  onPress={() => setDraftGoal(g)}
                >
                  <Text style={g === draftGoal ? ui.btnPrimaryText : ui.btnSecondaryText}>
                    {g}/day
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
                  displayName: draftName.trim() || 'Learner',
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
              <Text style={ui.btnPrimaryText}>Save Profile</Text>
            </Pressable>
          </View>
        </View>
      </Modal>

      <Modal visible={cloudOpen} transparent animationType="slide" onRequestClose={() => setCloudOpen(false)}>
        <View style={styles.modalBackdrop}>
          <Pressable style={{ flex: 1 }} onPress={() => setCloudOpen(false)} />
          <View style={styles.sheet}>
            <View style={styles.sheetHandle} />
            <View style={styles.sheetHead}>
              <Text style={styles.name}>Cloudflare D1 + Firebase Sync</Text>
              <Pressable onPress={() => setCloudOpen(false)} hitSlop={10}>
                <IconClose size={20} color={COLORS.ink} />
              </Pressable>
            </View>
            <ScrollView style={{ maxHeight: 420 }} contentContainerStyle={{ gap: 10 }}>
              <Text style={ui.screenSub}>
                Optional $0 cloud sync (10k DAU free tier). Phone keeps full lessons and chat locally.
              </Text>
              <View style={{ flexDirection: 'row', gap: 6 }}>
                {(
                  [
                    ['anonymous', '1-Tap ID'],
                    ['signin', 'Sign In'],
                    ['signup', 'Register'],
                  ] as const
                ).map(([mKey, mLabel]) => (
                  <Pressable
                    key={mKey}
                    style={[
                      authMode === mKey ? ui.btnPrimary : ui.btnSecondary,
                      ui.btnSmall,
                      { flex: 1 },
                    ]}
                    onPress={() => {
                      setAuthMode(mKey);
                      setLocalCloudErr(null);
                    }}
                  >
                    <Text style={[authMode === mKey ? ui.btnPrimaryText : ui.btnSecondaryText, { fontSize: 12 }]}>
                      {mLabel}
                    </Text>
                  </Pressable>
                ))}
              </View>

              <TextInput
                style={ui.input}
                value={draftEdgeUrl}
                onChangeText={setDraftEdgeUrl}
                placeholder="Worker URL (https://learn-english-online-edge...workers.dev)"
                autoCapitalize="none"
              />
              <TextInput
                style={ui.input}
                value={draftApiKey}
                onChangeText={setDraftApiKey}
                placeholder="Firebase Web API Key"
                autoCapitalize="none"
              />
              {authMode !== 'anonymous' && (
                <>
                  <TextInput
                    style={ui.input}
                    value={draftEmail}
                    onChangeText={setDraftEmail}
                    placeholder="Email address"
                    autoCapitalize="none"
                    keyboardType="email-address"
                  />
                  <TextInput
                    style={ui.input}
                    value={draftPass}
                    onChangeText={setDraftPass}
                    placeholder="Password (6+ characters)"
                    secureTextEntry
                  />
                </>
              )}
              {(localCloudErr || cloudError) ? (
                <Text style={styles.errTxt}>{localCloudErr || cloudError}</Text>
              ) : null}

              <Pressable
                style={[ui.btnPrimary, submittingCloud && { opacity: 0.6 }]}
                disabled={submittingCloud}
                onPress={async () => {
                  if (!draftEdgeUrl.trim()) {
                    setLocalCloudErr('Enter your deployed Cloudflare Worker URL first.');
                    return;
                  }
                  setLocalCloudErr(null);
                  setSubmittingCloud(true);
                  const ok = await onConnectCloud({
                    mode: authMode,
                    apiKey: draftApiKey,
                    edgeUrl: draftEdgeUrl,
                    email: draftEmail,
                    password: draftPass,
                  });
                  setSubmittingCloud(false);
                  if (ok) {
                    tapHaptic('success');
                    setCloudOpen(false);
                  }
                }}
              >
                <Text style={ui.btnPrimaryText}>
                  {submittingCloud ? 'Connecting...' : 'Connect & Sync Now'}
                </Text>
              </Pressable>

              {cloudSession ? (
                <Pressable
                  style={[ui.btnSecondary, ui.btnSmall]}
                  onPress={() => {
                    onDisconnectCloud();
                    setCloudOpen(false);
                  }}
                >
                  <Text style={ui.btnSecondaryText}>Disconnect (Keep Local Data)</Text>
                </Pressable>
              ) : null}
            </ScrollView>
          </View>
        </View>
      </Modal>
    </>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  handle: { fontSize: 12.5, color: COLORS.inkTertiary },
  cloudBar: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8, flexWrap: 'wrap' },
  offlineBadge: { flexDirection: 'row', alignItems: 'center', gap: 6, paddingHorizontal: 10, paddingVertical: 5, borderRadius: RADIUS.pill, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  offlineText: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
  errTxt: { fontSize: 12, color: COLORS.abilities, fontWeight: '600' },
  statsRow: { flexDirection: 'row', gap: 8 },
  statBox: { flex: 1, paddingVertical: 9, borderRadius: RADIUS.sm, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center' },
  statVal: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  statKey: { fontSize: 10.5, color: COLORS.inkTertiary },
  sectionLabel: { fontSize: 11, fontWeight: '700', letterSpacing: 0.7, color: COLORS.inkMuted },
  peerRow: { flexDirection: 'row', alignItems: 'center', gap: 11, padding: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  peerName: { fontSize: 14.5, fontWeight: '600', color: COLORS.ink },
  unitPill: { fontSize: 11, fontWeight: '700', color: COLORS.foundations },
  peerSub: { fontSize: 12, color: COLORS.inkSecondary },
  peerBtns: { flexDirection: 'row', gap: 6 },
  searchWrap: { flexDirection: 'row', alignItems: 'center', gap: 8, height: 42, paddingHorizontal: 12, borderRadius: RADIUS.md, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  modalBackdrop: { flex: 1, backgroundColor: 'rgba(23,23,20,0.36)', justifyContent: 'flex-end' },
  sheet: { backgroundColor: COLORS.elevated, borderTopLeftRadius: 24, borderTopRightRadius: 24, padding: 18, paddingBottom: 28, gap: 12 },
  sheetHandle: { alignSelf: 'center', width: 38, height: 4, borderRadius: 2, backgroundColor: COLORS.borderStrong },
  sheetHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  avatarRow: { flexDirection: 'row', justifyContent: 'space-between' },
  avatarOpt: { borderRadius: 14, borderWidth: 2, borderColor: 'transparent', padding: 2 },
  avatarOptActive: { borderColor: COLORS.ink },
  badgeGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  badgeItem: { width: '31%', alignItems: 'center', gap: 4, paddingVertical: 6 },
  badgeLbl: { fontSize: 10.5, fontWeight: '700', color: COLORS.ink },
  lbRow: { flexDirection: 'row', alignItems: 'center', gap: 9, padding: 9, borderRadius: RADIUS.md, backgroundColor: COLORS.canvas, borderWidth: 1, borderColor: COLORS.borderSubtle },
  lbMe: { backgroundColor: COLORS.foundationsSoft, borderColor: COLORS.foundationsBorder },
  lbRank: { width: 24, fontSize: 12.5, fontWeight: '800', color: COLORS.inkSecondary, textAlign: 'center' },
  lbXp: { fontSize: 12, fontWeight: '800', color: COLORS.foundations },
  lbTrack: { height: 5, borderRadius: 99, backgroundColor: COLORS.muted, overflow: 'hidden' },
  lbFill: { height: '100%', borderRadius: 99 },
});
