import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import {
  BrandMark,
  IconBook,
  IconMessage,
  IconPuzzle,
  IconRoute,
  IconSearch,
  IconUsers,
  ProgressRing,
} from './src/components/Icons';
import { loadJson, saveJson, tapHaptic } from './src/core/adapters';
import { INITIAL_SOCIAL, replyForPeer, type MyProfile, type PeerProfile, type SocialData } from './src/data/social';
import { ChatScreen } from './src/screens/ChatScreen';
import { FriendsScreen } from './src/screens/FriendsScreen';
import { GameHubScreen } from './src/screens/GameHubScreen';
import { LibraryScreen } from './src/screens/LibraryScreen';
import { PathScreen } from './src/screens/PathScreen';
import { COLORS, RADIUS } from './src/theme/tokens';

type TabId = 'path' | 'games' | 'friends' | 'chat' | 'books';

const COMPLETED_KEY = 'leo.completed.v1';
const SOCIAL_KEY = 'leo.social.v1';

const TABS: Array<{ id: TabId; label: string; title: string }> = [
  { id: 'path', label: 'Path', title: 'Learn English online' },
  { id: 'games', label: 'Games', title: 'Game Lab' },
  { id: 'friends', label: 'Friends', title: 'Friends' },
  { id: 'chat', label: 'Chat', title: 'Chat' },
  { id: 'books', label: 'Books', title: 'Library' },
];

export default function App() {
  const [tab, setTab] = useState<TabId>('path');
  const [completed, setCompleted] = useState<string[]>([]);
  const [social, setSocial] = useState<SocialData>(INITIAL_SOCIAL);
  const [searchOpen, setSearchOpen] = useState(false);
  const [gameTarget, setGameTarget] = useState<string | null>(null);
  const [chatPeerId, setChatPeerId] = useState<string | null>(null);
  const [chatPrompt, setChatPrompt] = useState<string | null>(null);
  const replyTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    void (async () => {
      const [c, s] = await Promise.all([
        loadJson<string[]>(COMPLETED_KEY, []),
        loadJson<SocialData>(SOCIAL_KEY, INITIAL_SOCIAL),
      ]);
      setCompleted(c);
      const mergedPeers = s.peers.map((p) => ({
        ...p,
        xp: p.xp ?? INITIAL_SOCIAL.peers.find((d) => d.id === p.id)?.xp ?? 300,
      }));
      setSocial({
        ...s,
        profile: {
          ...INITIAL_SOCIAL.profile,
          ...s.profile,
          xp: s.profile.xp ?? Math.max(120, c.length * 50),
          streakDays: s.profile.streakDays ?? 1,
        },
        peers: mergedPeers,
      });
    })();
    return () => {
      if (replyTimer.current) clearTimeout(replyTimer.current);
    };
  }, []);

  const persistCompleted = (next: string[]) => {
    setCompleted(next);
    void saveJson(COMPLETED_KEY, next);
  };

  const persistSocial = (next: SocialData) => {
    setSocial(next);
    void saveJson(SOCIAL_KEY, next);
  };

  const toggleComplete = (code: string) => {
    const next = completed.includes(code)
      ? completed.filter((x) => x !== code)
      : [...completed, code];
    persistCompleted(next);
  };

  const bumpActivityXp = (amount: number) => {
    const today = new Date().toISOString().slice(0, 10);
    setSocial((prev) => {
      const last = prev.profile.lastStudyDate || '';
      const nextStreak =
        last === today ? prev.profile.streakDays ?? 1 : (prev.profile.streakDays ?? 0) + 1;
      const next: SocialData = {
        ...prev,
        profile: {
          ...prev.profile,
          xp: (prev.profile.xp ?? completed.length * 50) + amount,
          streakDays: nextStreak,
          lastStudyDate: today,
        },
      };
      void saveJson(SOCIAL_KEY, next);
      return next;
    });
  };

  const markComplete = (code: string) => {
    if (!completed.includes(code)) {
      persistCompleted([...completed, code]);
    }
    bumpActivityXp(50);
  };

  const saveProfile = (profile: MyProfile) => {
    persistSocial({ ...social, profile });
  };

  const changeRelation = (peerId: string, relation: PeerProfile['relation']) => {
    persistSocial({
      ...social,
      peers: social.peers.map((p) => (p.id === peerId ? { ...p, relation } : p)),
    });
  };

  const openChat = (peerId: string | null, prompt?: string) => {
    setTab('chat');
    setChatPeerId(peerId);
    if (prompt) setChatPrompt(prompt);
    if (peerId && social.unread[peerId]) {
      persistSocial({ ...social, unread: { ...social.unread, [peerId]: 0 } });
    }
  };

  const sendMessage = (peerId: string, body: string) => {
    const now = Date.now();
    const today = new Date().toISOString().slice(0, 10);
    const withMine: SocialData = {
      ...social,
      profile: {
        ...social.profile,
        xp: (social.profile.xp ?? completed.length * 50) + 10,
        streakDays:
          social.profile.lastStudyDate === today
            ? social.profile.streakDays ?? 1
            : (social.profile.streakDays ?? 0) + 1,
        lastStudyDate: today,
      },
      messages: [...social.messages, { id: `m-${now}`, peerId, sender: 'me', body, createdAt: now }],
    };
    persistSocial(withMine);

    const peer = withMine.peers.find((p) => p.id === peerId);
    if (peer) {
      if (replyTimer.current) clearTimeout(replyTimer.current);
      replyTimer.current = setTimeout(() => {
        setSocial((prev) => {
          const next: SocialData = {
            ...prev,
            messages: [
              ...prev.messages,
              {
                id: `r-${Date.now()}`,
                peerId,
                sender: 'peer',
                body: replyForPeer(peer, body),
                createdAt: Date.now(),
              },
            ],
          };
          void saveJson(SOCIAL_KEY, next);
          return next;
        });
      }, 650);
    }
  };

  const unreadCount = useMemo(
    () => Object.values(social.unread).reduce((a, b) => a + b, 0),
    [social.unread]
  );
  const reqCount = useMemo(
    () => social.peers.filter((p) => p.relation === 'incoming').length,
    [social.peers]
  );
  const currentTitle = TABS.find((t) => t.id === tab)?.title ?? 'Learn English online';
  const dailyDone = Math.min(social.profile.dailyGoal, completed.length);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
        <StatusBar style="dark" />

        {/* Native Header */}
        <View style={styles.header}>
          <Pressable
            style={styles.brand}
            onPress={() => {
              tapHaptic('light');
              setTab('path');
            }}
          >
            {tab === 'path' && <BrandMark size={26} />}
            <Text style={styles.headerTitle} numberOfLines={1}>
              {currentTitle}
            </Text>
          </Pressable>

          <View style={styles.headerRight}>
            <View style={styles.goalChip}>
              <ProgressRing progress={dailyDone / Math.max(1, social.profile.dailyGoal)} size={16} />
              <Text style={styles.goalText}>
                {dailyDone}/{social.profile.dailyGoal}
              </Text>
            </View>
            <Pressable
              style={styles.iconBtn}
              onPress={() => {
                tapHaptic('light');
                setTab('path');
                setSearchOpen(true);
              }}
              hitSlop={6}
            >
              <IconSearch size={18} color={COLORS.ink} />
            </Pressable>
          </View>
        </View>

        {/* Active Screen */}
        <View style={styles.body}>
          {tab === 'path' && (
            <PathScreen
              completedCodes={completed}
              searchOpen={searchOpen}
              onCloseSearch={() => setSearchOpen(false)}
              onToggleComplete={toggleComplete}
              onPracticeInChat={(phrase) => openChat('peer-maya', phrase)}
              onLaunchUnitGame={(code) => {
                setGameTarget(code);
                setTab('games');
              }}
            />
          )}
          {tab === 'games' && (
            <GameHubScreen
              key={gameTarget ?? 'hub'}
              initialUnit={gameTarget}
              completedCodes={completed}
              onClearInitial={() => setGameTarget(null)}
              onMarkComplete={markComplete}
              onPracticeInChat={() => openChat('peer-maya')}
            />
          )}
          {tab === 'friends' && (
            <FriendsScreen
              profile={social.profile}
              peers={social.peers}
              completedCount={completed.length}
              onSaveProfile={saveProfile}
              onRelationChange={changeRelation}
              onOpenChat={openChat}
            />
          )}
          {tab === 'chat' && (
            <ChatScreen
              peers={social.peers}
              messages={social.messages}
              unread={social.unread}
              activePeerId={chatPeerId}
              activePrompt={chatPrompt}
              onClearPrompt={() => setChatPrompt(null)}
              onSelectPeer={openChat}
              onSend={sendMessage}
            />
          )}
          {tab === 'books' && (
            <LibraryScreen
              onOpenLevel1Games={() => setTab('games')}
              onPracticeInChat={(phrase) => openChat('peer-maya', phrase)}
            />
          )}
        </View>

        {/* Native Bottom Tab Bar */}
        <View style={styles.tabBar}>
          {TABS.map((t) => {
            const active = tab === t.id;
            const color = active ? COLORS.ink : COLORS.inkTertiary;
            const badge = t.id === 'chat' ? unreadCount : t.id === 'friends' ? reqCount : 0;
            return (
              <Pressable
                key={t.id}
                style={styles.tabBtn}
                onPress={() => {
                  tapHaptic('light');
                  if (t.id !== 'games') setGameTarget(null);
                  if (t.id !== 'chat') setChatPeerId(null);
                  setTab(t.id);
                }}
              >
                <View style={[styles.tabIconWrap, active && styles.tabIconActive]}>
                  {t.id === 'path' && <IconRoute size={20} color={color} />}
                  {t.id === 'games' && <IconPuzzle size={20} color={color} />}
                  {t.id === 'friends' && <IconUsers size={20} color={color} />}
                  {t.id === 'chat' && <IconMessage size={20} color={color} />}
                  {t.id === 'books' && <IconBook size={20} color={color} />}
                  {badge > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{badge}</Text>
                    </View>
                  )}
                </View>
                <Text style={[styles.tabLabel, active && styles.tabLabelActive]}>
                  {t.label}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  header: {
    height: 54,
    paddingHorizontal: 16,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: COLORS.canvas,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.borderSubtle,
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9, flex: 1 },
  headerTitle: { fontSize: 16, fontWeight: '700', letterSpacing: -0.3, color: COLORS.ink },
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  goalChip: {
    height: 30,
    paddingHorizontal: 10,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  goalText: { fontSize: 12, fontWeight: '700', color: COLORS.ink },
  iconBtn: { width: 34, height: 34, borderRadius: 17, alignItems: 'center', justifyContent: 'center' },
  body: { flex: 1 },
  tabBar: {
    height: 62,
    flexDirection: 'row',
    backgroundColor: COLORS.canvas,
    borderTopWidth: 1,
    borderTopColor: COLORS.borderSubtle,
    paddingHorizontal: 4,
  },
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3 },
  tabIconWrap: { width: 44, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tabIconActive: { backgroundColor: COLORS.muted },
  tabLabel: { fontSize: 10.5, fontWeight: '500', color: COLORS.inkTertiary },
  tabLabelActive: { fontWeight: '700', color: COLORS.ink },
  badge: { position: 'absolute', top: -2, right: 3, minWidth: 16, height: 16, borderRadius: 8, paddingHorizontal: 4, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.canvas },
  badgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' },
});
