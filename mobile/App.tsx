import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { BackHandler, Pressable, StyleSheet, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AvatarSvg, type AvatarId } from './src/components/AvatarSvg';
import {
  BrandMark,
  IconArrowLeft,
  IconBook,
  IconCards,
  IconKids,
  IconMessage,
  IconPuzzle,
  IconRefresh,
  IconRoute,
  IconSearch,
  IconUsers,
  ProgressRing,
} from './src/components/Icons';
import { loadJson, saveJson, tapHaptic } from './src/core/adapters';
import {
  initChatDatabase,
  loadMessagesFromDb,
  saveIncomingMessageIdempotent,
  saveOutgoingMessageLocal,
  upgradeMessagesStatusInDb,
} from './src/core/chatDb';
import { ChatSocketClient, isChatV2Enabled } from './src/core/chatSocket';
import {
  authenticateFirebase,
  loadCloudSession,
  pullCloudDeltaOnly,
  saveCloudSession,
  searchCloudDirectory,
  sendCloudChat,
  sendCloudFriendAction,
  syncCloudAll,
} from './src/core/cloudSync';
import { LIBRARY_BOOKS } from './src/data/books';
import {
  DEMO_PEER_ID,
  ensureDemoPeer,
  generateDemoReply,
  INITIAL_DEMO_MESSAGE,
  INITIAL_SOCIAL,
  LEGACY_BOT_IDS,
  type CloudSession,
  type MyProfile,
  type PeerProfile,
  type SocialData,
} from './src/data/social';
import { VOCAB_CATEGORIES } from './src/data/vocabs/registry';
import { ChatScreen } from './src/screens/ChatScreen';
import { FriendsScreen } from './src/screens/FriendsScreen';
import { GameHubScreen, getGameTitle } from './src/screens/GameHubScreen';
import { getKidsTitle, KidsScreen, type KidsView } from './src/screens/KidsScreen';
import { LibraryScreen } from './src/screens/LibraryScreen';
import { OnboardingScreen } from './src/screens/OnboardingScreen';
import { PathScreen } from './src/screens/PathScreen';
import { VocabsScreen, type VocabView } from './src/screens/VocabsScreen';
import { getUiBundle, I18nProvider } from './src/i18n/I18nContext';
import { resolveLibraryBaseLocale, type BookId } from './src/i18n/curriculum/library.base';
import { resolveFriendsLocale, resolveSocialChatLocale } from './src/i18n/social.localized';
import { CATEGORY_TITLES_LOCALIZED } from './src/i18n/vocabs/registry.localized';
import { COLORS, RADIUS } from './src/theme/tokens';

type TabId = 'path' | 'kids' | 'games' | 'vocabs' | 'friends' | 'chat' | 'books';

const COMPLETED_KEY = 'leo.completed.v1';
const SOCIAL_KEY = 'leo.social.v1';
const ONBOARDED_KEY = 'leo.onboarded.v1';

const TAB_KEYS: Array<{
  id: TabId;
  labelKey: 'tabPath' | 'tabKids' | 'tabGames' | 'tabVocabs' | 'tabFriends' | 'tabChat' | 'tabBooks';
  titleKey: 'titlePath' | 'titleKids' | 'titleGames' | 'titleVocabs' | 'titleFriends' | 'titleChat' | 'titleBooks';
}> = [
  { id: 'path', labelKey: 'tabPath', titleKey: 'titlePath' },
  { id: 'kids', labelKey: 'tabKids', titleKey: 'titleKids' },
  { id: 'games', labelKey: 'tabGames', titleKey: 'titleGames' },
  { id: 'vocabs', labelKey: 'tabVocabs', titleKey: 'titleVocabs' },
  { id: 'friends', labelKey: 'tabFriends', titleKey: 'titleFriends' },
  { id: 'chat', labelKey: 'tabChat', titleKey: 'titleChat' },
  { id: 'books', labelKey: 'tabBooks', titleKey: 'titleBooks' },
];

const peersEqual = (a: PeerProfile[], b: PeerProfile[]): boolean => {
  if (a === b) return true;
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    const p = a[i];
    const q = b[i];
    if (
      p.id !== q.id ||
      p.relation !== q.relation ||
      p.xp !== q.xp ||
      p.unitCode !== q.unitCode ||
      p.displayName !== q.displayName ||
      p.avatarId !== q.avatarId
    ) {
      return false;
    }
  }
  return true;
};

export default function App() {
  const [tab, setTab] = useState<TabId>('path');
  const [completed, setCompleted] = useState<string[]>([]);
  const [social, setSocial] = useState<SocialData>(INITIAL_SOCIAL);
  const [searchOpen, setSearchOpen] = useState(false);
  const [kidsView, setKidsView] = useState<KidsView>(null);
  const [vocabView, setVocabView] = useState<VocabView>(null);
  const [gameTarget, setGameTarget] = useState<string | null>(null);
  const [chatPeerId, setChatPeerId] = useState<string | null>(null);
  const [openBookId, setOpenBookId] = useState<string | null>(null);
  const [bookSub, setBookSub] = useState<{ code: string; title: string } | null>(null);
  const [chatPrompt, setChatPrompt] = useState<string | null>(null);
  const [cloudSession, setCloudSession] = useState<CloudSession | null>(null);
  const [cloudLeaderRows, setCloudLeaderRows] = useState<
    Array<{ id: string; name: string; avatarId: AvatarId; xp: number }>
  >([]);
  const [cloudSearchPeers, setCloudSearchPeers] = useState<PeerProfile[]>([]);
  const [cloudStatus, setCloudStatus] = useState<'offline' | 'syncing' | 'synced' | 'error'>('offline');
  const [cloudError, setCloudError] = useState<string | null>(null);
  const [bootReady, setBootReady] = useState(false);
  const [hasOnboarded, setHasOnboarded] = useState(false);
  const [onboardingStep, setOnboardingStep] = useState<number | null>(null);
  const activeChatRef = useRef<string | null>(null);
  activeChatRef.current = tab === 'chat' ? chatPeerId : null;
  const demoTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const demoTurnRef = useRef(0);
  const [typingPeerId, setTypingPeerId] = useState<string | null>(null);
  const sqliteReadyRef = useRef(false);
  const socketRef = useRef<ChatSocketClient | null>(null);
  const [v2Fallback, setV2Fallback] = useState(false);
  const chatV2Active = isChatV2Enabled() && !v2Fallback;

  useEffect(() => {
    return () => {
      if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
      socketRef.current?.stop();
    };
  }, []);

  const persistSocialState = (next: SocialData) => {
    setSocial(next);
    const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
    void saveJson(SOCIAL_KEY, stored);
  };

  const applyDeltaMerge = (
    remotePeers: PeerProfile[] | null,
    newMessages: SocialData['messages']
  ) => {
    for (const m of newMessages) {
      if (sqliteReadyRef.current) {
        void saveIncomingMessageIdempotent(m);
      }
    }
    setSocial((prev) => {
      const seenMsgIds = new Set(prev.messages.map((m) => m.id));
      let nextUnread: Record<string, number> | null = null;
      const added: typeof prev.messages = [];
      for (const m of newMessages) {
        if (!seenMsgIds.has(m.id)) {
          seenMsgIds.add(m.id);
          added.push(m);
          if (m.sender === 'peer' && activeChatRef.current !== m.peerId) {
            if (!nextUnread) nextUnread = { ...prev.unread };
            nextUnread[m.peerId] = (nextUnread[m.peerId] ?? 0) + 1;
          }
        }
      }
      const mergedPeers = remotePeers ? ensureDemoPeer(remotePeers) : prev.peers;
      const samePeers = !remotePeers || peersEqual(prev.peers, mergedPeers);
      if (added.length === 0 && samePeers && !nextUnread) {
        return prev;
      }
      const next: SocialData = {
        ...prev,
        peers: samePeers ? prev.peers : mergedPeers,
        messages: added.length > 0 ? [...prev.messages, ...added] : prev.messages,
        unread: nextUnread ?? prev.unread,
      };
      const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
      void saveJson(SOCIAL_KEY, stored);
      return next;
    });
  };

  const runCloudSync = async (
    sessionArg?: CloudSession | null,
    profileArg?: MyProfile,
    completedArg?: string[]
  ) => {
    const active = sessionArg ?? cloudSession;
    if (!active || !active.edgeUrl) return;
    setCloudStatus('syncing');
    setCloudError(null);
    try {
      const res = await syncCloudAll(
        active,
        profileArg ?? social.profile,
        completedArg ?? completed
      );
      setCloudSession(res.session);
      setCloudLeaderRows(res.leaderboard);
      setCloudSearchPeers(res.directoryPeers);
      applyDeltaMerge(res.remotePeers, res.newMessages);
      setCloudStatus('synced');
    } catch (e) {
      setCloudStatus('error');
      const fallback = resolveFriendsLocale(social.profile.sourceLang ?? 'en').cloudSyncFailed;
      setCloudError(e instanceof Error ? e.message : fallback);
    }
  };

  const runLightweightPull = async () => {
    if (!cloudSession?.edgeUrl) return;
    try {
      const res = await pullCloudDeltaOnly(cloudSession);
      setCloudSession(res.session);
      applyDeltaMerge(res.remotePeers, res.newMessages);
    } catch {
      // ignore transient poll failures
    }
  };

  useEffect(() => {
    void (async () => {
      const [c, s, cs, onboarded] = await Promise.all([
        loadJson<string[]>(COMPLETED_KEY, []),
        loadJson<SocialData>(SOCIAL_KEY, INITIAL_SOCIAL),
        loadCloudSession(),
        loadJson<boolean>(ONBOARDED_KEY, false),
      ]);
      setCompleted(c);
      const cleanPeersRaw = s.peers.filter((p) => !LEGACY_BOT_IDS.has(p.id));
      const cleanPeers = ensureDemoPeer(cleanPeersRaw);
      const cleanMsgsRaw = s.messages.filter((m) => !LEGACY_BOT_IDS.has(m.peerId));
      const hasDemoMsg = cleanMsgsRaw.some((m) => m.peerId === DEMO_PEER_ID);
      const cleanMsgs = hasDemoMsg ? cleanMsgsRaw : [INITIAL_DEMO_MESSAGE, ...cleanMsgsRaw];
      const cleanUnread: Record<string, number> = {};
      let unreadDirty = false;
      for (const [k, v] of Object.entries(s.unread || {})) {
        if (!LEGACY_BOT_IDS.has(k)) cleanUnread[k] = v;
        else unreadDirty = true;
      }
      const needsInitWrite =
        cleanPeers.length !== s.peers.length ||
        cleanMsgs.length !== s.messages.length ||
        unreadDirty ||
        s.profile.xp === undefined ||
        s.profile.streakDays === undefined;
      const sqliteOk = await initChatDatabase(cleanMsgs);
      sqliteReadyRef.current = sqliteOk;
      let resolvedMsgs = cleanMsgs;
      if (sqliteOk) {
        const dbMsgs = await loadMessagesFromDb();
        resolvedMsgs = dbMsgs.some((m) => m.peerId === DEMO_PEER_ID)
          ? dbMsgs
          : [INITIAL_DEMO_MESSAGE, ...dbMsgs];
      }

      const nextSocial: SocialData = {
        profile: {
          ...INITIAL_SOCIAL.profile,
          ...s.profile,
          xp: s.profile.xp ?? Math.max(120, c.length * 50),
          streakDays: s.profile.streakDays ?? 1,
        },
        peers: cleanPeers,
        messages: resolvedMsgs,
        unread: cleanUnread,
      };
      setSocial(nextSocial);
      if (needsInitWrite || (sqliteOk && s.messages.length > 0)) {
        const stored: SocialData = sqliteOk ? { ...nextSocial, messages: [] } : nextSocial;
        void saveJson(SOCIAL_KEY, stored);
      }
      setHasOnboarded(onboarded);
      if (!onboarded) {
        setOnboardingStep(0);
      }
      if (cs) {
        setCloudSession(cs);
        if (cs.edgeUrl) {
          void runCloudSync(cs, nextSocial.profile, c);
        }
      }
      setBootReady(true);
    })();
  }, []);

  useEffect(() => {
    if (!cloudSession?.edgeUrl || !chatV2Active) {
      socketRef.current?.stop();
      socketRef.current = null;
      return undefined;
    }
    const client = new ChatSocketClient(cloudSession, {
      onIncomingMessages: (msgs) => applyDeltaMerge(null, msgs),
      onStatusUpdates: (updates) => {
        const map = new Map(updates.map((u) => [u.id, u.status]));
        setSocial((prev) => {
          let changed = false;
          const nextMsgs = prev.messages.map((m) => {
            const target = map.get(m.id);
            if (!target || m.status === 'delivered' || m.status === target) return m;
            changed = true;
            return { ...m, status: target };
          });
          return changed ? { ...prev, messages: nextMsgs } : prev;
        });
      },
      onSessionUpdated: (updated) => {
        setCloudSession(updated);
      },
      onFallbackNeeded: () => setV2Fallback(true),
    });
    socketRef.current = client;
    client.start();
    return () => {
      client.stop();
      if (socketRef.current === client) socketRef.current = null;
    };
  }, [cloudSession?.uid, cloudSession?.edgeUrl, chatV2Active]);

  useEffect(() => {
    if (!cloudSession?.edgeUrl) return;
    if (tab === 'chat') {
      void runLightweightPull();
      if (chatV2Active) return undefined;
      const id = setInterval(() => {
        void runLightweightPull();
      }, 4000);
      return () => clearInterval(id);
    }
    if (tab === 'friends') {
      void runCloudSync();
      const id = setInterval(() => {
        void runCloudSync();
      }, 30000);
      return () => clearInterval(id);
    }
    return undefined;
  }, [tab, cloudSession?.uid, cloudSession?.edgeUrl, chatV2Active]);

  const persistCompleted = (next: string[]) => {
    setCompleted(next);
    void saveJson(COMPLETED_KEY, next);
  };

  const persistSocial = (next: SocialData) => {
    persistSocialState(next);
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
    if (cloudSession?.edgeUrl) {
      void runCloudSync(cloudSession, profile, completed);
    }
  };

  const changeRelation = (peerId: string, relation: PeerProfile['relation']) => {
    setSocial((prev) => {
      const exists = prev.peers.some((p) => p.id === peerId);
      const candidate = cloudSearchPeers.find((p) => p.id === peerId);
      const nextPeers = exists
        ? prev.peers.map((p) => (p.id === peerId ? { ...p, relation } : p))
        : candidate
        ? [...prev.peers, { ...candidate, relation }]
        : prev.peers;
      const next: SocialData = { ...prev, peers: nextPeers };
      void saveJson(SOCIAL_KEY, next);
      return next;
    });
    if (cloudSession?.edgeUrl && peerId !== DEMO_PEER_ID) {
      const action =
        relation === 'outgoing'
          ? 'request'
          : relation === 'friend'
          ? 'accept'
          : 'decline';
      void sendCloudFriendAction(cloudSession, action, peerId)
        .then((s) => {
          setCloudSession(s);
          return runCloudSync(s);
        })
        .catch(() => {});
    }
  };

  const completeGuestOnboarding = async (
    profilePatch: MyProfile,
    mode: 'offline' | 'cloud-guest'
  ) => {
    const nextSocial: SocialData = { ...social, profile: profilePatch };
    persistSocial(nextSocial);
    setHasOnboarded(true);
    void saveJson(ONBOARDED_KEY, true);

    if (mode === 'cloud-guest') {
      try {
        const session = await authenticateFirebase({ mode: 'anonymous' });
        await saveCloudSession(session);
        setCloudSession(session);
        if (session.edgeUrl) {
          void runCloudSync(session, profilePatch, completed);
        }
      } catch {
        // Stay seamless in offline mode if cloud anonymous isn't enabled yet
      }
    }
    setOnboardingStep(null);
  };

  const completeEmailOnboarding = async (
    mode: 'signin' | 'signup',
    email: string,
    password: string,
    profilePatch: MyProfile
  ): Promise<string | null> => {
    try {
      const session = await authenticateFirebase({ mode, email, password });
      await saveCloudSession(session);
      setCloudSession(session);
      const nextSocial: SocialData = { ...social, profile: profilePatch };
      persistSocial(nextSocial);
      setHasOnboarded(true);
      void saveJson(ONBOARDED_KEY, true);
      if (session.edgeUrl) {
        void runCloudSync(session, profilePatch, completed);
      }
      setOnboardingStep(null);
      return null;
    } catch (e) {
      const fallback = resolveFriendsLocale(profilePatch.sourceLang ?? 'en').unableSignIn;
      return e instanceof Error ? e.message : fallback;
    }
  };

  const signOutCloud = () => {
    setCloudSession(null);
    setCloudLeaderRows([]);
    setCloudSearchPeers([]);
    setCloudStatus('offline');
    setCloudError(null);
    void saveCloudSession(null);
  };

  const searchCloud = async (q: string) => {
    if (!cloudSession?.edgeUrl) return;
    try {
      const rows = await searchCloudDirectory(cloudSession.edgeUrl, q, cloudSession.uid);
      setCloudSearchPeers(rows);
    } catch {
      // keep offline resilience
    }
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
    const msgId = `m-${now}-${Math.random().toString(36).slice(2, 6)}`;
    const today = new Date().toISOString().slice(0, 10);
    const nextProfile: MyProfile = {
      ...social.profile,
      xp: (social.profile.xp ?? completed.length * 50) + 10,
      streakDays:
        social.profile.lastStudyDate === today
          ? social.profile.streakDays ?? 1
          : (social.profile.streakDays ?? 0) + 1,
      lastStudyDate: today,
    };
    const isDemoMsg = peerId === DEMO_PEER_ID;
    const outMsg: SocialData['messages'][number] = {
      id: msgId,
      peerId,
      sender: 'me',
      body,
      createdAt: now,
      status: isDemoMsg ? 'delivered' : 'pending',
    };
    if (sqliteReadyRef.current) {
      void saveOutgoingMessageLocal(outMsg);
    }
    const withMine: SocialData = {
      ...social,
      profile: nextProfile,
      messages: [...social.messages, outMsg],
    };
    persistSocial(withMine);

    if (isDemoMsg) {
      const replyText = generateDemoReply(body, demoTurnRef.current);
      demoTurnRef.current += 1;
      setTypingPeerId(DEMO_PEER_ID);
      if (demoTimerRef.current) clearTimeout(demoTimerRef.current);
      demoTimerRef.current = setTimeout(() => {
        const replyAt = Date.now();
        setTypingPeerId((curr) => (curr === DEMO_PEER_ID ? null : curr));
        const replyMsg = {
          id: `m-demo-${replyAt}`,
          peerId: DEMO_PEER_ID,
          sender: 'peer' as const,
          body: replyText,
          createdAt: replyAt,
          status: 'delivered' as const,
        };
        if (sqliteReadyRef.current) {
          void saveIncomingMessageIdempotent(replyMsg);
        }
        setSocial((prev) => {
          const nextUnread =
            activeChatRef.current === DEMO_PEER_ID
              ? prev.unread
              : { ...prev.unread, [DEMO_PEER_ID]: (prev.unread[DEMO_PEER_ID] ?? 0) + 1 };
          const updated: SocialData = {
            ...prev,
            messages: [...prev.messages, replyMsg],
            unread: nextUnread,
          };
          const stored: SocialData = sqliteReadyRef.current ? { ...updated, messages: [] } : updated;
          void saveJson(SOCIAL_KEY, stored);
          return updated;
        });
      }, 620);
      return;
    }

    if (cloudSession?.edgeUrl && chatV2Active && socketRef.current) {
      socketRef.current.sendMessage(outMsg);
      return;
    }

    if (cloudSession?.edgeUrl) {
      void sendCloudChat(cloudSession, msgId, peerId, body)
        .then((res) => {
          setCloudSession(res.session);
          void saveCloudSession(res.session);
          if (sqliteReadyRef.current) {
            void upgradeMessagesStatusInDb([msgId], 'sent');
          }
          setSocial((prev) => ({
            ...prev,
            messages: prev.messages.map((m) =>
              m.id === msgId && m.status === 'pending' ? { ...m, status: 'sent' } : m
            ),
          }));
        })
        .catch(() => {
          setCloudError(resolveFriendsLocale(social.profile.sourceLang ?? 'en').msgSavedOffline);
        });
    }
  };

  const firstFriendId = social.peers.find((p) => p.relation === 'friend')?.id ?? null;

  const unreadCount = useMemo(
    () => Object.values(social.unread).reduce((a, b) => a + b, 0),
    [social.unread]
  );
  const reqCount = useMemo(
    () => social.peers.filter((p) => p.relation === 'incoming').length,
    [social.peers]
  );
  const activeLang = social.profile.sourceLang ?? 'en';
  const showHints = social.profile.showNativeHints ?? true;
  const uiTxt = getUiBundle(activeLang);
  const socialLoc = resolveSocialChatLocale(activeLang);
  const friendsLoc = resolveFriendsLocale(activeLang);

  const activeTabMeta = TAB_KEYS.find((t) => t.id === tab);
  const currentTitle = activeTabMeta ? uiTxt[activeTabMeta.titleKey] : friendsLoc.appTitleFallback;
  const dailyDone = Math.min(social.profile.dailyGoal, completed.length);

  let subHeader: {
    title: string;
    subtitle?: string;
    avatarId?: AvatarId;
    online?: boolean;
    onBack: () => void;
    onRefresh?: () => void;
  } | null = null;
  if (tab === 'kids' && kidsView) {
    subHeader = {
      title: getKidsTitle(kidsView, activeLang, showHints),
      onBack: () => setKidsView(null),
    };
  } else if (tab === 'vocabs' && vocabView) {
    if (vocabView.mode === 'quiz') {
      subHeader = { title: uiTxt.vocabQuizTitle, onBack: () => setVocabView(null) };
    } else {
      const cat = VOCAB_CATEGORIES.find((c) => c.id === vocabView.catId);
      const locCatTitle =
        cat && activeLang !== 'en' && showHints
          ? CATEGORY_TITLES_LOCALIZED[activeLang]?.[cat.id] ?? cat.title
          : cat?.title;
      subHeader = {
        title: cat ? `${cat.num} ${locCatTitle}` : friendsLoc.topicFallback,
        onBack: () => setVocabView(null),
      };
    }
  } else if (tab === 'games' && gameTarget) {
    subHeader = {
      title: getGameTitle(gameTarget, activeLang, showHints),
      onBack: () => setGameTarget(null),
    };
  } else if (tab === 'chat' && chatPeerId) {
    const peer = social.peers.find((p) => p.id === chatPeerId);
    const isDemo = peer?.id === DEMO_PEER_ID;
    const peerTitle = isDemo ? socialLoc.demoPeerName : peer ? peer.displayName : socialLoc.chatFallbackTitle;
    subHeader = {
      title: peerTitle,
      subtitle:
        typingPeerId === chatPeerId
          ? socialLoc.typingStatus
          : peer
          ? isDemo || peer.isCloud
            ? `${socialLoc.onlineStatus} · ${peer.handle}`
            : peer.handle
          : undefined,
      avatarId: peer?.avatarId,
      online: Boolean(isDemo || peer?.isCloud),
      onBack: () => setChatPeerId(null),
      onRefresh: cloudSession?.edgeUrl && !isDemo ? () => { void runLightweightPull(); } : undefined,
    };
  } else if (tab === 'books' && openBookId) {
    if (bookSub) {
      subHeader = {
        title: bookSub.title,
        onBack: () => setBookSub(null),
      };
    } else {
      const book = LIBRARY_BOOKS.find((b) => b.id === openBookId);
      const libLoc = resolveLibraryBaseLocale(activeLang);
      const bookLoc = book ? libLoc.books[book.id as BookId] : null;
      subHeader = {
        title: bookLoc ? bookLoc.title : book ? book.title : friendsLoc.bookFallback,
        onBack: () => setOpenBookId(null),
      };
    }
  }

  useEffect(() => {
    const sub = BackHandler.addEventListener('hardwareBackPress', () => {
      if (subHeader) {
        subHeader.onBack();
        return true;
      }
      return false;
    });
    return () => sub.remove();
  }, [subHeader?.title, tab, kidsView, vocabView, gameTarget, chatPeerId, openBookId, bookSub]);

  if (!bootReady) {
    return (
      <SafeAreaProvider>
        <SafeAreaView style={[styles.root, { alignItems: 'center', justifyContent: 'center' }]}>
          <StatusBar style="dark" />
          <BrandMark size={44} />
        </SafeAreaView>
      </SafeAreaProvider>
    );
  }

  if (onboardingStep !== null) {
    return (
      <SafeAreaProvider>
        <I18nProvider
          sourceLang={activeLang}
          showNativeHints={showHints}
          showTranslit={social.profile.showTranslit ?? true}
          onChangePrefs={(patch) => saveProfile({ ...social.profile, ...patch })}
        >
          <StatusBar style="dark" />
          <OnboardingScreen
            initialStep={onboardingStep}
            initialProfile={social.profile}
            onCompleteGuest={completeGuestOnboarding}
            onCompleteEmailAuth={completeEmailOnboarding}
            onCancel={hasOnboarded ? () => setOnboardingStep(null) : undefined}
          />
        </I18nProvider>
      </SafeAreaProvider>
    );
  }

  return (
    <SafeAreaProvider>
      <I18nProvider
        sourceLang={activeLang}
        showNativeHints={showHints}
        showTranslit={social.profile.showTranslit ?? true}
        onChangePrefs={(patch) => saveProfile({ ...social.profile, ...patch })}
      >
        <SafeAreaView style={styles.root} edges={['top', 'bottom']}>
          <StatusBar style="dark" />

          {/* Single Unified App Header */}
          <View style={styles.header}>
            {subHeader ? (
              <View style={styles.subHeaderLeft}>
                <Pressable
                  style={styles.backBtn}
                  onPress={() => {
                    tapHaptic('light');
                    subHeader?.onBack();
                  }}
                  hitSlop={8}
                >
                  <IconArrowLeft size={17} color={COLORS.ink} />
                  <Text style={styles.backBtnText}>{uiTxt.back}</Text>
                </Pressable>
              {subHeader.avatarId ? (
                <View style={styles.headerAvatarWrap}>
                  <AvatarSvg id={subHeader.avatarId} size={30} />
                  {subHeader.online ? <View style={styles.headerOnlineDot} /> : null}
                </View>
              ) : null}
              <View style={{ flex: 1 }}>
                <Text style={styles.headerTitle} numberOfLines={1}>
                  {subHeader.title}
                </Text>
                {subHeader.subtitle ? (
                  <Text
                    style={[
                      styles.headerSub,
                      subHeader.subtitle === socialLoc.typingStatus && { color: COLORS.foundations, fontWeight: '700' },
                    ]}
                    numberOfLines={1}
                  >
                    {subHeader.subtitle}
                  </Text>
                ) : null}
              </View>
            </View>
          ) : (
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
          )}

          <View style={styles.headerRight}>
            {subHeader?.onRefresh ? (
              <Pressable
                style={styles.iconBtn}
                onPress={() => {
                  tapHaptic('light');
                  subHeader?.onRefresh?.();
                }}
                hitSlop={6}
              >
                <IconRefresh size={17} color={COLORS.foundations} />
              </Pressable>
            ) : !subHeader ? (
              <>
                <View style={styles.goalChip}>
                  <ProgressRing progress={dailyDone / Math.max(1, social.profile.dailyGoal)} size={16} />
                  <Text style={styles.goalText}>
                    {dailyDone}/{social.profile.dailyGoal}
                  </Text>
                </View>
                {tab === 'path' ? (
                  <Pressable
                    style={styles.iconBtn}
                    onPress={() => {
                      tapHaptic('light');
                      setSearchOpen(true);
                    }}
                    hitSlop={6}
                  >
                    <IconSearch size={18} color={COLORS.ink} />
                  </Pressable>
                ) : null}
              </>
            ) : null}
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
              onPracticeInChat={(phrase) => openChat(firstFriendId, phrase)}
              onLaunchUnitGame={(code) => {
                setGameTarget(code);
                setTab('games');
              }}
            />
          )}
          {tab === 'kids' && (
            <KidsScreen
              view={kidsView}
              completedCodes={completed}
              onChangeView={setKidsView}
              onCompleteStep={markComplete}
              onEarnXp={bumpActivityXp}
            />
          )}
          {tab === 'games' && (
            <GameHubScreen
              activeCode={gameTarget}
              completedCodes={completed}
              onSelectCode={setGameTarget}
              onMarkComplete={markComplete}
              onPracticeInChat={(phrase) => openChat(firstFriendId, phrase)}
            />
          )}
          {tab === 'vocabs' && (
            <VocabsScreen
              view={vocabView}
              onChangeView={setVocabView}
              onPracticeInChat={(phrase) => openChat(firstFriendId, phrase)}
            />
          )}
          {tab === 'friends' && (
            <FriendsScreen
              profile={social.profile}
              peers={social.peers}
              completedCount={completed.length}
              cloudSession={cloudSession}
              cloudLeaderRows={cloudLeaderRows}
              cloudStatus={cloudStatus}
              cloudError={cloudError}
              cloudSearchPeers={cloudSearchPeers}
              onSaveProfile={saveProfile}
              onRelationChange={changeRelation}
              onOpenChat={openChat}
              onOpenAuthGate={() => setOnboardingStep(9)}
              onReplayTour={() => setOnboardingStep(0)}
              onSyncNow={() => { void runCloudSync(); }}
              onSignOut={signOutCloud}
              onSearchCloud={searchCloud}
            />
          )}
          {tab === 'chat' && (
            <ChatScreen
              peers={social.peers}
              messages={social.messages}
              unread={social.unread}
              activePeerId={chatPeerId}
              activePrompt={chatPrompt}
              isPeerTyping={typingPeerId === chatPeerId}
              cloudActive={Boolean(cloudSession?.edgeUrl)}
              onSyncNow={() => { void runLightweightPull(); }}
              onClearPrompt={() => setChatPrompt(null)}
              onOpenFriends={() => setTab('friends')}
              onSelectPeer={openChat}
              onSend={sendMessage}
            />
          )}
          {tab === 'books' && (
            <LibraryScreen
              openBookId={openBookId}
              activeSubCode={bookSub?.code ?? null}
              completedCodes={completed}
              onSelectBook={(id) => {
                setBookSub(null);
                setOpenBookId(id);
              }}
              onSelectSub={setBookSub}
              onMarkComplete={markComplete}
              onOpenLevel1Games={() => setTab('games')}
              onPracticeInChat={(phrase) => openChat(firstFriendId, phrase)}
            />
          )}
        </View>

        {/* Native Bottom Tab Bar */}
        <View style={styles.tabBar}>
          {TAB_KEYS.map((t) => {
            const active = tab === t.id;
            const color = active ? COLORS.ink : COLORS.inkTertiary;
            const badge = t.id === 'chat' ? unreadCount : t.id === 'friends' ? reqCount : 0;
            return (
              <Pressable
                key={t.id}
                style={styles.tabBtn}
                onPress={() => {
                  tapHaptic('light');
                  if (t.id === tab) {
                    if (t.id === 'kids') setKidsView(null);
                    if (t.id === 'vocabs') setVocabView(null);
                    if (t.id === 'games') setGameTarget(null);
                    if (t.id === 'chat') setChatPeerId(null);
                    if (t.id === 'books') {
                      if (bookSub) setBookSub(null);
                      else setOpenBookId(null);
                    }
                  } else {
                    if (t.id !== 'games') setGameTarget(null);
                    if (t.id !== 'chat') setChatPeerId(null);
                    setTab(t.id);
                  }
                }}
              >
                <View style={[styles.tabIconWrap, active && styles.tabIconActive]}>
                  {t.id === 'path' && <IconRoute size={19} color={color} />}
                  {t.id === 'kids' && <IconKids size={19} color={color} />}
                  {t.id === 'games' && <IconPuzzle size={19} color={color} />}
                  {t.id === 'vocabs' && <IconCards size={19} color={color} />}
                  {t.id === 'friends' && <IconUsers size={19} color={color} />}
                  {t.id === 'chat' && <IconMessage size={19} color={color} />}
                  {t.id === 'books' && <IconBook size={19} color={color} />}
                  {badge > 0 && (
                    <View style={styles.badge}>
                      <Text style={styles.badgeText}>{badge}</Text>
                    </View>
                  )}
                </View>
                <Text
                  style={[styles.tabLabel, active && styles.tabLabelActive]}
                  numberOfLines={1}
                  adjustsFontSizeToFit
                  minimumFontScale={0.82}
                >
                  {uiTxt[t.labelKey]}
                </Text>
              </Pressable>
            );
          })}
        </View>
      </SafeAreaView>
      </I18nProvider>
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
  subHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1 },
  backBtn: {
    height: 34,
    paddingHorizontal: 10,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderDefault,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  backBtnText: { fontSize: 13, fontWeight: '700', color: COLORS.ink },
  headerTitle: { flexShrink: 1, fontSize: 15.5, fontWeight: '700', letterSpacing: -0.3, color: COLORS.ink },
  headerSub: { fontSize: 11, fontWeight: '500', color: COLORS.inkSecondary, marginTop: 0.5 },
  headerAvatarWrap: { position: 'relative' },
  headerOnlineDot: {
    position: 'absolute',
    right: -1,
    bottom: -1,
    width: 10,
    height: 10,
    borderRadius: 5,
    backgroundColor: '#16A34A',
    borderWidth: 1.5,
    borderColor: COLORS.canvas,
  },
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
  tabBtn: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 3, paddingHorizontal: 1 },
  tabIconWrap: { width: 32, height: 26, borderRadius: 13, alignItems: 'center', justifyContent: 'center' },
  tabIconActive: { backgroundColor: COLORS.muted },
  tabLabel: { fontSize: 9.2, fontWeight: '500', color: COLORS.inkTertiary },
  tabLabelActive: { fontWeight: '700', color: COLORS.ink },
  badge: { position: 'absolute', top: -2, right: 3, minWidth: 16, height: 16, borderRadius: 8, paddingHorizontal: 4, backgroundColor: COLORS.foundations, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.canvas },
  badgeText: { color: '#FFFFFF', fontSize: 9, fontWeight: '700' },
});
