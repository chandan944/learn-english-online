import React, { useMemo, useRef, useState } from 'react';
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from 'react-native';
import { AvatarSvg } from '../components/AvatarSvg';
import {
  IconCheck,
  IconChevronRight,
  IconClock,
  IconClose,
  IconDoubleCheck,
  IconRefresh,
  IconSearch,
  IconSend,
  IconUsers,
  IconVolume,
} from '../components/Icons';
import { speakText, tapHaptic } from '../core/adapters';
import { DEMO_PEER_ID, type ChatMsg, type PeerProfile } from '../data/social';
import { useI18n } from '../i18n/I18nContext';
import {
  getDemoCoachingTip,
  useSocialChatLocale,
  type SocialChatLocale,
} from '../i18n/social.localized';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

const formatClock = (epochMs: number): string => {
  try {
    const d = new Date(epochMs);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  } catch {
    return '';
  }
};

const getDayKey = (epochMs: number): string => {
  const d = new Date(epochMs);
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
};

const formatDayLabel = (epochMs: number, soc: SocialChatLocale): string => {
  const now = new Date();
  const d = new Date(epochMs);
  const todayKey = getDayKey(now.getTime());
  const targetKey = getDayKey(epochMs);
  if (todayKey === targetKey) return soc.todayLabel;

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);
  if (getDayKey(yesterday.getTime()) === targetKey) return soc.yesterdayLabel;

  return `${soc.monthsShort[d.getMonth()]} ${d.getDate()}`;
};

const formatInboxStamp = (epochMs: number, soc: SocialChatLocale): string => {
  if (getDayKey(epochMs) === getDayKey(Date.now())) {
    return formatClock(epochMs);
  }
  return formatDayLabel(epochMs, soc);
};

type TimelineRow =
  | { type: 'day'; id: string; label: string }
  | { type: 'msg'; id: string; msg: ChatMsg; showAvatar: boolean };

interface ChatScreenProps {
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
  activePeerId: string | null;
  activePrompt?: string | null;
  isPeerTyping?: boolean;
  cloudActive?: boolean;
  onSyncNow?: () => void;
  onClearPrompt?: () => void;
  onOpenFriends: () => void;
  onSelectPeer: (id: string | null) => void;
  onSend: (peerId: string, body: string) => void;
}

export const ChatScreen: React.FC<ChatScreenProps> = ({
  peers,
  messages,
  unread,
  activePeerId,
  activePrompt,
  isPeerTyping = false,
  cloudActive,
  onSyncNow,
  onClearPrompt,
  onOpenFriends,
  onSelectPeer,
  onSend,
}) => {
  const soc = useSocialChatLocale();
  const { sourceLang, showNativeHints, speakNative } = useI18n();
  const [draft, setDraft] = useState('');
  const [search, setSearch] = useState('');
  const listRef = useRef<FlatList<TimelineRow> | null>(null);

  const lastMsgByPeer = useMemo(() => {
    const map = new Map<string, ChatMsg>();
    for (const m of messages) {
      const existing = map.get(m.peerId);
      if (!existing || m.createdAt > existing.createdAt) {
        map.set(m.peerId, m);
      }
    }
    return map;
  }, [messages]);

  const friends = useMemo(() => {
    const list = peers.filter((p) => p.relation === 'friend');
    return [...list].sort((a, b) => {
      const la = lastMsgByPeer.get(a.id)?.createdAt ?? 0;
      const lb = lastMsgByPeer.get(b.id)?.createdAt ?? 0;
      return lb - la;
    });
  }, [peers, lastMsgByPeer]);

  const visibleFriends = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return friends;
    return friends.filter((p) => {
      const lastTxt = lastMsgByPeer.get(p.id)?.body.toLowerCase() ?? '';
      return (
        p.displayName.toLowerCase().includes(q) ||
        p.handle.toLowerCase().includes(q) ||
        lastTxt.includes(q)
      );
    });
  }, [friends, search, lastMsgByPeer]);

  const peer = friends.find((p) => p.id === activePeerId) ?? null;

  const timelineRows = useMemo<TimelineRow[]>(() => {
    if (!peer) return [];
    const sorted = messages
      .filter((m) => m.peerId === peer.id)
      .sort((a, b) => a.createdAt - b.createdAt);

    const rows: TimelineRow[] = [];
    let prevDay = '';
    for (let i = 0; i < sorted.length; i += 1) {
      const m = sorted[i];
      const dayKey = getDayKey(m.createdAt);
      if (dayKey !== prevDay) {
        rows.push({
          type: 'day',
          id: `day-${dayKey}`,
          label: formatDayLabel(m.createdAt, soc),
        });
        prevDay = dayKey;
      }
      const nextMsg = sorted[i + 1];
      const isLastInPeerRun =
        m.sender === 'peer' &&
        (!nextMsg ||
          nextMsg.sender !== 'peer' ||
          getDayKey(nextMsg.createdAt) !== dayKey);
      rows.push({
        type: 'msg',
        id: m.id,
        msg: m,
        showAvatar: isLastInPeerRun,
      });
    }
      return rows;
    }, [peer, messages, soc]);

  const handleSendText = (textToSend?: string) => {
    if (!peer) return;
    const clean = (textToSend ?? draft).trim();
    if (!clean) return;
    tapHaptic('light');
    onSend(peer.id, clean);
    if (textToSend === undefined) {
      setDraft('');
    }
  };

  const peerDisplayName = peer ? (peer.id === DEMO_PEER_ID ? soc.demoPeerName : peer.displayName) : '';

  // ============================================================
  // 1-ON-1 CONVERSATION ROOM
  // ============================================================
  if (peer) {
    return (
      <KeyboardAvoidingView
        style={styles.roomWrap}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        {/* Pinned Shared Lesson / Roleplay Phrase */}
        {activePrompt ? (
          <View style={styles.promptBanner}>
            <View style={{ flex: 1, gap: 2 }}>
              <Text style={styles.promptKicker}>{soc.practicePhraseReady}</Text>
              <Text style={styles.promptText} numberOfLines={2}>
                "{activePrompt}"
              </Text>
            </View>
            <Pressable
              style={[ui.btnPrimary, ui.btnSmall, { paddingHorizontal: 10 }]}
              onPress={() => {
                handleSendText(activePrompt);
                onClearPrompt?.();
              }}
            >
              <Text style={[ui.btnPrimaryText, { fontSize: 12 }]}>{soc.sendBtn}</Text>
            </Pressable>
            <Pressable
              style={[ui.btnSecondary, ui.btnSmall, { paddingHorizontal: 9 }]}
              onPress={() => {
                setDraft(activePrompt);
                onClearPrompt?.();
              }}
            >
              <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>{soc.editBtn}</Text>
            </Pressable>
            <Pressable onPress={onClearPrompt} hitSlop={8}>
              <IconClose size={16} color={COLORS.inkTertiary} />
            </Pressable>
          </View>
        ) : null}

        {/* Chat Message Feed */}
        <View style={styles.chatCanvas}>
          {timelineRows.length === 0 ? (
            <View style={styles.emptyThreadCard}>
              <AvatarSvg id={peer.avatarId} size={58} />
              <Text style={styles.emptyTitle}>{soc.emptyThreadTitleFmt(peerDisplayName)}</Text>
              <Text style={styles.emptySub}>
                {soc.emptyThreadSub}
              </Text>
            </View>
          ) : (
            <FlatList
              ref={listRef}
              style={{ flex: 1 }}
              data={timelineRows}
              keyExtractor={(row) => row.id}
              contentContainerStyle={styles.bubblesList}
              showsVerticalScrollIndicator={false}
              initialNumToRender={18}
              maxToRenderPerBatch={12}
              windowSize={7}
              onContentSizeChange={() => listRef.current?.scrollToEnd({ animated: true })}
              onLayout={() => listRef.current?.scrollToEnd({ animated: false })}
              ListFooterComponent={
                isPeerTyping ? (
                  <View style={styles.incomingGroup}>
                    <AvatarSvg id={peer.avatarId} size={26} />
                    <View style={styles.typingBubble}>
                      <View style={styles.typingDot} />
                      <View style={[styles.typingDot, { opacity: 0.7 }]} />
                      <View style={[styles.typingDot, { opacity: 0.45 }]} />
                      <Text style={styles.typingLabel}>{soc.typingStatus}</Text>
                    </View>
                  </View>
                ) : undefined
              }
              renderItem={({ item }) => {
                if (item.type === 'day') {
                  return (
                    <View style={styles.dayPillWrap}>
                      <View style={styles.dayPill}>
                        <Text style={styles.dayPillText}>{item.label}</Text>
                      </View>
                    </View>
                  );
                }

                const { msg, showAvatar } = item;
                const mine = msg.sender === 'me';

                if (mine) {
                  const st = msg.status ?? 'delivered';
                  return (
                    <View style={styles.outgoingWrap}>
                      <View style={styles.bubbleMe}>
                        <Text style={styles.bubbleMeText}>{msg.body}</Text>
                        <View style={styles.meMeta}>
                          <Text style={styles.meTime}>{formatClock(msg.createdAt)}</Text>
                          {st === 'pending' ? (
                            <IconClock size={11} color="rgba(255,255,255,0.72)" strokeWidth={2.2} />
                          ) : st === 'sent' ? (
                            <IconCheck size={12} color="rgba(255,255,255,0.8)" strokeWidth={2.3} />
                          ) : (
                            <IconDoubleCheck size={13} color="#FFFFFF" strokeWidth={2.3} />
                          )}
                        </View>
                      </View>
                    </View>
                  );
                }

                const coachTip =
                  msg.peerId === DEMO_PEER_ID
                    ? getDemoCoachingTip(msg.body, sourceLang, showNativeHints)
                    : null;

                return (
                  <View style={styles.incomingGroup}>
                    <View style={styles.avatarSlot}>
                      {showAvatar ? <AvatarSvg id={peer.avatarId} size={26} /> : null}
                    </View>
                    <View style={styles.bubblePeer}>
                      <Text style={styles.bubblePeerText}>{msg.body}</Text>
                      {coachTip ? (
                        <View style={styles.coachTipBox}>
                          <Text style={styles.coachTipText}>{coachTip}</Text>
                          <Pressable
                            onPress={() => {
                              tapHaptic('light');
                              speakNative(coachTip);
                            }}
                            style={styles.coachTipBtn}
                            hitSlop={6}
                          >
                            <IconVolume size={11} color={COLORS.town} />
                            <Text style={styles.coachTipBtnText}>{soc.hearTipBtn}</Text>
                          </Pressable>
                        </View>
                      ) : null}
                      <View style={styles.peerFooter}>
                        <Text style={styles.peerTime}>{formatClock(msg.createdAt)}</Text>
                        <Pressable
                          onPress={() => {
                            tapHaptic('light');
                            speakText(msg.body);
                          }}
                          style={styles.hearChip}
                          hitSlop={6}
                        >
                          <IconVolume size={12} color={COLORS.foundations} />
                          <Text style={styles.hearChipText}>{soc.listenBtn}</Text>
                        </Pressable>
                      </View>
                    </View>
                  </View>
                );
              }}
            />
          )}
        </View>

        {/* Bottom Dock: Quick Starters + Composer */}
        <View style={styles.composerDock}>
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.helperRow}
          >
            {soc.quickStarters.map((h) => (
              <Pressable
                key={h.id}
                style={styles.starterChip}
                onPress={() => {
                  tapHaptic('light');
                  setDraft(h.text);
                }}
              >
                <Text style={styles.starterChipText}>{h.label}</Text>
              </Pressable>
            ))}
          </ScrollView>

          <View style={styles.composerBar}>
            <TextInput
              style={styles.composerInput}
              placeholder={soc.composerPlaceholderFmt(peerDisplayName.split(' ')[0])}
              placeholderTextColor={COLORS.inkMuted}
              value={draft}
              onChangeText={setDraft}
              multiline
              maxLength={600}
              returnKeyType="send"
              blurOnSubmit={false}
              onSubmitEditing={() => handleSendText()}
            />
            <Pressable
              style={[styles.sendBtn, !draft.trim() && styles.sendBtnDisabled]}
              disabled={!draft.trim()}
              onPress={() => handleSendText()}
            >
              <IconSend size={16} color="#FFFFFF" />
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    );
  }

  // ============================================================
  // MESSENGER INBOX (Friend List + Search + Quick Strip)
  // ============================================================
  return (
    <FlatList
      style={styles.screen}
      data={visibleFriends}
      keyExtractor={(p) => p.id}
      contentContainerStyle={styles.inboxContent}
      showsVerticalScrollIndicator={false}
      initialNumToRender={12}
      maxToRenderPerBatch={10}
      windowSize={6}
      ListHeaderComponent={
        <View style={{ gap: 12, marginBottom: visibleFriends.length > 0 ? 10 : 0 }}>
          {/* Search + Sync Row */}
          <View style={styles.searchRow}>
            <View style={styles.searchBox}>
              <IconSearch size={16} color={COLORS.inkTertiary} />
              <TextInput
                style={styles.searchInput}
                placeholder={soc.searchPlaceholder}
                placeholderTextColor={COLORS.inkMuted}
                value={search}
                onChangeText={setSearch}
              />
              {search.length > 0 ? (
                <Pressable onPress={() => setSearch('')} hitSlop={8}>
                  <IconClose size={15} color={COLORS.inkTertiary} />
                </Pressable>
              ) : null}
            </View>
            {cloudActive && onSyncNow ? (
              <Pressable
                style={styles.syncCircle}
                onPress={() => {
                  tapHaptic('light');
                  onSyncNow();
                }}
              >
                <IconRefresh size={16} color={COLORS.foundations} />
              </Pressable>
            ) : null}
          </View>

          {activePrompt ? (
            <View style={styles.promptBanner}>
              <View style={{ flex: 1 }}>
                <Text style={styles.promptKicker}>{soc.pickFriendToSend}</Text>
                <Text style={styles.promptText}>"{activePrompt}"</Text>
              </View>
              <Pressable onPress={onClearPrompt} hitSlop={8}>
                <IconClose size={16} color={COLORS.inkTertiary} />
              </Pressable>
            </View>
          ) : null}

          {/* Horizontal Quick Active Strip */}
          {friends.length > 0 && !search.trim() ? (
            <View style={{ gap: 7 }}>
              <Text style={styles.sectionLabel}>{soc.onlineReadyHeader}</Text>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{ gap: 14, paddingRight: 6 }}
              >
                {friends.map((p) => {
                  const isDemo = p.id === DEMO_PEER_ID;
                  const labelName = isDemo ? soc.demoPeerName.split(' ')[0] : p.displayName.split(' ')[0];
                  return (
                    <Pressable
                      key={`quick-${p.id}`}
                      style={styles.quickAvatarBtn}
                      onPress={() => {
                        tapHaptic('light');
                        onSelectPeer(p.id);
                      }}
                    >
                      <View>
                        <AvatarSvg id={p.avatarId} size={50} />
                        <View
                          style={[
                            styles.onlineDotLarge,
                            !isDemo && !p.isCloud && { backgroundColor: '#94A3B8' },
                          ]}
                        />
                      </View>
                      <Text style={styles.quickName} numberOfLines={1}>
                        {labelName}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>
            </View>
          ) : null}

          <Text style={styles.sectionLabel}>{soc.messagesHeaderFmt(visibleFriends.length)}</Text>
        </View>
      }
      ItemSeparatorComponent={() => <View style={styles.threadDivider} />}
      ListEmptyComponent={
        <View style={[ui.card, styles.emptyCard]}>
          <IconUsers size={28} color={COLORS.foundations} />
          <Text style={styles.emptyTitle}>
            {search.trim() ? soc.noMatchingChats : soc.noFriendChatsYet}
          </Text>
          <Text style={styles.emptySub}>
            {search.trim()
              ? soc.tryAnotherFriend
              : soc.browseFriendsHint}
          </Text>
          {!search.trim() ? (
            <Pressable
              style={[ui.btnPrimary, { width: '100%', marginTop: 6 }]}
              onPress={() => {
                tapHaptic('light');
                onOpenFriends();
              }}
            >
              <Text style={ui.btnPrimaryText}>{soc.findFriendsBtn}</Text>
            </Pressable>
          ) : null}
        </View>
      }
      ListFooterComponent={
        friends.length > 0 ? (
          <Pressable
            style={styles.findMoreRow}
            onPress={() => {
              tapHaptic('light');
              onOpenFriends();
            }}
          >
            <IconUsers size={16} color={COLORS.foundations} />
            <Text style={styles.findMoreText}>{soc.addMoreFriendsText}</Text>
            <IconChevronRight size={16} color={COLORS.inkMuted} />
          </Pressable>
        ) : undefined
      }
      renderItem={({ item: p }) => {
        const last = lastMsgByPeer.get(p.id);
        const count = unread[p.id] || 0;
        const isDemo = p.id === DEMO_PEER_ID;
        const threadTitle = isDemo ? soc.demoPeerName : p.displayName;
        return (
          <Pressable
            style={({ pressed }) => [styles.threadRow, pressed && { backgroundColor: COLORS.subtle }]}
            onPress={() => {
              tapHaptic('light');
              onSelectPeer(p.id);
            }}
          >
            <View>
              <AvatarSvg id={p.avatarId} size={50} />
              <View
                style={[
                  styles.onlineDotLarge,
                  !isDemo && !p.isCloud && { backgroundColor: '#94A3B8' },
                ]}
              />
            </View>
            <View style={{ flex: 1, gap: 3 }}>
              <View style={styles.threadTopRow}>
                <View style={styles.nameBadgeRow}>
                  <Text style={styles.threadName} numberOfLines={1}>
                    {threadTitle}
                  </Text>
                  {isDemo ? (
                    <View style={styles.demoTag}>
                      <Text style={styles.demoTagText}>{soc.practiceTag}</Text>
                    </View>
                  ) : null}
                </View>
                {last ? (
                  <Text style={[styles.stampText, count > 0 && { color: COLORS.foundations, fontWeight: '700' }]}>
                    {formatInboxStamp(last.createdAt, soc)}
                  </Text>
                ) : null}
              </View>
              <View style={styles.threadBottomRow}>
                <Text
                  style={[styles.threadPreview, count > 0 && { color: COLORS.ink, fontWeight: '600' }]}
                  numberOfLines={1}
                >
                  {last
                    ? `${last.sender === 'me' ? soc.youPrefix : ''}${last.body}`
                    : soc.tapSayHelloFmt(p.handle)}
                </Text>
                {count > 0 ? (
                  <View style={styles.unreadPill}>
                    <Text style={styles.unreadPillText}>{count}</Text>
                  </View>
                ) : null}
              </View>
            </View>
          </Pressable>
        );
      }}
    />
  );
};

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: COLORS.canvas },
  inboxContent: { padding: 16, paddingBottom: 30 },
  searchRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  searchBox: {
    flex: 1,
    height: 42,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    paddingHorizontal: 13,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: { flex: 1, fontSize: 14, color: COLORS.ink },
  syncCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.8,
    color: COLORS.inkTertiary,
  },
  quickAvatarBtn: { width: 58, alignItems: 'center', gap: 5 },
  quickName: { fontSize: 12, fontWeight: '600', color: COLORS.ink },
  onlineDotLarge: {
    position: 'absolute',
    bottom: 0,
    right: 0,
    width: 13,
    height: 13,
    borderRadius: 6.5,
    backgroundColor: '#16A34A',
    borderWidth: 2,
    borderColor: COLORS.canvas,
  },
  threadRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 11,
    paddingHorizontal: 6,
    borderRadius: RADIUS.md,
  },
  threadDivider: {
    height: 1,
    backgroundColor: COLORS.borderSubtle,
    marginLeft: 68,
  },
  threadTopRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 6 },
  nameBadgeRow: { flexDirection: 'row', alignItems: 'center', gap: 6, flex: 1 },
  threadName: { fontSize: 15.5, fontWeight: '700', color: COLORS.ink, flexShrink: 1 },
  demoTag: {
    paddingHorizontal: 7,
    paddingVertical: 1.5,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
    borderWidth: 1,
    borderColor: COLORS.foundationsBorder,
  },
  demoTagText: { fontSize: 10, fontWeight: '700', color: COLORS.foundations },
  stampText: { fontSize: 11.5, color: COLORS.inkMuted },
  threadBottomRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 8 },
  threadPreview: { flex: 1, fontSize: 13, color: COLORS.inkSecondary },
  unreadPill: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    paddingHorizontal: 6,
    backgroundColor: COLORS.foundations,
    alignItems: 'center',
    justifyContent: 'center',
  },
  unreadPillText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  findMoreRow: {
    marginTop: 14,
    padding: 13,
    borderRadius: RADIUS.lg,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
  },
  findMoreText: { flex: 1, fontSize: 13.5, fontWeight: '600', color: COLORS.ink },
  emptyCard: { alignItems: 'center', gap: 8, paddingVertical: 26, marginTop: 8 },

  // Conversation Room Styles
  roomWrap: { flex: 1, backgroundColor: '#F1EDE4' },
  chatCanvas: { flex: 1 },
  emptyThreadCard: {
    margin: 20,
    marginTop: 32,
    padding: 22,
    borderRadius: RADIUS.xl,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    gap: 8,
  },
  emptyTitle: { fontSize: 16, fontWeight: '700', color: COLORS.ink, textAlign: 'center' },
  emptySub: { fontSize: 13, color: COLORS.inkSecondary, textAlign: 'center', lineHeight: 19 },
  promptBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    paddingHorizontal: 14,
    paddingVertical: 10,
    backgroundColor: COLORS.foundationsSoft,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.foundationsBorder,
  },
  promptKicker: { fontSize: 9.5, fontWeight: '800', color: COLORS.foundations, letterSpacing: 0.6 },
  promptText: { fontSize: 12.5, fontWeight: '600', color: COLORS.ink },
  bubblesList: { paddingHorizontal: 12, paddingVertical: 14, gap: 6 },
  dayPillWrap: { alignItems: 'center', marginVertical: 6 },
  dayPill: {
    paddingHorizontal: 12,
    paddingVertical: 4,
    borderRadius: RADIUS.pill,
    backgroundColor: 'rgba(23,23,20,0.08)',
  },
  dayPillText: { fontSize: 11, fontWeight: '700', color: COLORS.inkSecondary },
  outgoingWrap: { alignItems: 'flex-end', paddingLeft: 48, marginVertical: 2 },
  bubbleMe: {
    backgroundColor: COLORS.foundations,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomRightRadius: 5,
    maxWidth: '100%',
    gap: 4,
  },
  bubbleMeText: { fontSize: 15, color: '#FFFFFF', lineHeight: 21 },
  meMeta: { flexDirection: 'row', alignItems: 'center', justifyContent: 'flex-end', gap: 4 },
  meTime: { fontSize: 10.5, color: 'rgba(255,255,255,0.78)' },
  incomingGroup: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 7,
    paddingRight: 42,
    marginVertical: 2,
  },
  avatarSlot: { width: 26, alignItems: 'center' },
  bubblePeer: {
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    paddingHorizontal: 14,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomLeftRadius: 5,
    maxWidth: '100%',
    gap: 5,
  },
  bubblePeerText: { fontSize: 15, color: COLORS.ink, lineHeight: 21 },
  coachTipBox: {
    marginTop: 2,
    paddingHorizontal: 9,
    paddingVertical: 6,
    borderRadius: RADIUS.md,
    backgroundColor: COLORS.townSoft,
    borderWidth: 1,
    borderColor: '#BAE6FD',
    gap: 4,
  },
  coachTipText: { fontSize: 12.5, lineHeight: 18, color: COLORS.ink, fontWeight: '500' },
  coachTipBtn: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    backgroundColor: '#FFFFFF',
  },
  coachTipBtnText: { fontSize: 10.5, fontWeight: '700', color: COLORS.town },
  peerFooter: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: 12 },
  peerTime: { fontSize: 10.5, color: COLORS.inkMuted },
  hearChip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 7,
    paddingVertical: 2,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.foundationsSoft,
  },
  hearChipText: { fontSize: 10.5, fontWeight: '700', color: COLORS.foundations },
  typingBubble: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    paddingHorizontal: 13,
    paddingVertical: 10,
    borderRadius: 18,
    borderBottomLeftRadius: 5,
  },
  typingDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: COLORS.foundations },
  typingLabel: { fontSize: 12, fontWeight: '600', color: COLORS.inkSecondary, marginLeft: 3 },
  composerDock: {
    backgroundColor: COLORS.canvas,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    paddingTop: 8,
    paddingBottom: 8,
    paddingHorizontal: 12,
    gap: 8,
  },
  helperRow: { gap: 6, paddingRight: 6 },
  starterChip: {
    paddingHorizontal: 11,
    paddingVertical: 6,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
  },
  starterChipText: { fontSize: 12, fontWeight: '600', color: COLORS.inkSecondary },
  composerBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    gap: 8,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    borderRadius: 24,
    paddingLeft: 14,
    paddingRight: 5,
    paddingVertical: 5,
  },
  composerInput: {
    flex: 1,
    minHeight: 34,
    maxHeight: 92,
    fontSize: 15,
    color: COLORS.ink,
    paddingTop: Platform.OS === 'ios' ? 7 : 4,
    paddingBottom: Platform.OS === 'ios' ? 7 : 4,
  },
  sendBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.foundations,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sendBtnDisabled: { backgroundColor: COLORS.borderDefault },
});
