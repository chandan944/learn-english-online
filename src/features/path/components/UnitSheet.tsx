import React from 'react';
import { ChapterIcon, MechanicIcon } from '../../../design-system/icons/IconMappers';
import {
  IconArrowRight,
  IconCheck,
  IconMessage,
  IconVolume,
} from '../../../design-system/icons/Icons';
import { BottomSheet } from '../../../design-system/primitives/BottomSheet';
import { GAME_MECHANIC_META } from '../data/level1';
import type { Chapter, CurriculumUnit } from '../types';

interface UnitSheetProps {
  unit: CurriculumUnit | null;
  chapters: Chapter[];
  isCompleted: boolean;
  canSpeak: boolean;
  onSpeak: (text: string) => void;
  onClose: () => void;
  onToggleComplete: (unitCode: string) => void;
  onOpenGamePreview: () => void;
}

export const UnitSheet: React.FC<UnitSheetProps> = ({
  unit,
  chapters,
  isCompleted,
  canSpeak,
  onSpeak,
  onClose,
  onToggleComplete,
  onOpenGamePreview,
}) => {
  if (!unit) return null;

  const chapter = chapters.find((c) => c.id === unit.chapterId) ?? chapters[0];
  const accentVars = {
    '--ch-accent': chapter.accent,
    '--ch-soft': chapter.accentSoft,
    '--ch-border': chapter.accentBorder,
  } as React.CSSProperties;

  return (
    <BottomSheet
      open={Boolean(unit)}
      onClose={onClose}
      titleId="unit-sheet-title"
      accentVars={accentVars}
      headerLeft={
        <span className="chapter-badge">
          <ChapterIcon chapterId={chapter.id} size={13} />
          <span>Chapter 0{chapter.index}</span>
        </span>
      }
      footer={
        <div className="sheet-actions">
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => onToggleComplete(unit.code)}
          >
            <IconCheck size={14} />
            <span>{isCompleted ? 'Done' : 'Mark done'}</span>
          </button>
          <button
            type="button"
            className="btn btn--primary btn--grow"
            onClick={onOpenGamePreview}
          >
            <span>
              {['01', '02', '03', '04', '05'].includes(unit.code)
                ? `Play Unit ${unit.code}`
                : 'Open Game Hub'}
            </span>
            <IconArrowRight size={15} />
          </button>
        </div>
      }
    >
      <div className="unit-sheet__intro">
        <div className="unit-sheet__meta">
          <span className="mono">UNIT {unit.code}</span>
          <span
            className={`kind-tag ${
              unit.kind === 'core' ? 'kind-tag--core' : 'kind-tag--vocab'
            }`}
          >
            {unit.kind === 'core' ? 'Core Grammar' : 'Vocabulary'}
          </span>
          <span className="mono">{unit.estimatedMinutes} min</span>
        </div>

        <div className="unit-sheet__title-row">
          <h2 id="unit-sheet-title" className="unit-sheet__title">
            {unit.title}
          </h2>
          {canSpeak && (
            <button
              type="button"
              className="speak-btn"
              onClick={() => onSpeak(unit.title)}
              aria-label={`Pronounce ${unit.title}`}
              title="Listen with device voice (free, offline)"
            >
              <IconVolume size={16} />
            </button>
          )}
        </div>
        <p className="unit-sheet__sub">{unit.subtitle}</p>
      </div>

      {/* Spec */}
      <section className="sheet-section">
        <div className="sheet-label">
          <span>Curriculum Spec</span>
          <span className="mono">p. {unit.pageRef}</span>
        </div>
        <div className="spec-box">
          {unit.newLanguage && (
            <div className="spec-row">
              <span className="spec-row__k">Language</span>
              <span className="spec-row__v">{unit.newLanguage}</span>
            </div>
          )}
          {unit.vocabulary && (
            <div className="spec-row">
              <span className="spec-row__k">Vocabulary</span>
              <span className="spec-row__v">{unit.vocabulary}</span>
            </div>
          )}
          {unit.skill && (
            <div className="spec-row">
              <span className="spec-row__k">Outcome</span>
              <span className="spec-row__v">{unit.skill}</span>
            </div>
          )}
        </div>
      </section>

      {/* Modules */}
      <section className="sheet-section">
        <div className="sheet-label">
          <span>{unit.modules ? 'Visual Game Sequence' : 'Planned Mini-Games'}</span>
          <span className="mono">
            {unit.modules ? `${unit.modules.length} steps` : `${unit.mechanics.length} types`}
          </span>
        </div>
        <div className="module-stack">
          {unit.modules
            ? unit.modules.map((mod) => (
                <div key={mod.code} className="mod-row">
                  <span className="mod-row__icon">
                    <MechanicIcon mechanic={mod.mechanic} size={14} />
                  </span>
                  <div className="mod-row__body">
                    <div className="mod-row__head">
                      <span className="mod-row__title">{mod.title}</span>
                      <span className="mod-row__code mono">{mod.code}</span>
                    </div>
                    <p className="mod-row__desc">{mod.description}</p>
                  </div>
                </div>
              ))
            : unit.mechanics.map((m) => (
                <div key={m} className="mod-row">
                  <span className="mod-row__icon">
                    <MechanicIcon mechanic={m} size={14} />
                  </span>
                  <div className="mod-row__body">
                    <span className="mod-row__title">{GAME_MECHANIC_META[m].label}</span>
                    <p className="mod-row__desc">{GAME_MECHANIC_META[m].description}</p>
                  </div>
                </div>
              ))}
        </div>
      </section>

      {/* Social Prompt */}
      <section className="sheet-section">
        <div className="sheet-label">
          <span>Friend Chat Prompt</span>
          <span>Step 5</span>
        </div>
        <div className="prompt-box">
          <div className="prompt-box__head">
            <IconMessage size={13} />
            <span>Practice together</span>
          </div>
          <p className="prompt-box__quote">“{unit.chatPrompt}”</p>
        </div>
      </section>
    </BottomSheet>
  );
};
