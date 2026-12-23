import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';

interface SentenceFlowGameProps {
  columns: {
    greetings: string[];
    subjects: string[];
    verbs: string[];
    names: string[];
  };
  targetCount: number;
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onComplete: () => void;
}

const verbForSubject = (subject: string) => (subject === 'My name' ? 'is' : 'am');

export const SentenceFlowGame: React.FC<SentenceFlowGameProps> = ({
  columns,
  targetCount,
  onSpeak,
  onHaptic,
  onComplete,
}) => {
  const [greeting, setGreeting] = useState(columns.greetings[0]);
  const [subject, setSubject] = useState(columns.subjects[0]);
  const [verb, setVerb] = useState(columns.verbs[0]);
  const [name, setName] = useState(columns.names[0]);
  const [discovered, setDiscovered] = useState<string[]>([
    `${columns.greetings[0]} ${columns.subjects[0]} ${columns.verbs[0]} ${columns.names[0]}`,
  ]);

  const currentSentence = `${greeting} ${subject} ${verb} ${name}`;
  const goalMet = discovered.length >= targetCount;

  const recordSentence = (g: string, s: string, v: string, n: string) => {
    const line = `${g} ${s} ${v} ${n}`;
    setDiscovered((prev) => {
      if (prev.includes(line)) return prev;
      const next = [...prev, line];
      if (next.length === targetCount) {
        onHaptic('success');
      }
      return next;
    });
    onSpeak(line);
  };

  const selectGreeting = (g: string) => {
    setGreeting(g);
    onHaptic('light');
    recordSentence(g, subject, verb, name);
  };

  const selectSubject = (s: string) => {
    const autoVerb = verbForSubject(s);
    setSubject(s);
    setVerb(autoVerb);
    onHaptic('light');
    recordSentence(greeting, s, autoVerb, name);
  };

  const selectVerb = (v: string) => {
    if (v !== verbForSubject(subject)) return;
    setVerb(v);
    onHaptic('light');
    recordSentence(greeting, subject, v, name);
  };

  const selectName = (n: string) => {
    setName(n);
    onHaptic('light');
    recordSentence(greeting, subject, verb, n);
  };

  return (
    <>
      <div className="flow-preview">
        <span className="flow-preview__sentence">{currentSentence}</span>
        <button
          type="button"
          className="speak-btn"
          onClick={() => {
            onHaptic('light');
            onSpeak(currentSentence);
          }}
          aria-label="Speak current sentence"
        >
          <IconVolume size={16} />
        </button>
      </div>

      <div className="flow-grid">
        <div className="flow-col">
          <span className="flow-col__label">1. Greeting</span>
          {columns.greetings.map((g) => (
            <button
              key={g}
              type="button"
              className={`flow-node ${greeting === g ? 'flow-node--active' : ''}`}
              onClick={() => selectGreeting(g)}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flow-col">
          <span className="flow-col__label">2. Subject</span>
          {columns.subjects.map((s) => (
            <button
              key={s}
              type="button"
              className={`flow-node ${subject === s ? 'flow-node--active' : ''}`}
              onClick={() => selectSubject(s)}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="flow-col">
          <span className="flow-col__label">3. Verb (auto-matched)</span>
          {columns.verbs.map((v) => {
            const valid = v === verbForSubject(subject);
            return (
              <button
                key={v}
                type="button"
                disabled={!valid}
                className={`flow-node ${verb === v ? 'flow-node--active' : ''} ${
                  !valid ? 'flow-node--muted' : ''
                }`}
                onClick={() => selectVerb(v)}
              >
                {v}
              </button>
            );
          })}
        </div>

        <div className="flow-col">
          <span className="flow-col__label">4. Name</span>
          {columns.names.map((n) => (
            <button
              key={n}
              type="button"
              className={`flow-node ${name === n ? 'flow-node--active' : ''}`}
              onClick={() => selectName(n)}
            >
              {n}
            </button>
          ))}
        </div>
      </div>

      <div className="tray-group">
        <div className="sheet-label">
          <span>Unique sentences discovered</span>
          <span className="mono">
            {discovered.length} / {targetCount} goal (12 total)
          </span>
        </div>
        <div className="discovered-chips">
          {discovered.map((line) => (
            <span key={line} className="discovered-chip">
              {line}
            </span>
          ))}
        </div>
      </div>

      {goalMet && (
        <div className="feedback-banner feedback-banner--ok">
          <IconCheck size={14} />
          <span>Goal reached! You can keep exploring all 12 or finish Unit 01.</span>
        </div>
      )}

      <button
        type="button"
        className="btn btn--primary btn--block"
        disabled={!goalMet}
        style={{ opacity: goalMet ? 1 : 0.45 }}
        onClick={onComplete}
      >
        Complete Unit 01
      </button>
    </>
  );
};
