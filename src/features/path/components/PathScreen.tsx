import React, { useMemo, useState } from 'react';
import { ChapterIcon, MechanicIcon } from '../../../design-system/icons/IconMappers';
import {
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconGrid,
  IconListPath,
  IconPlay,
} from '../../../design-system/icons/Icons';
import { GameLabSchematic } from '../../../design-system/icons/Illustrations';
import { GAME_MECHANIC_META } from '../data/level1';
import type { Chapter, ChapterId, CurriculumUnit, TrackTab } from '../types';

interface PathScreenProps {
  tracks: TrackTab[];
  chapters: Chapter[];
  units: CurriculumUnit[];
  activeTrackId: string;
  onSelectTrack: (trackId: string) => void;
  completedUnitCodes: Set<string>;
  selectedUnitCode: string | null;
  onSelectUnit: (unit: CurriculumUnit) => void;
  onOpenLibrary: () => void;
}

const chapterVars = (chapter: Chapter): React.CSSProperties =>
  ({
    '--ch-accent': chapter.accent,
    '--ch-soft': chapter.accentSoft,
    '--ch-border': chapter.accentBorder,
  }) as React.CSSProperties;

export const PathScreen: React.FC<PathScreenProps> = ({
  tracks,
  chapters,
  units,
  activeTrackId,
  onSelectTrack,
  completedUnitCodes,
  selectedUnitCode,
  onSelectUnit,
  onOpenLibrary,
}) => {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>('all');
  const [viewMode, setViewMode] = useState<'path' | 'grid'>('path');

  const activeTrack = tracks.find((t) => t.id === activeTrackId) ?? tracks[0];

  const unitsByChapter = useMemo(() => {
    const map = new Map<ChapterId, CurriculumUnit[]>();
    chapters.forEach((c) => map.set(c.id, []));
    units.forEach((unit) => {
      map.get(unit.chapterId)?.push(unit);
    });
    return map;
  }, [chapters, units]);

  const visibleChapters = useMemo(() => {
    if (chapterFilter === 'all') return chapters;
    return chapters.filter((c) => c.id === chapterFilter);
  }, [chapters, chapterFilter]);

  const currentUnit = useMemo(() => {
    return (
      units.find((u) => !completedUnitCodes.has(u.code)) ?? units[units.length - 1]
    );
  }, [units, completedUnitCodes]);

  const currentChapter =
    chapters.find((c) => c.id === currentUnit.chapterId) ?? chapters[0];

  const completedTotal = completedUnitCodes.size;
  const totalPct = Math.round((completedTotal / Math.max(1, units.length)) * 100);

  return (
    <div className="screen path-screen">
      {/* Horizontal Track Selector Strip */}
      <div className="track-strip no-scrollbar" role="tablist" aria-label="Course tracks">
        {tracks.map((tab) => {
          const active = tab.id === activeTrackId;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`track-pill ${active ? 'track-pill--active' : ''}`}
              onClick={() => onSelectTrack(tab.id)}
            >
              <span>{tab.shortLabel}</span>
              <span className="track-pill__meta mono">{tab.countLabel}</span>
            </button>
          );
        })}
      </div>

      {!activeTrack.ready ? (
        <section className="app-card preview-block">
          <span className="status-chip mono">{activeTrack.sourceFile}</span>
          <h1 className="preview-block__title">{activeTrack.label}</h1>
          <p className="preview-block__desc">{activeTrack.description}</p>
          <div className="preview-block__visual">
            <GameLabSchematic />
          </div>
          <ul className="check-list">
            <li>
              <span className="check-badge"><IconCheck size={12} /></span>
              <span>Source volume cataloged in Library</span>
            </li>
            <li>
              <span className="check-badge"><IconCheck size={12} /></span>
              <span>Compiles into tiny lazy JSON packs for instant load</span>
            </li>
          </ul>
          <div className="stack-actions">
            <button
              type="button"
              className="btn btn--primary btn--block"
              onClick={() => onSelectTrack('level-1')}
            >
              <span>Back to Level 1</span>
              <IconArrowRight size={15} />
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--block"
              onClick={onOpenLibrary}
            >
              <span>Open Library</span>
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Continue / Hero Card — thumb-friendly native app entry */}
          <section
            className="hero-card"
            style={chapterVars(currentChapter)}
            aria-label="Current unit"
          >
            <div className="hero-card__top">
              <span className="hero-card__eyebrow">
                <span className="hero-card__dot" aria-hidden="true" />
                <span>Level 1 · Chapter 0{currentChapter.index}</span>
              </span>
              <span className="hero-card__progress mono">
                {completedTotal}/{units.length} ({totalPct}%)
              </span>
            </div>

            <div className="hero-card__body">
              <h1 className="hero-card__title">
                Unit {currentUnit.code}: {currentUnit.title}
              </h1>
              <p className="hero-card__sub">{currentUnit.subtitle}</p>
            </div>

            <div className="progress-bar">
              <div
                className="progress-bar__fill"
                style={{ width: `${Math.max(totalPct, completedTotal > 0 ? 4 : 0)}%` }}
              />
            </div>

            <div className="hero-card__actions">
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => onSelectUnit(currentUnit)}
              >
                <IconPlay size={13} />
                <span>Continue Unit {currentUnit.code}</span>
              </button>
            </div>
          </section>

          {/* Horizontal Chapter Scroller + View Toggle */}
          <div className="controls-row">
            <div className="chapter-scroller no-scrollbar" role="group" aria-label="Filter chapters">
              <button
                type="button"
                className={`chip ${chapterFilter === 'all' ? 'chip--active' : ''}`}
                onClick={() => setChapterFilter('all')}
              >
                All · 48
              </button>
              {chapters.map((chapter) => {
                const list = unitsByChapter.get(chapter.id) ?? [];
                const done = list.filter((u) => completedUnitCodes.has(u.code)).length;
                const active = chapterFilter === chapter.id;
                return (
                  <button
                    key={chapter.id}
                    type="button"
                    className={`chip ${active ? 'chip--active' : ''}`}
                    style={chapterVars(chapter)}
                    onClick={() =>
                      setChapterFilter((prev) =>
                        prev === chapter.id ? 'all' : chapter.id
                      )
                    }
                  >
                    <span
                      className="chip__dot"
                      style={{ background: chapter.accent }}
                      aria-hidden="true"
                    />
                    <span>{chapter.shortTitle}</span>
                    <span className="chip__count mono">
                      {done}/{list.length}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="segmented" role="group" aria-label="Layout toggle">
              <button
                type="button"
                className={`segmented__btn ${viewMode === 'path' ? 'segmented__btn--active' : ''}`}
                onClick={() => setViewMode('path')}
                aria-label="Path view"
                aria-pressed={viewMode === 'path'}
              >
                <IconListPath size={15} />
              </button>
              <button
                type="button"
                className={`segmented__btn ${viewMode === 'grid' ? 'segmented__btn--active' : ''}`}
                onClick={() => setViewMode('grid')}
                aria-label="Grid view"
                aria-pressed={viewMode === 'grid'}
              >
                <IconGrid size={15} />
              </button>
            </div>
          </div>

          {/* Chapter Sections */}
          <div className="chapters-list">
            {visibleChapters.map((chapter) => {
              const list = unitsByChapter.get(chapter.id) ?? [];
              const done = list.filter((u) => completedUnitCodes.has(u.code)).length;
              const pct = list.length > 0 ? Math.round((done / list.length) * 100) : 0;

              return (
                <section
                  key={chapter.id}
                  className="chapter-section"
                  style={chapterVars(chapter)}
                >
                  <header className="chapter-head">
                    <span className="chapter-head__icon">
                      <ChapterIcon chapterId={chapter.id} size={17} />
                    </span>
                    <div className="chapter-head__text">
                      <div className="chapter-head__eyebrow">
                        <span>Chapter 0{chapter.index}</span>
                        <span className="mono">{chapter.unitRange}</span>
                      </div>
                      <h2 className="chapter-head__title">{chapter.title}</h2>
                    </div>
                    <span className="chapter-head__ratio mono">
                      {done}/{list.length}
                    </span>
                  </header>

                  <div className="chapter-head__bar">
                    <div
                      className="chapter-head__bar-fill"
                      style={{ width: `${pct}%` }}
                    />
                  </div>

                  {viewMode === 'path' ? (
                    <div className="unit-rail">
                      {list.map((unit) => {
                        const isDone = completedUnitCodes.has(unit.code);
                        const isCurrent = unit.code === currentUnit.code && !isDone;
                        const isSelected = unit.code === selectedUnitCode;

                        return (
                          <div key={unit.code} className="rail-item">
                            <span
                              className={`rail-node mono ${
                                isDone
                                  ? 'rail-node--done'
                                  : isCurrent
                                  ? 'rail-node--current'
                                  : ''
                              }`}
                              aria-hidden="true"
                            >
                              {isDone ? <IconCheck size={13} /> : unit.code}
                            </span>

                            <button
                              type="button"
                              className={`unit-row ${
                                isCurrent ? 'unit-row--current' : ''
                              } ${isSelected ? 'unit-row--selected' : ''}`}
                              onClick={() => onSelectUnit(unit)}
                            >
                              <div className="unit-row__main">
                                <div className="unit-row__tags">
                                  <span
                                    className={`kind-tag ${
                                      unit.kind === 'core'
                                        ? 'kind-tag--core'
                                        : 'kind-tag--vocab'
                                    }`}
                                  >
                                    {unit.kind === 'core' ? 'Core' : 'Vocab'}
                                  </span>
                                  {isCurrent && (
                                    <span className="next-tag">Next</span>
                                  )}
                                  <span className="unit-row__time mono">
                                    {unit.estimatedMinutes}m
                                  </span>
                                </div>
                                <h3 className="unit-row__title">{unit.title}</h3>
                                <p className="unit-row__sub">{unit.subtitle}</p>
                              </div>

                              <span className="unit-row__end">
                                <span
                                  className="mini-mechanics"
                                  aria-label="Game mechanics"
                                >
                                  {unit.mechanics.slice(0, 2).map((m) => (
                                    <span
                                      key={m}
                                      className="mini-mech"
                                      title={GAME_MECHANIC_META[m].label}
                                    >
                                      <MechanicIcon mechanic={m} size={12} />
                                    </span>
                                  ))}
                                </span>
                                <IconChevronRight size={15} />
                              </span>
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="unit-grid-2">
                      {list.map((unit) => {
                        const isDone = completedUnitCodes.has(unit.code);
                        const isCurrent = unit.code === currentUnit.code && !isDone;
                        return (
                          <button
                            key={unit.code}
                            type="button"
                            className={`unit-tile ${
                              isCurrent ? 'unit-tile--current' : ''
                            } ${
                              unit.code === selectedUnitCode
                                ? 'unit-tile--selected'
                                : ''
                            }`}
                            onClick={() => onSelectUnit(unit)}
                          >
                            <div className="unit-tile__top">
                              <span className="unit-tile__code mono">
                                {isDone && <IconCheck size={12} />}
                                <span>{unit.code}</span>
                              </span>
                              <span
                                className={`kind-tag ${
                                  unit.kind === 'core'
                                    ? 'kind-tag--core'
                                    : 'kind-tag--vocab'
                                }`}
                              >
                                {unit.kind === 'core' ? 'Core' : 'Vocab'}
                              </span>
                            </div>
                            <h3 className="unit-tile__title">{unit.title}</h3>
                            <span className="unit-tile__meta mono">
                              {unit.estimatedMinutes} min
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </section>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
};
