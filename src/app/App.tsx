import React, { Suspense, lazy, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { PathScreen } from '../features/path/components/PathScreen';
import type { CurriculumUnit } from '../features/path/types';
import { buildPracticeReply } from '../features/social/data/starterPeers';
import {
  exportBackupJson,
  loadSocialState,
  saveSocialState,
} from '../features/social/store/localSocialStore';
import type { MyProfile, SocialState } from '../features/social/types';
import { firebaseAuthService, type AuthSessionUser } from '../services/firebase/firebaseAuth';
import { useServices } from './AppProviders';
import { AppHeader } from './components/AppHeader';
import { BottomTabBar } from './components/BottomTabBar';
import { APP_TABS, type AppTab } from './navigation';

const UnitSheet = lazy(() =>
  import('../features/path/components/UnitSheet').then((m) => ({ default: m.UnitSheet }))
);
const UnitSearchSheet = lazy(() =>
  import('../features/path/components/UnitSearchSheet').then((m) => ({
    default: m.UnitSearchSheet,
  }))
);
const LibraryScreen = lazy(() =>
  import('../features/library/components/LibraryScreen').then((m) => ({
    default: m.LibraryScreen,
  }))
);
const GameLabScreen = lazy(() =>
  import('../features/games/components/GameLabScreen').then((m) => ({
    default: m.GameLabScreen,
  }))
);
const FriendsScreen = lazy(() =>
  import('../features/social/components/FriendsScreen').then((m) => ({
    default: m.FriendsScreen,
  }))
);
const ChatScreen = lazy(() =>
  import('../features/social/components/ChatScreen').then((m) => ({
    default: m.ChatScreen,
  }))
);
const ProfileEditSheet = lazy(() =>
  import('../features/social/components/ProfileEditSheet').then((m) => ({
    default: m.ProfileEditSheet,
  }))
);
const AuthSheet = lazy(() =>
  import('../features/social/components/AuthSheet').then((m) => ({
    default: m.AuthSheet,
  }))
);

export const App: React.FC = () => {
  const { curriculum, progress, storage, audio, haptics } = useServices();

  const tracks = useMemo(() => curriculum.getTracks(), [curriculum]);
  const chapters = useMemo(() => curriculum.getLevel1Chapters(), [curriculum]);
  const units = useMemo(() => curriculum.getLevel1Units(), [curriculum]);
  const books = useMemo(() => curriculum.getLibraryBooks(), [curriculum]);

  const [activeTab, setActiveTab] = useState<AppTab>('path');
  const [activeTrackId, setActiveTrackId] = useState<string>('level-1');
  const [selectedUnit, setSelectedUnit] = useState<CurriculumUnit | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [editProfileOpen, setEditProfileOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [activeChatPeerId, setActiveChatPeerId] = useState<string | null>(null);
  const [launchGameUnit, setLaunchGameUnit] = useState<string | null>(null);
  const [completedCodes, setCompletedCodes] = useState<Set<string>>(() =>
    progress.loadCompletedUnitCodes()
  );
  const [social, setSocial] = useState<SocialState>(() => loadSocialState(storage));
  const replyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    progress.saveCompletedUnitCodes(completedCodes);
  }, [progress, completedCodes]);

  useEffect(() => {
    saveSocialState(storage, social);
  }, [storage, social]);

  useEffect(() => {
    return () => {
      if (replyTimerRef.current !== null) {
        window.clearTimeout(replyTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (authOpen) setAuthOpen(false);
        else if (editProfileOpen) setEditProfileOpen(false);
        else if (selectedUnit) setSelectedUnit(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, authOpen, editProfileOpen, selectedUnit]);

  const handleSelectTab = useCallback(
    (tab: AppTab) => {
      haptics.trigger('light');
      setActiveTab(tab);
      if (tab !== 'chat') setActiveChatPeerId(null);
      if (tab !== 'games') setLaunchGameUnit(null);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [haptics]
  );

  const handleSelectUnit = useCallback(
    (unit: CurriculumUnit) => {
      haptics.trigger('light');
      setSelectedUnit(unit);
    },
    [haptics]
  );

  const handleToggleComplete = useCallback(
    (unitCode: string) => {
      setCompletedCodes((prev) => {
        const next = new Set(prev);
        if (next.has(unitCode)) {
          next.delete(unitCode);
          haptics.trigger('light');
        } else {
          next.add(unitCode);
          haptics.trigger('success');
        }
        return next;
      });
    },
    [haptics]
  );

  const handleMarkUnitDone = useCallback((unitCode: string) => {
    setCompletedCodes((prev) => {
      if (prev.has(unitCode)) return prev;
      const next = new Set(prev);
      next.add(unitCode);
      return next;
    });
  }, []);

  const handleSpeak = useCallback(
    (text: string) => {
      haptics.trigger('light');
      audio.speak(text);
    },
    [audio, haptics]
  );

  const handleSaveProfile = useCallback(
    (patch: Pick<MyProfile, 'displayName' | 'handle' | 'avatarId' | 'dailyGoal' | 'bio'>) => {
      haptics.trigger('success');
      setSocial((prev) => ({
        ...prev,
        profile: { ...prev.profile, ...patch },
      }));
    },
    [haptics]
  );

  const handleAuthenticated = useCallback(
    (user: AuthSessionUser) => {
      haptics.trigger('success');
      setSocial((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          authUid: user.uid,
          email: user.email ?? undefined,
          displayName: user.displayName || prev.profile.displayName,
          isSignedIn: true,
        },
      }));
    },
    [haptics]
  );

  const handleSignOut = useCallback(async () => {
    await firebaseAuthService.signOut();
    haptics.trigger('light');
    setSocial((prev) => ({
      ...prev,
      profile: {
        ...prev.profile,
        authUid: undefined,
        email: undefined,
        isSignedIn: false,
      },
    }));
  }, [haptics]);

  const handleExportBackup = useCallback(() => {
    const content = exportBackupJson(social, completedCodes);
    const blob = new Blob([content], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'learn-english-online-backup.json';
    a.click();
    URL.revokeObjectURL(url);
    haptics.trigger('success');
  }, [social, completedCodes, haptics]);

  const handleUpdatePeerRelation = useCallback(
    (peerId: string, relation: 'friend' | 'outgoing' | 'suggested') => {
      haptics.trigger(relation === 'friend' ? 'success' : 'light');
      setSocial((prev) => ({
        ...prev,
        peers: prev.peers.map((p) => (p.id === peerId ? { ...p, relation } : p)),
      }));
    },
    [haptics]
  );

  const handleOpenChatWithPeer = useCallback(
    (peerId: string | null) => {
      haptics.trigger('light');
      setActiveTab('chat');
      setActiveChatPeerId(peerId);
      if (peerId) {
        setSocial((prev) => ({
          ...prev,
          unreadByPeer: { ...prev.unreadByPeer, [peerId]: 0 },
        }));
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    [haptics]
  );

  const handleSendMessage = useCallback(
    (peerId: string, body: string) => {
      const now = Date.now();
      haptics.trigger('light');
      setSocial((prev) => ({
        ...prev,
        messages: [
          ...prev.messages,
          { id: `m-${now}`, peerId, sender: 'me', body, createdAt: now },
        ],
      }));

      const peer = social.peers.find((p) => p.id === peerId);
      if (peer?.isDemoPeer) {
        if (replyTimerRef.current !== null) {
          window.clearTimeout(replyTimerRef.current);
        }
        replyTimerRef.current = window.setTimeout(() => {
          const replyText = buildPracticeReply(peer, body);
          const replyTime = Date.now();
          setSocial((prev) => ({
            ...prev,
            messages: [
              ...prev.messages,
              {
                id: `r-${replyTime}`,
                peerId,
                sender: 'peer',
                body: replyText,
                createdAt: replyTime,
              },
            ],
          }));
        }, 650);
      }
    },
    [social.peers, haptics]
  );

  const currentTabMeta = APP_TABS.find((t) => t.id === activeTab) ?? APP_TABS[0];
  const unreadChatCount = useMemo(
    () => Object.values(social.unreadByPeer).reduce((acc, n) => acc + n, 0),
    [social.unreadByPeer]
  );
  const pendingRequestsCount = useMemo(
    () => social.peers.filter((p) => p.relation === 'incoming').length,
    [social.peers]
  );

  return (
    <div className="app-viewport">
      <div className="app-frame">
        <AppHeader
          activeTab={activeTab}
          title={currentTabMeta.headerTitle}
          dailyCompleted={Math.min(social.profile.dailyGoal, completedCodes.size)}
          dailyGoal={social.profile.dailyGoal}
          onOpenSearch={() => setSearchOpen(true)}
          onGoHome={() => handleSelectTab('path')}
        />

        <main className="app-body">
          {activeTab === 'path' && (
            <PathScreen
              tracks={tracks}
              chapters={chapters}
              units={units}
              activeTrackId={activeTrackId}
              onSelectTrack={setActiveTrackId}
              completedUnitCodes={completedCodes}
              selectedUnitCode={selectedUnit?.code ?? null}
              onSelectUnit={handleSelectUnit}
              onOpenLibrary={() => handleSelectTab('library')}
            />
          )}

          {activeTab === 'library' && (
            <Suspense fallback={null}>
              <LibraryScreen books={books} />
            </Suspense>
          )}

          {activeTab === 'games' && (
            <Suspense fallback={null}>
              <GameLabScreen
                initialUnitCode={launchGameUnit}
                completedUnitCodes={completedCodes}
                onClearInitialUnit={() => setLaunchGameUnit(null)}
                onSpeak={handleSpeak}
                onHaptic={(style) => haptics.trigger(style)}
                onMarkUnitComplete={handleMarkUnitDone}
                onBackToPath={() => handleSelectTab('path')}
                onPracticeInChat={() => handleOpenChatWithPeer('peer-maya')}
              />
            </Suspense>
          )}

          {activeTab === 'friends' && (
            <Suspense fallback={null}>
              <FriendsScreen
                profile={social.profile}
                peers={social.peers}
                completedCount={completedCodes.size}
                onEditProfile={() => setEditProfileOpen(true)}
                onOpenAuth={() => setAuthOpen(true)}
                onSignOut={handleSignOut}
                onExportBackup={handleExportBackup}
                onAcceptRequest={(id) => handleUpdatePeerRelation(id, 'friend')}
                onDeclineRequest={(id) => handleUpdatePeerRelation(id, 'suggested')}
                onAddFriend={(id) => handleUpdatePeerRelation(id, 'outgoing')}
                onOpenChat={(id) => handleOpenChatWithPeer(id)}
              />
            </Suspense>
          )}

          {activeTab === 'chat' && (
            <Suspense fallback={null}>
              <ChatScreen
                peers={social.peers}
                messages={social.messages}
                unreadByPeer={social.unreadByPeer}
                activePeerId={activeChatPeerId}
                unitPrompt={units[0].chatPrompt}
                onSelectPeer={handleOpenChatWithPeer}
                onSendMessage={handleSendMessage}
                onSpeak={handleSpeak}
              />
            </Suspense>
          )}
        </main>

        <BottomTabBar
          activeTab={activeTab}
          unreadChatCount={unreadChatCount}
          pendingRequestsCount={pendingRequestsCount}
          onSelectTab={handleSelectTab}
        />
      </div>

      {selectedUnit && (
        <Suspense fallback={null}>
          <UnitSheet
            unit={selectedUnit}
            chapters={chapters}
            isCompleted={completedCodes.has(selectedUnit.code)}
            canSpeak={audio.isSupported()}
            onSpeak={handleSpeak}
            onClose={() => setSelectedUnit(null)}
            onToggleComplete={handleToggleComplete}
            onOpenGamePreview={() => {
              const target = ['01', '02', '03', '04', '05'].includes(selectedUnit.code)
                ? selectedUnit.code
                : null;
              setLaunchGameUnit(target);
              setSelectedUnit(null);
              handleSelectTab('games');
            }}
          />
        </Suspense>
      )}

      {searchOpen && (
        <Suspense fallback={null}>
          <UnitSearchSheet
            open={searchOpen}
            chapters={chapters}
            units={units}
            onClose={() => setSearchOpen(false)}
            onSelectUnit={(unit) => {
              setActiveTab('path');
              setActiveTrackId('level-1');
              handleSelectUnit(unit);
            }}
          />
        </Suspense>
      )}

      {editProfileOpen && (
        <Suspense fallback={null}>
          <ProfileEditSheet
            open={editProfileOpen}
            profile={social.profile}
            onClose={() => setEditProfileOpen(false)}
            onSave={handleSaveProfile}
          />
        </Suspense>
      )}

      {authOpen && (
        <Suspense fallback={null}>
          <AuthSheet
            open={authOpen}
            onClose={() => setAuthOpen(false)}
            onAuthenticated={handleAuthenticated}
          />
        </Suspense>
      )}
    </div>
  );
};
