import { useFonts } from 'expo-font';
import {
  Fraunces_600SemiBold,
  Fraunces_700Bold,
  Fraunces_800ExtraBold,
} from '@expo-google-fonts/fraunces';
import {
  JetBrainsMono_600SemiBold,
  JetBrainsMono_700Bold,
} from '@expo-google-fonts/jetbrains-mono';
import {
  PlusJakartaSans_400Regular,
  PlusJakartaSans_500Medium,
  PlusJakartaSans_600SemiBold,
  PlusJakartaSans_700Bold,
  PlusJakartaSans_800ExtraBold,
} from '@expo-google-fonts/plus-jakarta-sans';
import { StatusBar } from 'expo-status-bar';
import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Modal, BackHandler, Platform, Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { AvatarSvg, type AvatarId } from './src/components/AvatarSvg';
import {
  BrandMark,
  IconArrowLeft,
  IconBell,
  IconBook,
  IconCards,
  IconClose,
  IconFlame,
  IconGem,
  IconGridApps,
  IconHome,
  IconKids,
  IconMessage,
  IconPuzzle,
  IconRefresh,
  IconRoute,
  IconSearch,
  IconUsers,
} from './src/components/Icons';
import { loadJson, saveJson, tapHaptic } from './src/core/adapters';
import {
  getPendingCloudOutbox,
  initChatDatabase,
  loadMessagesFromDb,
  saveIncomingMessageIdempotent,
  saveOutgoingMessageLocal,
  upgradeMessagesStatusInDb,
} from './src/core/chatDb';
import { ChatSocketClient, isChatV2Enabled, registerEdgePushToken } from './src/core/chatSocket';
import {
  attachNotificationListeners,
  registerForChatPushNotifications,
  setActiveNotificationPeerId,
  unregisterChatPushToken,
} from './src/core/notifications';
import {
  authenticateFirebase,
  loadCloudSession,
  pullCloudDeltaOnly,
  saveCloudSession,
  searchCloudDirectory,
  sendCloudChat,
  sendCloudFriendAction,
  signInWithGoogleIdToken,
  syncCloudAll,
} from './src/core/cloudSync';
import { LIBRARY_BOOKS } from './src/data/books';
import {
  INITIAL_SOCIAL,
  LEGACY_BOT_IDS,
  type CloudSession,
  type MyProfile,
  type PeerProfile,
  type SocialData,
} from './src/data/social';
import { VOCAB_CATEGORIES } from './src/data/vocabs/registry';
import { ChatScreen } from './src/screens/ChatScreen';
import { FriendsScreen, type FriendsSection } from './src/screens/FriendsScreen';
import { GameHubScreen, getGameTitle } from './src/screens/GameHubScreen';
import { HomeScreen } from './src/screens/HomeScreen';
import { getKidsTitle, KidsScreen, type KidsView } from './src/screens/KidsScreen';
import { LibraryScreen } from './src/screens/LibraryScreen';
import { ONBOARDING_AUTH_STEP, OnboardingScreen } from './src/screens/OnboardingScreen';
import { PathScreen } from './src/screens/PathScreen';
import { VocabsScreen, type VocabView } from './src/screens/VocabsScreen';
import { getUiBundle, I18nProvider } from './src/i18n/I18nContext';
import { resolveLibraryBaseLocale, type BookId } from './src/i18n/curriculum/library.base';
import { resolveFriendsLocale, resolveSocialChatLocale } from './src/i18n/social.localized';
import { CATEGORY_TITLES_LOCALIZED } from './src/i18n/vocabs/registry.localized';
import { COLORS, FONTS, RADIUS } from './src/theme/tokens';

type TabId = 'home' | 'path' | 'kids' | 'games' | 'vocabs' | 'friends' | 'chat' | 'books';

const COMPLETED_KEY = 'leo.completed.v1';
const SOCIAL_KEY = 'leo.social.v1';
const ONBOARDED_KEY = 'leo.onboarded.v1';

const BOTTOM_TABS: Array<{
  id: 'home' | 'path' | 'vocabs' | 'kids' | 'chat';
  labelKey: 'tabHome' | 'tabPath' | 'tabVocabs' | 'tabKids' | 'tabChat';
}> = [
  { id: 'home', labelKey: 'tabHome' },
  { id: 'path', labelKey: 'tabPath' },
  { id: 'vocabs', labelKey: 'tabVocabs' },
  { id: 'kids', labelKey: 'tabKids' },
  { id: 'chat', labelKey: 'tabChat' },
];

const TAB_TITLE_KEYS: Record<
  TabId,
  'titleHome' | 'titlePath' | 'titleKids' | 'titleGames' | 'titleVocabs' | 'titleFriends' | 'titleChat' | 'titleBooks'
> = {
  home: 'titleHome',
  path: 'titlePath',
  kids: 'titleKids',
  games: 'titleGames',
  vocabs: 'titleVocabs',
  friends: 'titleFriends',
  chat: 'titleChat',
  books: 'titleBooks',
};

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
  useFonts({
    Fraunces_600SemiBold,
    Fraunces_700Bold,
    Fraunces_800ExtraBold,
    PlusJakartaSans_400Regular,
    PlusJakartaSans_500Medium,
    PlusJakartaSans_600SemiBold,
    PlusJakartaSans_700Bold,
    PlusJakartaSans_800ExtraBold,
    JetBrainsMono_600SemiBold,
    JetBrainsMono_700Bold,
  });
  const { width: winW } = useWindowDimensions();
  const menuCardW = Math.floor((winW - 40 - 12) / 2);
  const [tab, setTab] = useState<TabId>('home');
  const [friendsSection, setFriendsSection] = useState<FriendsSection>('friends');
  const [menuOpen, setMenuOpen] = useState(false);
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
  const cloudSessionRef = useRef<CloudSession | null>(null);
  const openChatRef = useRef<(peerId: string | null, prompt?: string) => void>(() => {});
  const sqliteReadyRef = useRef(false);
  const socketRef = useRef<ChatSocketClient | null>(null);
  const [v2Fallback, setV2Fallback] = useState(false);
  const chatV2Active = isChatV2Enabled() && !v2Fallback;

  useEffect(() => {
    return () => {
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
      const mergedPeers = (remotePeers ?? prev.peers).filter((p) => !LEGACY_BOT_IDS.has(p.id));
      const samePeers = !remotePeers || peersEqual(prev.peers, mergedPeers);
      const needsFriendRefresh =
        !remotePeers &&
        added.some((m) => {
          const p = mergedPeers.find((x) => x.id === m.peerId);
          return !p || p.relation !== 'friend';
        });
      if (needsFriendRefresh) {
        setTimeout(() => {
          void runLightweightPull();
        }, 50);
      }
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
      socketRef.current?.updateSession(res.session);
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
      socketRef.current?.updateSession(res.session);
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
      const cleanPeers = s.peers.filter((p) => !LEGACY_BOT_IDS.has(p.id));
      const cleanMsgs = s.messages.filter((m) => !LEGACY_BOT_IDS.has(m.peerId));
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
        resolvedMsgs = await loadMessagesFromDb();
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

  const flushPendingViaHttp = async (session: CloudSession) => {
    const outbox = await getPendingCloudOutbox();
    let activeSession = session;
    for (const msg of outbox) {
      try {
        const res = await sendCloudChat(activeSession, msg.id, msg.peerId, msg.body);
        activeSession = res.session;
        if (sqliteReadyRef.current) {
          await upgradeMessagesStatusInDb([msg.id], 'sent');
        }
        setSocial((prev) => ({
          ...prev,
          messages: prev.messages.map((m) =>
            m.id === msg.id && m.status === 'pending' ? { ...m, status: 'sent' } : m
          ),
        }));
      } catch {
        break;
      }
    }
    if (activeSession !== session) {
      setCloudSession(activeSession);
      void saveCloudSession(activeSession);
    }
  };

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
      onFallbackNeeded: () => {
        setV2Fallback(true);
        void flushPendingViaHttp(cloudSession);
      },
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
      void Promise.resolve().then(() => runCloudSync());
      const id = setInterval(() => {
        void runCloudSync();
      }, 30000);
      return () => clearInterval(id);
    }
    return undefined;
  }, [tab, cloudSession?.uid, cloudSession?.edgeUrl, chatV2Active]);

  useEffect(() => {
    if (!bootReady) return undefined;
    return attachNotificationListeners({
      onOpenSender: (senderId) => {
        openChatRef.current(senderId);
        socketRef.current?.ensureConnected();
        void runLightweightPull();
      },
      onTokenRotated: (nextToken) => {
        const cur = cloudSessionRef.current;
        if (!cur?.edgeUrl || cur.pushToken === nextToken) return;
        const platform = Platform.OS === 'ios' ? 'ios' : 'android';
        void registerEdgePushToken(cur, nextToken, platform)
          .then(() => {
            const updated: CloudSession = { ...cur, pushToken: nextToken };
            setCloudSession(updated);
            return saveCloudSession(updated);
          })
          .catch(() => {});
      },
    });
  }, [bootReady]);

  useEffect(() => {
    if (!bootReady || !hasOnboarded || onboardingStep !== null || !cloudSession?.edgeUrl) {
      return;
    }
    let cancelled = false;
    void registerForChatPushNotifications(cloudSession).then((updated) => {
      if (!cancelled && updated.pushToken && updated.pushToken !== cloudSession.pushToken) {
        setCloudSession(updated);
      }
    });
    return () => {
      cancelled = true;
    };
  }, [bootReady, hasOnboarded, onboardingStep, cloudSession?.uid, cloudSession?.edgeUrl]);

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
      const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
      void saveJson(SOCIAL_KEY, stored);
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
    setSocial((prev) => {
      const next = { ...prev, profile };
      const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
      void saveJson(SOCIAL_KEY, stored);
      return next;
    });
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
      const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
      void saveJson(SOCIAL_KEY, stored);
      return next;
    });
    if (cloudSession?.edgeUrl) {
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
      const session = await authenticateFirebase({
        mode,
        email,
        password,
        displayName: mode === 'signup' ? profilePatch.displayName : undefined,
      });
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

  const completeGoogleOnboarding = async (
    googleIdToken: string,
    profilePatch: MyProfile,
    suggestedName?: string | null
  ): Promise<string | null> => {
    try {
      const session = await signInWithGoogleIdToken(googleIdToken);
      const resolvedName =
        profilePatch.displayName && profilePatch.displayName !== 'Learner'
          ? profilePatch.displayName
          : suggestedName?.trim() || session.displayName || profilePatch.displayName;
      const finalProfile: MyProfile = {
        ...profilePatch,
        displayName: resolvedName,
      };
      await saveCloudSession(session);
      setCloudSession(session);
      const nextSocial: SocialData = { ...social, profile: finalProfile };
      persistSocial(nextSocial);
      setHasOnboarded(true);
      void saveJson(ONBOARDED_KEY, true);
      if (session.edgeUrl) {
        void runCloudSync(session, finalProfile, completed);
      }
      setOnboardingStep(null);
      return null;
    } catch (e) {
      const fallback = resolveFriendsLocale(profilePatch.sourceLang ?? 'en').unableSignIn;
      return e instanceof Error ? e.message : fallback;
    }
  };

  const signOutCloud = () => {
    const prev = cloudSession;
    setCloudSession(null);
    setCloudLeaderRows([]);
    setCloudSearchPeers([]);
    setCloudStatus('offline');
    setCloudError(null);
    void unregisterChatPushToken(prev);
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
    if (peerId) {
      setSocial((prev) => {
        if (!prev.unread[peerId]) return prev;
        const next: SocialData = { ...prev, unread: { ...prev.unread, [peerId]: 0 } };
        const stored: SocialData = sqliteReadyRef.current ? { ...next, messages: [] } : next;
        void saveJson(SOCIAL_KEY, stored);
        return next;
      });
    }
  };

  useEffect(() => {
    const activePeer = tab === 'chat' ? chatPeerId : null;
    activeChatRef.current = activePeer;
    setActiveNotificationPeerId(activePeer);
    cloudSessionRef.current = cloudSession;
    openChatRef.current = openChat;
  });

  const sendMessage = (peerId: string, body: string) => {
    const now = Date.now();
    const msgId = `m-${now}-${Math.random().toString(36).slice(2, 6)}`;
    const today = new Date().toISOString().slice(0, 10);
    const outMsg: SocialData['messages'][number] = {
      id: msgId,
      peerId,
      sender: 'me',
      body,
      createdAt: now,
      status: 'pending',
    };
    if (sqliteReadyRef.current) {
      void saveOutgoingMessageLocal(outMsg);
    }
    setSocial((prev) => {
      const nextProfile: MyProfile = {
        ...prev.profile,
        xp: (prev.profile.xp ?? completed.length * 50) + 10,
        streakDays:
          prev.profile.lastStudyDate === today
            ? prev.profile.streakDays ?? 1
            : (prev.profile.streakDays ?? 0) + 1,
        lastStudyDate: today,
      };
      const updated: SocialData = {
        ...prev,
        profile: nextProfile,
        messages: [...prev.messages, outMsg],
      };
      const stored: SocialData = sqliteReadyRef.current ? { ...updated, messages: [] } : updated;
      void saveJson(SOCIAL_KEY, stored);
      return updated;
    });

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

  const visiblePeers = useMemo(
    () => social.peers.filter((p) => !LEGACY_BOT_IDS.has(p.id)),
    [social.peers]
  );
  const visibleMessages = useMemo(
    () => social.messages.filter((m) => !LEGACY_BOT_IDS.has(m.peerId)),
    [social.messages]
  );
  const firstFriendId = visiblePeers.find((p) => p.relation === 'friend')?.id ?? null;

  const unreadCount = useMemo(
    () =>
      Object.entries(social.unread).reduce(
        (a, [k, v]) => (LEGACY_BOT_IDS.has(k) ? a : a + v),
        0
      ),
    [social.unread]
  );
  const reqCount = useMemo(
    () => visiblePeers.filter((p) => p.relation === 'incoming').length,
    [visiblePeers]
  );
  const activeLang = social.profile.sourceLang ?? 'en';
  const showHints = social.profile.showNativeHints ?? true;
  const uiTxt = getUiBundle(activeLang);
  const socialLoc = resolveSocialChatLocale(activeLang);
  const friendsLoc = resolveFriendsLocale(activeLang);

  const titleKey = TAB_TITLE_KEYS[tab];
  const currentTitle = titleKey ? uiTxt[titleKey] : friendsLoc.appTitleFallback;
  const myXp = social.profile.xp ?? Math.max(120, completed.length * 50);
  const myStreak = social.profile.streakDays ?? 1;
  const isSecondaryRoot = tab === 'games' || tab === 'books' || tab === 'friends';

  const handleChatSyncNow = () => {
    if (v2Fallback && isChatV2Enabled()) {
      setV2Fallback(false);
    } else {
      socketRef.current?.ensureConnected();
    }
    void runLightweightPull();
  };

  const openFriendsTab = (section: FriendsSection = 'friends') => {
    setFriendsSection(section);
    setTab('friends');
  };

  let subHeader: {
    title: string;
    subtitle?: string;
    avatarId?: AvatarId;
    online?: boolean;
    onBack: () => void;
    canRefresh?: boolean;
  } | null = null;
  if (tab === 'kids' && kidsView) {
    subHeader = {
      title: getKidsTitle(kidsView, activeLang, showHints),
      onBack: () =>
        setKidsView((prev) =>
          prev?.mode === 'dictChapter' && prev.fromSectionId
            ? { mode: 'dictSection', sectionId: prev.fromSectionId }
            : null
        ),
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
      onBack: () => {
        const isGrammarNode = gameTarget.startsWith('G');
        setGameTarget(null);
        if (isGrammarNode) setTab('path');
      },
    };
  } else if (tab === 'chat' && chatPeerId) {
    const peer = social.peers.find((p) => p.id === chatPeerId);
    const peerTitle = peer ? peer.displayName : socialLoc.chatFallbackTitle;
    subHeader = {
      title: peerTitle,
      subtitle: peer
        ? peer.isCloud
          ? `${socialLoc.onlineStatus} · ${peer.handle}`
          : peer.handle
        : undefined,
      avatarId: peer?.avatarId,
      online: Boolean(peer?.isCloud),
      onBack: () => setChatPeerId(null),
      canRefresh: Boolean(cloudSession?.edgeUrl),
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
      if (tab !== 'home') {
        setTab('home');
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
            onCompleteGoogleAuth={completeGoogleOnboarding}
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

          {/* Single Unified Top Utility Header */}
          <View style={styles.header}>
            {subHeader ? (
              <View style={styles.subHeaderLeft}>
                <Pressable
                  style={styles.backCircleBtn}
                  onPress={() => {
                    tapHaptic('light');
                    subHeader?.onBack();
                  }}
                  hitSlop={8}
                >
                  <IconArrowLeft size={17} color={COLORS.ink} />
                </Pressable>
                {subHeader.avatarId ? (
                  <View style={styles.headerAvatarWrap}>
                    <AvatarSvg id={subHeader.avatarId} size={30} />
                    {subHeader.online ? <View style={styles.headerOnlineDot} /> : null}
                  </View>
                ) : null}
                <View style={{ flex: 1, minWidth: 0 }}>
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
            ) : isSecondaryRoot ? (
              <View style={styles.subHeaderLeft}>
                <Pressable
                  style={styles.backCircleBtn}
                  onPress={() => {
                    tapHaptic('light');
                    setTab('home');
                  }}
                  hitSlop={8}
                >
                  <IconArrowLeft size={17} color={COLORS.ink} />
                </Pressable>
                <Text style={styles.headerTitle} numberOfLines={1}>
                  {currentTitle}
                </Text>
              </View>
            ) : tab === 'home' ? (
              <Pressable
                style={styles.circleUtilityBtn}
                onPress={() => {
                  tapHaptic('light');
                  setMenuOpen(true);
                }}
                hitSlop={8}
              >
                <IconGridApps size={18} color={COLORS.ink} />
              </Pressable>
            ) : (
              <View style={styles.brand}>
                <BrandMark size={26} />
                <Text style={styles.headerTitle} numberOfLines={1}>
                  {currentTitle}
                </Text>
              </View>
            )}

            <View style={styles.headerRight}>
              {subHeader?.canRefresh ? (
                <Pressable
                  style={styles.circleUtilityBtn}
                  onPress={() => {
                    tapHaptic('light');
                    handleChatSyncNow();
                  }}
                  hitSlop={6}
                >
                  <IconRefresh size={17} color={COLORS.foundations} />
                </Pressable>
              ) : (
                <>
                  {tab === 'home' ? (
                    <Pressable
                      style={styles.statHeaderPill}
                      onPress={() => {
                        tapHaptic('light');
                        openFriendsTab('ranks');
                      }}
                    >
                      <IconFlame size={16} />
                      <Text style={styles.statHeaderTxt}>{myStreak}</Text>
                      <View style={styles.statHeaderSep} />
                      <IconGem size={15} />
                      <Text style={styles.statHeaderTxt}>{myXp}</Text>
                    </Pressable>
                  ) : (
                    <Pressable
                      style={styles.gemPill}
                      onPress={() => {
                        tapHaptic('light');
                        openFriendsTab('ranks');
                      }}
                    >
                      <IconGem size={15} />
                      <Text style={styles.statHeaderTxt}>{myXp}</Text>
                    </Pressable>
                  )}

                  {tab === 'path' && !subHeader ? (
                    <Pressable
                      style={styles.circleUtilityBtn}
                      onPress={() => {
                        tapHaptic('light');
                        setSearchOpen(true);
                      }}
                      hitSlop={6}
                    >
                      <IconSearch size={17} color={COLORS.ink} />
                    </Pressable>
                  ) : null}

                  {tab === 'home' && !subHeader ? (
                    <Pressable
                      style={styles.circleUtilityBtn}
                      onPress={() => {
                        tapHaptic('light');
                        openFriendsTab('friends');
                      }}
                      hitSlop={6}
                    >
                      <IconBell size={17} color={COLORS.ink} />
                      {reqCount > 0 ? <View style={styles.notifyDot} /> : null}
                    </Pressable>
                  ) : null}
                </>
              )}
            </View>
          </View>

        {/* Active Screen */}
        <View style={styles.body}>
          {tab === 'home' && (
            <HomeScreen
              profile={social.profile}
              completedCodes={completed}
              onContinueLesson={(code) => {
                setGameTarget(code);
                setTab('games');
              }}
              onOpenFriends={(section) => openFriendsTab(section ?? 'friends')}
              onOpenVocabTopic={(catId) => {
                setVocabView({ mode: 'topic', catId });
                setTab('vocabs');
              }}
              onOpenPath={() => setTab('path')}
            />
          )}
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
              onExitToPath={() => {
                setGameTarget(null);
                setTab('path');
              }}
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
              peers={visiblePeers}
              completedCount={completed.length}
              cloudSession={cloudSession}
              cloudLeaderRows={cloudLeaderRows}
              cloudStatus={cloudStatus}
              cloudError={cloudError}
              cloudSearchPeers={cloudSearchPeers}
              activeSection={friendsSection}
              onChangeSection={setFriendsSection}
              onSaveProfile={saveProfile}
              onRelationChange={changeRelation}
              onOpenChat={openChat}
              onOpenAuthGate={() => setOnboardingStep(ONBOARDING_AUTH_STEP)}
              onReplayTour={() => setOnboardingStep(0)}
              onSyncNow={() => { void runCloudSync(); }}
              onSignOut={signOutCloud}
              onSearchCloud={searchCloud}
            />
          )}
          {tab === 'chat' && (
            <ChatScreen
              peers={visiblePeers}
              messages={visibleMessages}
              unread={social.unread}
              activePeerId={LEGACY_BOT_IDS.has(chatPeerId ?? '') ? null : chatPeerId}
              activePrompt={chatPrompt}
              cloudActive={Boolean(cloudSession?.edgeUrl)}
              onSyncNow={() => {
                if (v2Fallback && isChatV2Enabled()) {
                  setV2Fallback(false);
                } else {
                  socketRef.current?.ensureConnected();
                }
                void runLightweightPull();
              }}
              onClearPrompt={() => setChatPrompt(null)}
              onOpenFriends={() => openFriendsTab('friends')}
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

        {/* Floating Pill Bottom Navigation Bar */}
        {!subHeader && (
          <View style={styles.floatingNavTray}>
            <View style={styles.floatingNavPill}>
              {BOTTOM_TABS.map((t) => {
                const active = tab === t.id;
                const color = active ? COLORS.emeraldBtn : COLORS.inkTertiary;
                const badge = t.id === 'chat' ? unreadCount : 0;
                return (
                  <Pressable
                    key={t.id}
                    style={styles.tabBtn}
                    onPress={() => {
                      tapHaptic('light');
                      if (t.id === tab) {
                        if (t.id === 'kids') setKidsView(null);
                        if (t.id === 'vocabs') setVocabView(null);
                        if (t.id === 'chat') setChatPeerId(null);
                      } else {
                        if (t.id !== 'chat') setChatPeerId(null);
                        setGameTarget(null);
                        setTab(t.id);
                      }
                    }}
                  >
                    <View style={[styles.tabIconWrap, active && styles.tabIconActive]}>
                      {t.id === 'home' && <IconHome size={19} color={color} />}
                      {t.id === 'path' && <IconRoute size={19} color={color} />}
                      {t.id === 'vocabs' && <IconCards size={19} color={color} />}
                      {t.id === 'kids' && <IconKids size={19} color={color} />}
                      {t.id === 'chat' && <IconMessage size={19} color={color} />}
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
                      minimumFontScale={0.75}
                      maxFontSizeMultiplier={1.15}
                    >
                      {uiTxt[t.labelKey]}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          </View>
        )}

        {/* Quick Learning Hub Menu (accessible from top-left Grid Icon) */}
        <Modal
          visible={menuOpen}
          transparent
          animationType="fade"
          onRequestClose={() => setMenuOpen(false)}
        >
          <View style={styles.menuBackdrop}>
            <Pressable style={{ flex: 1 }} onPress={() => setMenuOpen(false)} />
            <View style={styles.menuSheet}>
              <View style={styles.menuHead}>
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, flex: 1, minWidth: 0 }}>
                  <BrandMark size={24} />
                  <Text style={styles.menuTitle} numberOfLines={1}>{uiTxt.menuTitle}</Text>
                </View>
                <Pressable onPress={() => setMenuOpen(false)} hitSlop={10}>
                  <IconClose size={20} color={COLORS.ink} />
                </Pressable>
              </View>
              <ScrollView bounces={false} showsVerticalScrollIndicator={false}>
                <View style={styles.menuGrid}>
                  {[
                    {
                      id: 'games',
                      title: uiTxt.titleGames,
                      sub: uiTxt.homeQuickGamesSub,
                      bg: '#EDE9FE',
                      fg: '#6D28D9',
                      icon: <IconPuzzle size={20} color="#6D28D9" />,
                      onPress: () => { setGameTarget(null); setTab('games'); },
                    },
                    {
                      id: 'books',
                      title: uiTxt.titleBooks,
                      sub: uiTxt.homeQuickBooksSub,
                      bg: '#DBEAFE',
                      fg: '#1D4ED8',
                      icon: <IconBook size={20} color="#1D4ED8" />,
                      onPress: () => { setBookSub(null); setOpenBookId(null); setTab('books'); },
                    },
                    {
                      id: 'cafe',
                      title: uiTxt.homeQuickCafeTitle,
                      sub: uiTxt.homeQuickCafeSub,
                      bg: '#DCFCE7',
                      fg: '#15803D',
                      icon: <IconMessage size={20} color="#15803D" />,
                      onPress: () => { setGameTarget('SIM-CAFE'); setTab('games'); },
                    },
                    {
                      id: 'friends',
                      title: uiTxt.homeQuickFriendsTitle,
                      sub: uiTxt.homeQuickFriendsSub,
                      bg: '#FCE7F3',
                      fg: '#BE185D',
                      icon: <IconUsers size={20} color="#BE185D" />,
                      onPress: () => openFriendsTab('friends'),
                    },
                  ].map((item) => (
                    <Pressable
                      key={item.id}
                      style={[styles.menuCard, { width: menuCardW }]}
                      onPress={() => {
                        tapHaptic('light');
                        setMenuOpen(false);
                        item.onPress();
                      }}
                    >
                      <View style={[styles.menuIconWrap, { backgroundColor: item.bg }]}>
                        {item.icon}
                      </View>
                      <Text style={styles.menuCardTitle} numberOfLines={2}>{item.title}</Text>
                      <Text style={styles.menuCardSub} numberOfLines={2}>{item.sub}</Text>
                    </Pressable>
                  ))}
                </View>
              </ScrollView>
            </View>
          </View>
        </Modal>
      </SafeAreaView>
      </I18nProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: COLORS.canvas },
  header: {
    minHeight: 58,
    paddingHorizontal: 20,
    paddingVertical: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
    backgroundColor: 'transparent',
  },
  brand: { flexDirection: 'row', alignItems: 'center', gap: 9, flex: 1, minWidth: 0 },
  subHeaderLeft: { flexDirection: 'row', alignItems: 'center', gap: 10, flex: 1, minWidth: 0 },
  backCircleBtn: {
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
  circleUtilityBtn: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    alignItems: 'center',
    justifyContent: 'center',
    position: 'relative',
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  notifyDot: {
    position: 'absolute',
    top: 7,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: COLORS.emeraldBtn,
    borderWidth: 1.5,
    borderColor: '#FFFFFF',
  },
  headerTitle: { fontFamily: FONTS.sansExtra, flexShrink: 1, fontSize: 17, letterSpacing: -0.3, color: COLORS.inkHeading },
  headerSub: { fontFamily: FONTS.sansMed, fontSize: 11, color: COLORS.inkSecondary, marginTop: 0.5 },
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
  headerRight: { flexDirection: 'row', alignItems: 'center', gap: 8, flexShrink: 0 },
  statHeaderPill: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  gemPill: {
    height: 36,
    paddingHorizontal: 12,
    borderRadius: RADIUS.pill,
    backgroundColor: COLORS.elevated,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  statHeaderTxt: { fontFamily: FONTS.monoBold, fontSize: 13, color: COLORS.inkHeading },
  statHeaderSep: { width: 1, height: 14, backgroundColor: COLORS.borderSubtle, marginHorizontal: 2 },
  body: { flex: 1 },
  floatingNavTray: {
    paddingHorizontal: 16,
    paddingTop: 6,
    paddingBottom: 12,
    backgroundColor: COLORS.canvas,
  },
  floatingNavPill: {
    minHeight: 64,
    flexDirection: 'row',
    backgroundColor: COLORS.elevated,
    borderRadius: 32,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    paddingHorizontal: 10,
    paddingVertical: 6,
    shadowColor: '#0F291E',
    shadowOffset: { width: 0, height: 6 },
    shadowOpacity: 0.1,
    shadowRadius: 14,
    elevation: 7,
  },
  tabBtn: { flex: 1, minWidth: 0, alignItems: 'center', justifyContent: 'center', gap: 2, paddingHorizontal: 2 },
  tabIconWrap: { width: 42, height: 28, borderRadius: 14, alignItems: 'center', justifyContent: 'center' },
  tabIconActive: { backgroundColor: COLORS.foundationsSoft },
  tabLabel: { fontFamily: FONTS.sansSemi, fontSize: 10.5, lineHeight: 14, color: COLORS.inkTertiary, textAlign: 'center' },
  tabLabelActive: { fontFamily: FONTS.sansExtra, color: COLORS.emeraldBtnEdge },
  badge: { position: 'absolute', top: -3, right: 0, minWidth: 16, height: 16, borderRadius: 8, paddingHorizontal: 4, backgroundColor: COLORS.emeraldBtn, alignItems: 'center', justifyContent: 'center', borderWidth: 1.5, borderColor: COLORS.elevated },
  badgeText: { fontFamily: FONTS.monoBold, color: '#FFFFFF', fontSize: 9 },
  menuBackdrop: { flex: 1, backgroundColor: 'rgba(15,41,30,0.42)', justifyContent: 'flex-end' },
  menuSheet: {
    maxHeight: '85%',
    backgroundColor: COLORS.elevated,
    borderTopLeftRadius: 26,
    borderTopRightRadius: 26,
    padding: 20,
    paddingBottom: 32,
    gap: 16,
  },
  menuHead: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  menuTitle: { fontFamily: FONTS.display, fontSize: 20, color: COLORS.inkHeading },
  menuGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: 12 },
  menuCard: {
    backgroundColor: COLORS.canvas,
    borderRadius: RADIUS.lg,
    borderWidth: 1,
    borderColor: COLORS.borderSubtle,
    padding: 15,
    gap: 8,
  },
  menuIconWrap: { width: 40, height: 40, borderRadius: 12, alignItems: 'center', justifyContent: 'center' },
  menuCardTitle: { fontFamily: FONTS.sansExtra, fontSize: 14, lineHeight: 20, color: COLORS.inkHeading },
  menuCardSub: { fontFamily: FONTS.sans, fontSize: 11.5, lineHeight: 16, color: COLORS.inkSecondary },
});
