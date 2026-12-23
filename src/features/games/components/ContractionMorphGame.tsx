import React, { useState } from 'react';
import { IconCheck } from '../../../design-system/icons/Icons';
import type { MorphChallengeData, MorphPairData } from '../types';

interface ContractionMorphGameProps {
  pairs: MorphPairData[];
  challenges: MorphChallengeData[];
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onComplete: () => void;
}

export const ContractionMorphGame: React.FC<ContractionMorphGameProps> = ({
  pairs,
  challenges,
  onSpeak,
  onHaptic,
  onComplete,
}) => {
  const [foldedIds, setFoldedIds] = useState<Set<string>>(() => new Set());
  const [answers, setAnswers] = useState<Record<string, string>>({});

  const allCorrect = challenges.every((ch) => answers[ch.id] === ch.answer);

  const toggleFold = (pair: MorphPairData) => {
    setFoldedIds((prev) => {
      const next = new Set(prev);
      const willFold = !next.has(pair.id);
      if (willFold) {
        next.add(pair.id);
        onSpeak(pair.speakShort);
      } else {
        next.delete(pair.id);
        onSpeak(pair.speakFull);
      }
      return next;
    });
    onHaptic('light');
  };

  const handleAnswer = (ch: MorphChallengeData, option: string) => {
    setAnswers((prev) => ({ ...prev, [ch.id]: option }));
    onHaptic(option === ch.answer ? 'success' : 'light');
    if (option === ch.answer) {
      onSpeak(option);
    }
  };

  return (
    <>
      <div className="morph-list">
        {pairs.map((pair) => {
          const folded = foldedIds.has(pair.id);
          return (
            <button
              key={pair.id}
              type="button"
              className={`morph-card ${folded ? 'morph-card--folded' : ''}`}
              onClick={() => toggleFold(pair)}
              aria-pressed={folded}
            >
              <span className="morph-phrase">
                <span>{pair.fullPrefix.trimEnd()}</span>
                <span className="morph-drop">&nbsp;{pair.droppedPart}</span>
                <span className="morph-apos">'</span>
                <span>{pair.keptSuffix}</span>
                <span className="morph-name">{pair.exampleName}</span>
              </span>
              <span className="morph-toggle-tag">
                {folded ? 'Expand' : 'Fold'}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mini-quiz">
        <p className="mini-quiz__q">Pick the natural contracted form:</p>
        {challenges.map((ch) => {
          const chosen = answers[ch.id];
          return (
            <div key={ch.id} className="tray-group">
              <span className="tray-label">{ch.prompt}</span>
              <div className="choice-stack">
                {ch.options.map((opt) => {
                  const picked = chosen === opt;
                  const cls = picked
                    ? opt === ch.answer
                      ? 'choice-btn choice-btn--ok'
                      : 'choice-btn choice-btn--wrong'
                    : 'choice-btn';
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={cls}
                      onClick={() => handleAnswer(ch, opt)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>

      {allCorrect && (
        <div className="feedback-banner feedback-banner--ok">
          <IconCheck size={14} />
          <span>Both contractions locked in cleanly.</span>
        </div>
      )}

      <button
        type="button"
        className="btn btn--primary btn--block"
        disabled={!allCorrect}
        style={{ opacity: allCorrect ? 1 : 0.45 }}
        onClick={onComplete}
      >
        Next: Snap-Lock Blocks
      </button>
    </>
  );
};
