import React, { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { PathScreen } from '../features/path/components/PathScreen';
import type { CurriculumUnit } from '../features/path/types';
import { useServices } from './AppProviders';
import { AppHeader } from './components/AppHeader';
import { BottomTabBar } from './components/BottomTabBar';
import { APP_TABS, type AppTab } from './navigation';

const UnitSheet = lazy(() =>
  import('../features/path/components/UnitSheet').then((m) => ({
    default: m.UnitSheet,
  }))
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
const FeaturePreviewScreen = lazy(() =>
  import('../features/roadmap/components/FeaturePreviewScreen').then((m) => ({
    default: m.FeaturePreviewScreen,
  }))
);

export const App: React.FC = () => {
  const { curriculum, progress, audio, haptics } = useServices();

  const tracks = useMemo(() => curriculum.getTracks(), [curriculum]);
  const chapters = useMemo(() => curriculum.getLevel1Chapters(), [curriculum]);
  const units = useMemo(() => curriculum.getLevel1Units(), [curriculum]);
  const books = useMemo(() => curriculum.getLibraryBooks(), [curriculum]);

  const [activeTab, setActiveTab] = useState<AppTab>('path');
  const [activeTrackId, setActiveTrackId] = useState<string>('level-1');
  const [selectedUnit, setSelectedUnit] = useState<CurriculumUnit | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [completedCodes, setCompletedCodes] = useState<Set<string>>(() =>
    progress.loadCompletedUnitCodes()
  );

  useEffect(() => {
    progress.saveCompletedUnitCodes(completedCodes);
  }, [progress, completedCodes]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        if (searchOpen) setSearchOpen(false);
        else if (selectedUnit) setSelectedUnit(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [searchOpen, selectedUnit]);

  const handleSelectTab = useCallback(
    (tab: AppTab) => {
      haptics.trigger('light');
      setActiveTab(tab);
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

  const handleMarkUnitDone = useCallback(
    (unitCode: string) => {
      setCompletedCodes((prev) => {
        if (prev.has(unitCode)) return prev;
        const next = new Set(prev);
        next.add(unitCode);
        return next;
      });
    },
    []
  );

  const handleSpeak = useCallback(
    (text: string) => {
      haptics.trigger('light');
      audio.speak(text);
    },
    [audio, haptics]
  );

  const currentTabMeta = APP_TABS.find((t) => t.id === activeTab) ?? APP_TABS[0];

  return (
    <div className="app-viewport">
      <div className="app-frame">
        <AppHeader
          activeTab={activeTab}
          title={currentTabMeta.headerTitle}
          dailyCompleted={Math.min(3, completedCodes.size)}
          dailyGoal={3}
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
                onSpeak={handleSpeak}
                onHaptic={(style) => haptics.trigger(style)}
                onMarkUnitComplete={handleMarkUnitDone}
                onBackToPath={() => handleSelectTab('path')}
              />
            </Suspense>
          )}

          {(activeTab === 'friends' || activeTab === 'chat') && (
            <Suspense fallback={null}>
              <FeaturePreviewScreen
                tab={activeTab}
                onGoToPath={() => handleSelectTab('path')}
                onInspectUnitOne={() => handleSelectTab('games')}
              />
            </Suspense>
          )}
        </main>

        <BottomTabBar activeTab={activeTab} onSelectTab={handleSelectTab} />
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
    </div>
  );
};
