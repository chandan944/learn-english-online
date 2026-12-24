import React, { useMemo, useState } from 'react';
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
import { AvatarSvg } from '../components/AvatarSvg';
import {
  IconArrowLeft,
  IconClose,
  IconRefresh,
  IconSend,
  IconUsers,
  IconVolume,
} from '../components/Icons';
import { speakText, tapHaptic } from '../core/adapters';
import type { ChatMsg, PeerProfile } from '../data/social';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

const HELPERS = [
  { label: 'Greet', text: 'Hi! How is your English practice going today?' },
  { label: 'Ask name', text: "Nice to meet you! Where are you joining from?" },
  { label: 'Study invite', text: 'Want to practice a few phrases together?' },
];

const formatClock = (epochMs: number): string => {
  try {
    const d = new Date(epochMs);
    return `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
  } catch {
    return '';
  }
};

interface ChatScreenProps {
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
  activePeerId: string | null;
  activePrompt?: string | null;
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
  cloudActive,
  onSyncNow,
  onClearPrompt,
  onOpenFriends,
  onSelectPeer,
  onSend,
}) => {
  const [draft, setDraft] = useState('');
  const friends = useMemo(() => {
    const list = peers.filter((p) => p.relation === 'friend');
    return [...list].sort((a, b) => {
      const la = messages.filter((m) => m.peerId === a.id).reduce((acc, m) => Math.max(acc, m.createdAt), 0);
      const lb = messages.filter((m) => m.peerId === b.id).reduce((acc, m) => Math.max(acc, m.createdAt), 0);
      return lb - la;
    });
  }, [peers, messages]);

  const peer = friends.find((p) => p.id === activePeerId) ?? null;

  const thread = useMemo(
    () =>
      peer
        ? messages
            .filter((m) => m.peerId === peer.id)
            .sort((a, b) => a.createdAt - b.createdAt)
        : [],
    [peer, messages]
  );

  if (peer) {
    return (
      <KeyboardAvoidingView
        style={styles.chatContainer}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        keyboardVerticalOffset={90}
      >
        <View style={styles.chatHead}>
          <Pressable onPress={() => onSelectPeer(null)} hitSlop={8}>
            <IconArrowLeft size={20} color={COLORS.ink} />
          </Pressable>
          <AvatarSvg id={peer.avatarId} size={36} />
          <View style={{ flex: 1 }}>
            <Text style={styles.name}>{peer.displayName}</Text>
            <Text style={styles.sub}>
              {peer.handle} · Unit {peer.unitCode}
            </Text>
          </View>
          {cloudActive && onSyncNow ? (
            <Pressable
              style={[ui.btnSecondary, ui.btnSmall]}
              onPress={() => {
                tapHaptic('light');
                onSyncNow();
              }}
            >
              <IconRefresh size={13} color={COLORS.foundations} />
            </Pressable>
          ) : null}
        </View>

        {activePrompt ? (
          <View style={styles.promptBanner}>
            <View style={{ flex: 1 }}>
              <Text style={styles.promptKicker}>SHARE LESSON PHRASE</Text>
              <Text style={styles.promptText}>“{activePrompt}”</Text>
            </View>
            <Pressable
              style={[ui.btnSecondary, ui.btnSmall]}
              onPress={() => {
                setDraft(activePrompt);
                onClearPrompt?.();
              }}
            >
              <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Insert</Text>
            </Pressable>
            <Pressable onPress={onClearPrompt} hitSlop={8}>
              <IconClose size={16} color={COLORS.inkTertiary} />
            </Pressable>
          </View>
        ) : null}

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.bubbles}
          showsVerticalScrollIndicator={false}
        >
          {thread.length === 0 ? (
            <View style={styles.emptyThread}>
              <Text style={styles.name}>Say hello to {peer.displayName}</Text>
              <Text style={styles.sub}>
                Messages are delivered directly between learners and saved on your device.
              </Text>
            </View>
          ) : (
            thread.map((m) => {
              const mine = m.sender === 'me';
              return (
                <View
                  key={m.id}
                  style={[styles.bubbleWrap, mine ? styles.alignEnd : styles.alignStart]}
                >
                  <View style={[styles.bubble, mine ? styles.bubbleMe : styles.bubblePeer]}>
                    <Text style={[styles.bubbleText, mine && { color: COLORS.inkInverse }]}>
                      {m.body}
                    </Text>
                  </View>
                  <View style={styles.metaRow}>
                    <Text style={styles.time}>{formatClock(m.createdAt)}</Text>
                    <Pressable
                      style={styles.speakRow}
                      onPress={() => {
                        tapHaptic('light');
                        speakText(m.body);
                      }}
                    >
                      <IconVolume size={12} color={COLORS.inkTertiary} />
                      <Text style={styles.time}>Hear</Text>
                    </Pressable>
                  </View>
                </View>
              );
            })
          )}
        </ScrollView>

        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.helperRow}
        >
          {HELPERS.map((h) => (
            <Pressable
              key={h.label}
              style={ui.chip}
              onPress={() => setDraft((prev) => (prev ? `${prev} ${h.text}` : h.text))}
            >
              <Text style={ui.chipText}>{h.label}</Text>
            </Pressable>
          ))}
        </ScrollView>

        <View style={styles.composer}>
          <TextInput
            style={styles.composerInput}
            placeholder={`Message ${peer.displayName}...`}
            placeholderTextColor={COLORS.inkMuted}
            value={draft}
            onChangeText={setDraft}
            returnKeyType="send"
            onSubmitEditing={() => {
              if (!draft.trim()) return;
              tapHaptic('light');
              onSend(peer.id, draft.trim());
              setDraft('');
            }}
          />
          <Pressable
            style={[styles.sendBtn, !draft.trim() && { opacity: 0.35 }]}
            disabled={!draft.trim()}
            onPress={() => {
              if (!draft.trim()) return;
              tapHaptic('light');
              onSend(peer.id, draft.trim());
              setDraft('');
            }}
          >
            <IconSend size={16} color={COLORS.inkInverse} />
          </Pressable>
        </View>
      </KeyboardAvoidingView>
    );
  }

  return (
    <ScrollView contentContainerStyle={styles.listScroll} showsVerticalScrollIndicator={false}>
      <View style={{ gap: 4 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <View>
            <Text style={ui.kicker}>USER-TO-USER MESSAGES</Text>
            <Text style={ui.screenTitle}>Chats</Text>
          </View>
          {cloudActive && onSyncNow ? (
            <Pressable
              style={[ui.btnSecondary, ui.btnSmall]}
              onPress={() => {
                tapHaptic('light');
                onSyncNow();
              }}
            >
              <IconRefresh size={13} color={COLORS.foundations} />
              <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Refresh</Text>
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.sub}>
          Chat directly with friends you connect with across Learn English online.
        </Text>
      </View>

      {activePrompt ? (
        <View style={styles.promptBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.promptKicker}>PHRASE READY TO SHARE</Text>
            <Text style={styles.promptText}>Pick a friend below to send: “{activePrompt}”</Text>
          </View>
          <Pressable onPress={onClearPrompt} hitSlop={8}>
            <IconClose size={16} color={COLORS.inkTertiary} />
          </Pressable>
        </View>
      ) : null}

      {friends.length === 0 ? (
        <View style={[ui.card, styles.emptyCard]}>
          <IconUsers size={28} color={COLORS.foundations} />
          <Text style={styles.name}>No friend chats yet</Text>
          <Text style={[ui.screenSub, { textAlign: 'center' }]}>
            Browse learners in the Friends tab and accept or send a friend request to start chatting.
          </Text>
          <Pressable
            style={[ui.btnPrimary, { width: '100%', marginTop: 4 }]}
            onPress={() => {
              tapHaptic('light');
              onOpenFriends();
            }}
          >
            <Text style={ui.btnPrimaryText}>Find Friends</Text>
          </Pressable>
        </View>
      ) : (
        friends.map((p) => {
          const last = messages
            .filter((m) => m.peerId === p.id)
            .sort((a, b) => b.createdAt - a.createdAt)[0];
          const count = unread[p.id] || 0;
          return (
            <Pressable
              key={p.id}
              style={styles.threadCard}
              onPress={() => {
                tapHaptic('light');
                onSelectPeer(p.id);
              }}
            >
              <AvatarSvg id={p.avatarId} size={46} />
              <View style={{ flex: 1 }}>
                <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
                  <Text style={styles.name}>{p.displayName}</Text>
                  {last ? <Text style={styles.time}>{formatClock(last.createdAt)}</Text> : null}
                </View>
                <Text style={styles.sub} numberOfLines={1}>
                  {last ? `${last.sender === 'me' ? 'You: ' : ''}${last.body}` : `${p.handle} · Say hello`}
                </Text>
              </View>
              {count > 0 && (
                <View style={styles.unreadBadge}>
                  <Text style={styles.unreadText}>{count}</Text>
                </View>
              )}
            </Pressable>
          );
        })
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  listScroll: { padding: 16, gap: 12 },
  threadCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  emptyCard: { alignItems: 'center', gap: 8, paddingVertical: 24, marginTop: 6 },
  emptyThread: { padding: 20, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, alignItems: 'center', gap: 4, marginTop: 24 },
  name: { fontSize: 15, fontWeight: '700', color: COLORS.ink },
  sub: { fontSize: 12.5, color: COLORS.inkSecondary, marginTop: 1 },
  unreadBadge: { minWidth: 20, height: 20, borderRadius: 10, paddingHorizontal: 6, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center' },
  unreadText: { color: '#FFFFFF', fontSize: 11, fontWeight: '700' },
  chatContainer: { flex: 1, paddingHorizontal: 14, paddingTop: 10, paddingBottom: 10, gap: 8 },
  chatHead: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 10, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
  promptBanner: { flexDirection: 'row', alignItems: 'center', gap: 10, padding: 11, borderRadius: RADIUS.md, backgroundColor: COLORS.foundationsSoft, borderWidth: 1, borderColor: COLORS.foundationsBorder },
  promptKicker: { fontSize: 9.5, fontWeight: '700', color: COLORS.foundations, letterSpacing: 0.5 },
  promptText: { fontSize: 12.5, color: COLORS.ink, marginTop: 2 },
  bubbles: { gap: 8, paddingVertical: 6 },
  bubbleWrap: { maxWidth: '82%' },
  alignEnd: { alignSelf: 'flex-end', alignItems: 'flex-end' },
  alignStart: { alignSelf: 'flex-start', alignItems: 'flex-start' },
  bubble: { paddingHorizontal: 13, paddingVertical: 10, borderRadius: 16 },
  bubbleMe: { backgroundColor: COLORS.ink, borderBottomRightRadius: 4 },
  bubblePeer: { backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle, borderBottomLeftRadius: 4 },
  bubbleText: { fontSize: 14, color: COLORS.ink, lineHeight: 20 },
  metaRow: { flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 3 },
  speakRow: { flexDirection: 'row', alignItems: 'center', gap: 4 },
  time: { fontSize: 10.5, color: COLORS.inkMuted },
  helperRow: { gap: 6, paddingVertical: 2 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  composerInput: { flex: 1, height: 36, paddingHorizontal: 12, fontSize: 14, color: COLORS.ink },
  sendBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.ink, alignItems: 'center', justifyContent: 'center' },
});
