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
import { IconArrowLeft, IconRefresh, IconSend, IconVolume } from '../components/Icons';
import { speakText, tapHaptic } from '../core/adapters';
import { isLocalPracticePeer, type ChatMsg, type PeerProfile } from '../data/social';
import { COLORS, RADIUS } from '../theme/tokens';
import { ui } from '../theme/ui';

const HELPERS = [
  { label: 'Casual intro', text: "Hi! My name's " },
  { label: 'Formal intro', text: 'Hello! I am ' },
  { label: 'Ask back', text: "What's your name?" },
  { label: 'Nice reply', text: 'Nice to meet you!' },
];

interface ChatScreenProps {
  peers: PeerProfile[];
  messages: ChatMsg[];
  unread: Record<string, number>;
  activePeerId: string | null;
  activePrompt?: string | null;
  cloudActive?: boolean;
  onSyncNow?: () => void;
  onClearPrompt?: () => void;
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
  onSelectPeer,
  onSend,
}) => {
  const [draft, setDraft] = useState('');
  const friends = useMemo(() => peers.filter((p) => p.relation === 'friend'), [peers]);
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
              {isLocalPracticePeer(peer.id)
                ? `Unit ${peer.unitCode} · Local practice ($0 reads)`
                : `Unit ${peer.unitCode} · Cloudflare D1 delta sync`}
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

        <View style={styles.promptBanner}>
          <View style={{ flex: 1 }}>
            <Text style={styles.promptKicker}>
              {activePrompt ? 'BOOK STUDIO PRACTICE PHRASE' : 'UNIT 01 PROMPT'}
            </Text>
            <Text style={styles.promptText}>
              {activePrompt ? `“${activePrompt}”` : '“Hi! My name’s ___. What’s your name?”'}
            </Text>
          </View>
          <Pressable
            style={[ui.btnSecondary, ui.btnSmall]}
            onPress={() => {
              setDraft(activePrompt ?? "Hi! My name's ");
              onClearPrompt?.();
            }}
          >
            <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Use</Text>
          </Pressable>
        </View>

        <ScrollView
          style={{ flex: 1 }}
          contentContainerStyle={styles.bubbles}
          showsVerticalScrollIndicator={false}
        >
          {thread.map((m) => {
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
            );
          })}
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
            placeholder="Write a message in English..."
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
            <Text style={ui.kicker}>Local-First Mailbox</Text>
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
              <Text style={[ui.btnSecondaryText, { fontSize: 12 }]}>Pull New</Text>
            </Pressable>
          ) : null}
        </View>
        <Text style={styles.sub}>
          Full chat history lives inside your phone storage (0 cloud reads on open).
        </Text>
      </View>

      {friends.map((p) => {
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
              <Text style={styles.name}>{p.displayName}</Text>
              <Text style={styles.sub} numberOfLines={1}>
                {last ? last.body : `Practice Unit ${p.unitCode} together`}
              </Text>
            </View>
            {count > 0 && (
              <View style={styles.unreadBadge}>
                <Text style={styles.unreadText}>{count}</Text>
              </View>
            )}
          </Pressable>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  listScroll: { padding: 16, gap: 12 },
  threadCard: { flexDirection: 'row', alignItems: 'center', gap: 12, padding: 13, borderRadius: RADIUS.lg, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderSubtle },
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
  speakRow: { flexDirection: 'row', alignItems: 'center', gap: 4, marginTop: 3 },
  time: { fontSize: 10.5, color: COLORS.inkMuted },
  helperRow: { gap: 6, paddingVertical: 2 },
  composer: { flexDirection: 'row', alignItems: 'center', gap: 8, padding: 6, borderRadius: RADIUS.pill, backgroundColor: COLORS.elevated, borderWidth: 1, borderColor: COLORS.borderDefault },
  composerInput: { flex: 1, height: 36, paddingHorizontal: 12, fontSize: 14, color: COLORS.ink },
  sendBtn: { width: 38, height: 38, borderRadius: 19, backgroundColor: COLORS.ink, alignItems: 'center', justifyContent: 'center' },
});
