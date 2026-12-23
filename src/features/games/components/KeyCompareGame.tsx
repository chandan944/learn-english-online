import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';
import type { CompareCardData } from '../types';
import { MiniAvatar } from './MiniAvatar';

interface KeyCompareGameProps {
  cards: CompareCardData[];
  quizQuestion: string;
  correctId: string;
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onComplete: () => void;
}

export const KeyCompareGame: React.FC<KeyCompareGameProps> = ({
  cards,
  quizQuestion,
  correctId,
  onSpeak,
  onHaptic,
  onComplete,
}) => {
  const [heardIds, setHeardIds] = useState<Set<string>>(() => new Set());
  const [activeId, setActiveId] = useState<string | null>(null);
  const [pickedQuizId, setPickedQuizId] = useState<string | null>(null);

  const isCorrect = pickedQuizId === correctId;

  const handleCardTap = (card: CompareCardData) => {
    setActiveId(card.id);
    setHeardIds((prev) => new Set(prev).add(card.id));
    onHaptic('light');
    onSpeak(card.fullLine);
  };

  const handlePickQuiz = (id: string) => {
    setPickedQuizId(id);
    if (id === correctId) {
      onHaptic('success');
    } else {
      onHaptic('light');
    }
  };

  return (
    <>
      <div className="compare-stack">
        {cards.map((card) => {
          const isActive = activeId === card.id;
          const isHeard = heardIds.has(card.id);
          return (
            <button
              key={card.id}
              type="button"
              className={`compare-card ${isActive ? 'compare-card--active' : ''}`}
              onClick={() => handleCardTap(card)}
            >
              <div className="compare-card__head">
                <MiniAvatar id={card.avatarId} size={46} />
                <div className="compare-card__meta">
                  <div className="compare-card__register">{card.register}</div>
                  <div className="compare-card__line">
                    {card.greeting}{' '}
                    <span className="compare-card__highlight">{card.pattern}</span>{' '}
                    {card.speakerName}.
                  </div>
                </div>
                <span className="speak-btn" style={{ width: 34, height: 34 }} aria-hidden="true">
                  {isHeard ? <IconCheck size={14} /> : <IconVolume size={15} />}
                </span>
              </div>
              <p className="compare-card__tip">{card.tip}</p>
            </button>
          );
        })}
      </div>

      <div className="mini-quiz">
        <p className="mini-quiz__q">{quizQuestion}</p>
        <div className="choice-row">
          {cards.map((card) => {
            const picked = pickedQuizId === card.id;
            const cls = picked
              ? card.id === correctId
                ? 'choice-btn choice-btn--ok'
                : 'choice-btn choice-btn--wrong'
              : 'choice-btn';
            return (
              <button
                key={card.id}
                type="button"
                className={cls}
                onClick={() => handlePickQuiz(card.id)}
              >
                {card.greeting} {card.pattern}...
              </button>
            );
          })}
        </div>

        {pickedQuizId && !isCorrect && (
          <div className="feedback-banner feedback-banner--warn">
            Try again — look for the card labeled Casual.
          </div>
        )}
        {isCorrect && (
          <div className="feedback-banner feedback-banner--ok">
            <IconCheck size={14} />
            <span>Spot on! "Hi! My name is..." is friendly and casual.</span>
          </div>
        )}
      </div>

      <button
        type="button"
        className="btn btn--primary btn--block"
        disabled={!isCorrect}
        style={{ opacity: isCorrect ? 1 : 0.45 }}
        onClick={onComplete}
      >
        Next: Contraction Morph
      </button>
    </>
  );
};
