import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';
import { DistanceSvg } from '../../../design-system/visuals/ConceptSvg';
import { PetSvg, type PetId } from '../../../design-system/visuals/PetSvg';

const POSSESSIVE_CARDS: Array<{
  subject: string;
  possessive: string;
  phrase: string;
  pet: PetId;
  note: string;
}> = [
  { subject: 'I', possessive: 'my', phrase: 'my cat', pet: 'cat', note: 'Belongs to me' },
  { subject: 'you', possessive: 'your', phrase: 'your rabbit', pet: 'rabbit', note: 'Belongs to you' },
  { subject: 'he', possessive: 'his', phrase: 'his parrot', pet: 'parrot', note: 'Belongs to a man' },
  { subject: 'she', possessive: 'her', phrase: 'her dog', pet: 'dog', note: 'Belongs to a woman' },
  { subject: 'we', possessive: 'our', phrase: 'our horse', pet: 'horse', note: 'Belongs to us' },
  { subject: 'they', possessive: 'their', phrase: 'their fish', pet: 'fish', note: 'Belongs to them' },
];

interface PossessivesGameProps {
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onCompleteUnit: () => void;
}

export const PossessivesGame: React.FC<PossessivesGameProps> = ({
  onSpeak,
  onHaptic,
  onCompleteUnit,
}) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [distanceMode, setDistanceMode] = useState<'this' | 'that'>('this');
  const [fixPick, setFixPick] = useState<string | null>(null);

  const card = POSSESSIVE_CARDS[activeIdx];
  const distanceLine =
    distanceMode === 'this' ? 'This is my cat.' : 'That is my horse.';
  const fixCorrect = fixPick === 'her';

  return (
    <section className="game-stage">
      <div className="game-step-pills no-scrollbar" style={{ margin: 0, padding: 0 }}>
        {['5.1 Who Owns It?', '5.2 This vs That', '5.3 Fix It'].map((label, idx) => (
          <button
            key={label}
            type="button"
            className={`game-pill ${stage === idx ? 'game-pill--active' : ''} ${
              stage > idx ? 'game-pill--done' : ''
            }`}
            onClick={() => setStage(idx as 0 | 1 | 2)}
          >
            {label}
          </button>
        ))}
      </div>

      {stage === 0 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 05 · Visual Ownership</div>
            <h1 className="game-stage__title">Possessive Adjectives</h1>
            <p className="game-stage__instruction">
              Tap each owner card to connect the pronoun to its matching possessive word.
            </p>
          </div>

          <div className="visual-hero-strip">
            <PetSvg id={card.pet} size={74} />
            <div className="visual-hero-strip__body">
              <span className="status-chip status-chip--ready">
                {card.subject} -&gt; {card.possessive}
              </span>
              <div className="compare-card__line" style={{ marginTop: 4 }}>
                This is <span className="compare-card__highlight">{card.possessive}</span>{' '}
                {card.pet}.
              </div>
              <div className="compare-card__tip">{card.note}</div>
            </div>
          </div>

          <div className="flip-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
            {POSSESSIVE_CARDS.map((item, idx) => (
              <button
                key={item.subject}
                type="button"
                className={`flip-card ${activeIdx === idx ? 'flip-card--back' : ''}`}
                onClick={() => {
                  setActiveIdx(idx);
                  onHaptic('light');
                  onSpeak(`${item.subject}. ${item.phrase}.`);
                }}
              >
                <span className="flip-card__tag">{item.subject}</span>
                <span className="flip-card__label">{item.possessive}</span>
              </button>
            ))}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(1)}>
            Next: This vs That
          </button>
        </>
      )}

      {stage === 1 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 05 · Distance Diagram</div>
            <h1 className="game-stage__title">Near (“This”) vs Far (“That”)</h1>
            <p className="game-stage__instruction">
              Switch between near and far to see how pointing changes the sentence.
            </p>
          </div>

          <DistanceSvg mode={distanceMode} />

          <div className="visual-hero-strip" style={{ justifyContent: 'space-between' }}>
            <div className="compare-card__line">{distanceLine}</div>
            <button
              type="button"
              className="speak-btn"
              onClick={() => onSpeak(distanceLine)}
              aria-label="Hear sentence"
            >
              <IconVolume size={16} />
            </button>
          </div>

          <div className="choice-row">
            <button
              type="button"
              className={`choice-btn ${distanceMode === 'this' ? 'choice-btn--ok' : ''}`}
              onClick={() => {
                setDistanceMode('this');
                onHaptic('light');
                onSpeak('This is my cat.');
              }}
            >
              This (near)
            </button>
            <button
              type="button"
              className={`choice-btn ${distanceMode === 'that' ? 'choice-btn--ok' : ''}`}
              onClick={() => {
                setDistanceMode('that');
                onHaptic('light');
                onSpeak('That is my horse.');
              }}
            >
              That (far)
            </button>
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(2)}>
            Next: Fix the Sentence
          </button>
        </>
      )}

      {stage === 2 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 05 · Quick Check</div>
            <h1 className="game-stage__title">Complete the phrase</h1>
            <p className="game-stage__instruction">
              Choose the right possessive word for <strong>(She)</strong>:
            </p>
          </div>

          <div className="visual-hero-strip">
            <PetSvg id="dog" size={70} />
            <div className="compare-card__line">
              This is{' '}
              <span className="compare-card__highlight">{fixPick ?? '___'}</span> dog.
            </div>
          </div>

          <div className="goal-row">
            {['his', 'her', 'our'].map((opt) => (
              <button
                key={opt}
                type="button"
                className={`choice-btn ${
                  fixPick === opt
                    ? opt === 'her'
                      ? 'choice-btn--ok'
                      : 'choice-btn--wrong'
                    : ''
                }`}
                onClick={() => {
                  setFixPick(opt);
                  onHaptic(opt === 'her' ? 'success' : 'light');
                  if (opt === 'her') onSpeak('This is her dog.');
                }}
              >
                {opt}
              </button>
            ))}
          </div>

          {fixCorrect && (
            <div className="feedback-banner feedback-banner--ok">
              <IconCheck size={14} />
              <span>Exact match — "she" becomes "her".</span>
            </div>
          )}

          <button
            type="button"
            className="btn btn--primary btn--block"
            disabled={!fixCorrect}
            style={{ opacity: fixCorrect ? 1 : 0.45 }}
            onClick={onCompleteUnit}
          >
            Complete Unit 05
          </button>
        </>
      )}
    </section>
  );
};
