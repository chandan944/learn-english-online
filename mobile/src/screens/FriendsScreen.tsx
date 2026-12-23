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
import { IconCheck, IconClose, IconMessage, IconPlus, IconSearch } from '../components/Icons';
import { tapHaptic } from '../core/adapters';
import type { MyProfile, PeerProfile } from '../data/social';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

interface FriendsScreenProps {
  profile: MyProfile;
  peers: PeerProfile[];
  completedCount: number;
  onSaveProfile: (patch: MyProfile) => void;
  onRelationChange: (peerId: string, relation: PeerProfile['relation']) => void;
  onOpenChat: (peerId: string) => void;
}

export const FriendsScreen: React.FC<FriendsScreenProps> = ({
  profile,
  peers,
  completedCount,
  onSaveProfile,
  onRelationChange,
  onOpenChat,
}) => {
  const [query, setQuery] = useState('');
  const [editOpen, setEditOpen] = useState(false);
  const [draftName, setDraftName] = useState(profile.displayName);
  const [draftHandle, setDraftHandle] = useState(profile.handle);
  const [draftBio, setDraftBio] = useState(profile.bio);
  const [draftGoal, setDraftGoal] = useState(profile.dailyGoal);
  const [draftAvatar, setDraftAvatar] = useState<AvatarId>(profile.avatarId);

  const friends = useMemo(() => peers.filter((p) => p.relation === 'friend'), [peers]);
  const incoming = useMemo(() => peers.filter((p) => p.relation === 'incoming'), [peers]);
  const discover = useMemo(() => {
    const q = query.trim().toLowerCase();
    return peers
      .filter((p) => p.relation === 'suggested' || p.relation === 'outgoing')
      .filter(
        (p) =>
          !q ||
          p.displayName.toLowerCase().includes(q) ||
          p.focus.toLowerCase().includes(q)
      );
  }, [peers, query]);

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
          <View style={styles.offlineBadge}>
            <Text style={styles.offlineText}>Saved on phone · $0 offline storage</Text>
          </View>
          <View style={styles.statsRow}>
            {[
              [String(completedCount), 'Units'],
              [String(friends.length), 'Friends'],
              [`${profile.dailyGoal}/d`, 'Goal'],
            ].map(([v, k]) => (
              <View key={k} style={styles.statBox}>
                <Text style={styles.statVal}>{v}</Text>
                <Text style={styles.statKey}>{k}</Text>
              </View>
            ))}
          </View>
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
              placeholder="Search name or topic..."
              placeholderTextColor={COLORS.inkMuted}
              value={query}
              onChangeText={setQuery}
            />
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
    </>
  );
};

const styles = StyleSheet.create({
  scroll: { padding: 16, paddingBottom: 28, gap: 16 },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12 },
  name: { fontSize: 17, fontWeight: '700', color: COLORS.ink },
  handle: { fontSize: 12.5, color: COLORS.inkTertiary },
  offlineBadge: { alignSelf: 'flex-start', paddingHorizontal: 10, paddingVertical: 4, borderRadius: RADIUS.pill, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  offlineText: { fontSize: 11.5, fontWeight: '600', color: COLORS.foundations },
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
});
