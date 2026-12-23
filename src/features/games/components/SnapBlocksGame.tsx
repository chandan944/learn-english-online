import React, { useState } from 'react';
import { IconCheck } from '../../../design-system/icons/Icons';
import type { SnapGoal, SnapTile } from '../types';

interface SnapBlocksGameProps {
  goals: SnapGoal[];
  tray: {
    subjects: SnapTile[];
    verbs: SnapTile[];
    names: SnapTile[];
  };
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onComplete: () => void;
}

export const SnapBlocksGame: React.FC<SnapBlocksGameProps> = ({
  goals,
  tray,
  onSpeak,
  onHaptic,
  onComplete,
}) => {
  const [goalIndex, setGoalIndex] = useState(0);
  const [subject, setSubject] = useState<string | null>(null);
  const [verb, setVerb] = useState<string | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [shake, setShake] = useState(false);
  const [status, setStatus] = useState<'idle' | 'wrong' | 'matched'>('idle');

  const goal = goals[goalIndex];
  const isLastGoal = goalIndex >= goals.length - 1;

  const checkMatch = () => {
    if (!subject || !verb || !name) return;
    const expectedVerb = goal.validVerbForSubject[subject];
    const isExact =
      subject === goal.subject && verb === goal.verb && name === goal.name;

    if (isExact && verb === expectedVerb) {
      setStatus('matched');
      onHaptic('success');
      onSpeak(`${subject} ${verb} ${name}`);
    } else {
      setStatus('wrong');
      setShake(true);
      onHaptic('light');
      window.setTimeout(() => setShake(false), 360);
    }
  };

  const resetForNext = () => {
    if (isLastGoal) {
      onComplete();
      return;
    }
    setGoalIndex((prev) => prev + 1);
    setSubject(null);
    setVerb(null);
    setName(null);
    setStatus('idle');
  };

  const pick = (role: 'subject' | 'verb' | 'name', label: string) => {
    if (status === 'matched') return;
    setStatus('idle');
    onHaptic('light');
    if (role === 'subject') setSubject(label);
    if (role === 'verb') setVerb(label);
    if (role === 'name') setName(label);
  };

  const readyToCheck = Boolean(subject && verb && name);
  const wrongHint =
    subject && verb && goal.validVerbForSubject[subject] !== verb
      ? `"${subject}" always snaps with "${goal.validVerbForSubject[subject]}".`
      : `Match the goal above: "${goal.subject} ${goal.verb} ${goal.name}"`;

  return (
    <>
      <div className="snap-goal-card">
        <span className="snap-goal-text">{goal.prompt}</span>
        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-tertiary)' }}>
          {goalIndex + 1}/{goals.length}
        </span>
      </div>

      {/* Interlocking grammar slot track */}
      <div className={`snap-track ${shake ? 'snap-track--shake' : ''}`}>
        <div
          className={`snap-slot ${subject ? 'snap-slot--filled' : ''}`}
          style={
            {
              '--slot-accent': '#0F766E',
              '--slot-soft': '#E7F4F2',
            } as React.CSSProperties
          }
        >
          <span className="snap-slot__role">Subject</span>
          <span className="snap-slot__val">{subject ?? '...'}</span>
          <span className="snap-connector" aria-hidden="true" />
        </div>

        <div
          className={`snap-slot ${verb ? 'snap-slot--filled' : ''}`}
          style={
            {
              '--slot-accent': '#C2410C',
              '--slot-soft': '#FCF0E9',
            } as React.CSSProperties
          }
        >
          <span className="snap-slot__role">To be</span>
          <span className="snap-slot__val">{verb ?? '...'}</span>
          <span className="snap-connector" aria-hidden="true" />
        </div>

        <div
          className={`snap-slot ${name ? 'snap-slot--filled' : ''}`}
          style={
            {
              '--slot-accent': '#6D28D9',
              '--slot-soft': '#F2EDFD',
            } as React.CSSProperties
          }
        >
          <span className="snap-slot__role">Name</span>
          <span className="snap-slot__val">{name ?? '...'}</span>
        </div>
      </div>

      {/* Tile trays */}
      <div className="tray-groups">
        <div className="tray-group">
          <span className="tray-label">1. Choose Subject</span>
          <div className="tray-row">
            {tray.subjects.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tray-tile ${subject === t.label ? 'tray-tile--active' : ''}`}
                style={
                  {
                    '--tile-accent': '#0F766E',
                    '--tile-soft': '#E7F4F2',
                  } as React.CSSProperties
                }
                onClick={() => pick('subject', t.label)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tray-group">
          <span className="tray-label">2. Choose Verb</span>
          <div className="tray-row">
            {tray.verbs.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tray-tile ${verb === t.label ? 'tray-tile--active' : ''}`}
                style={
                  {
                    '--tile-accent': '#C2410C',
                    '--tile-soft': '#FCF0E9',
                  } as React.CSSProperties
                }
                onClick={() => pick('verb', t.label)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>

        <div className="tray-group">
          <span className="tray-label">3. Choose Name</span>
          <div className="tray-row">
            {tray.names.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`tray-tile ${name === t.label ? 'tray-tile--active' : ''}`}
                style={
                  {
                    '--tile-accent': '#6D28D9',
                    '--tile-soft': '#F2EDFD',
                  } as React.CSSProperties
                }
                onClick={() => pick('name', t.label)}
              >
                {t.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {status === 'wrong' && (
        <div className="feedback-banner feedback-banner--warn">{wrongHint}</div>
      )}

      {status === 'matched' && (
        <div className="feedback-banner feedback-banner--ok">
          <IconCheck size={14} />
          <span>Locked in: “{subject} {verb} {name}”</span>
        </div>
      )}

      {status !== 'matched' ? (
        <button
          type="button"
          className="btn btn--primary btn--block"
          disabled={!readyToCheck}
          style={{ opacity: readyToCheck ? 1 : 0.45 }}
          onClick={checkMatch}
        >
          Snap & Check
        </button>
      ) : (
        <button type="button" className="btn btn--primary btn--block" onClick={resetForNext}>
          {isLastGoal ? 'Next: Listen & Order' : 'Next Puzzle'}
        </button>
      )}
    </>
  );
};
