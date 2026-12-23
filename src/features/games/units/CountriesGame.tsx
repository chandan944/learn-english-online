import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';
import { FlagSvg, type CountryCode } from '../../../design-system/visuals/FlagSvg';

interface CountryItem {
  code: CountryCode;
  country: string;
  nationality: string;
  region: string;
}

const COUNTRIES: CountryItem[] = [
  { code: 'in', country: 'India', nationality: 'Indian', region: 'Asia' },
  { code: 'jp', country: 'Japan', nationality: 'Japanese', region: 'Asia' },
  { code: 'kr', country: 'South Korea', nationality: 'Korean', region: 'Asia' },
  { code: 'gb', country: 'UK', nationality: 'British', region: 'Europe' },
  { code: 'fr', country: 'France', nationality: 'French', region: 'Europe' },
  { code: 'de', country: 'Germany', nationality: 'German', region: 'Europe' },
  { code: 'it', country: 'Italy', nationality: 'Italian', region: 'Europe' },
  { code: 'es', country: 'Spain', nationality: 'Spanish', region: 'Europe' },
  { code: 'ch', country: 'Switzerland', nationality: 'Swiss', region: 'Europe' },
  { code: 'us', country: 'USA', nationality: 'American', region: 'Americas' },
  { code: 'ca', country: 'Canada', nationality: 'Canadian', region: 'Americas' },
  { code: 'br', country: 'Brazil', nationality: 'Brazilian', region: 'Americas' },
];

const FLAG_QUIZ: Array<{ target: CountryCode; options: CountryCode[] }> = [
  { target: 'jp', options: ['jp', 'in', 'ch', 'fr'] },
  { target: 'br', options: ['it', 'es', 'br', 'de'] },
  { target: 'ca', options: ['us', 'gb', 'ch', 'ca'] },
  { target: 'in', options: ['es', 'in', 'de', 'kr'] },
];

interface CountriesGameProps {
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onCompleteUnit: () => void;
}

export const CountriesGame: React.FC<CountriesGameProps> = ({
  onSpeak,
  onHaptic,
  onCompleteUnit,
}) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [selectedCode, setSelectedCode] = useState<CountryCode>('in');
  const [flipped, setFlipped] = useState<Set<CountryCode>>(() => new Set());
  const [quizIdx, setQuizIdx] = useState(0);
  const [picked, setPicked] = useState<CountryCode | null>(null);
  const [score, setScore] = useState(0);

  const byCode = (code: CountryCode) =>
    COUNTRIES.find((c) => c.code === code) ?? COUNTRIES[0];

  const active = byCode(selectedCode);
  const q = FLAG_QUIZ[quizIdx];
  const isCorrect = picked === q.target;

  const handleFlagTap = (item: CountryItem) => {
    setSelectedCode(item.code);
    onHaptic('light');
    onSpeak(`${item.country}. ${item.nationality}.`);
  };

  const handleFlip = (item: CountryItem) => {
    setFlipped((prev) => {
      const next = new Set(prev);
      if (next.has(item.code)) next.delete(item.code);
      else next.add(item.code);
      return next;
    });
    onHaptic('light');
    onSpeak(flipped.has(item.code) ? item.country : `I am ${item.nationality}.`);
  };

  const handlePick = (code: CountryCode) => {
    if (picked) return;
    setPicked(code);
    if (code === q.target) {
      setScore((s) => s + 1);
      onHaptic('success');
      onSpeak(byCode(code).country);
    } else {
      onHaptic('light');
    }
  };

  const nextQuiz = () => {
    if (quizIdx < FLAG_QUIZ.length - 1) {
      setQuizIdx((i) => i + 1);
      setPicked(null);
    } else {
      onCompleteUnit();
    }
  };

  return (
    <section className="game-stage">
      <div className="game-step-pills no-scrollbar" style={{ margin: 0, padding: 0 }}>
        {['2.1 Flag Atlas', '2.2 Nationality Flip', '2.3 Flag Quiz'].map((label, idx) => (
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
            <div className="game-stage__eyebrow">Unit 02 · Visual Atlas</div>
            <h1 className="game-stage__title">Countries & Flags</h1>
            <p className="game-stage__instruction">
              Tap any flag to hear both the country name and its nationality.
            </p>
          </div>

          <div className="visual-hero-strip">
            <FlagSvg code={active.code} width={84} height={56} />
            <div className="visual-hero-strip__body">
              <span className="status-chip">{active.region}</span>
              <div className="compare-card__line">{active.country}</div>
              <div className="compare-card__tip">
                “I am from <strong>{active.country}</strong>. I am{' '}
                <strong>{active.nationality}</strong>.”
              </div>
            </div>
          </div>

          <div className="flag-grid">
            {COUNTRIES.map((item) => (
              <button
                key={item.code}
                type="button"
                className={`flag-tile ${selectedCode === item.code ? 'flag-tile--active' : ''}`}
                onClick={() => handleFlagTap(item)}
              >
                <FlagSvg code={item.code} width={54} height={36} />
                <span className="flag-tile__name">{item.country}</span>
              </button>
            ))}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(1)}>
            Next: Nationality Flip
          </button>
        </>
      )}

      {stage === 1 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 02 · Transform</div>
            <h1 className="game-stage__title">Country to Nationality</h1>
            <p className="game-stage__instruction">
              Tap each card to flip between the country noun and nationality adjective.
            </p>
          </div>

          <div className="flip-grid">
            {COUNTRIES.slice(0, 8).map((item) => {
              const isFlipped = flipped.has(item.code);
              return (
                <button
                  key={item.code}
                  type="button"
                  className={`flip-card ${isFlipped ? 'flip-card--back' : ''}`}
                  onClick={() => handleFlip(item)}
                >
                  <FlagSvg code={item.code} width={36} height={24} />
                  <span className="flip-card__label">
                    {isFlipped ? item.nationality : item.country}
                  </span>
                  <span className="flip-card__tag">
                    {isFlipped ? 'Nationality' : 'Country'}
                  </span>
                </button>
              );
            })}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(2)}>
            Next: Flag Match Quiz
          </button>
        </>
      )}

      {stage === 2 && (
        <>
          <div className="section-bar">
            <div>
              <div className="game-stage__eyebrow">Unit 02 · Check</div>
              <h1 className="game-stage__title">Which country is this?</h1>
            </div>
            <span className="mono" style={{ fontSize: 12, color: 'var(--ink-tertiary)' }}>
              {quizIdx + 1}/{FLAG_QUIZ.length}
            </span>
          </div>

          <div className="quiz-flag-stage">
            <FlagSvg code={q.target} width={150} height={100} />
            <button
              type="button"
              className="portrait-card__preview"
              onClick={() => onSpeak(byCode(q.target).country)}
            >
              <IconVolume size={13} />
              <span>Hint</span>
            </button>
          </div>

          <div className="choice-row">
            {q.options.map((code) => {
              const cls = picked
                ? code === q.target
                  ? 'choice-btn choice-btn--ok'
                  : picked === code
                  ? 'choice-btn choice-btn--wrong'
                  : 'choice-btn'
                : 'choice-btn';
              return (
                <button key={code} type="button" className={cls} onClick={() => handlePick(code)}>
                  {byCode(code).country}
                </button>
              );
            })}
          </div>

          {picked && (
            <div
              className={`feedback-banner ${
                isCorrect ? 'feedback-banner--ok' : 'feedback-banner--warn'
              }`}
            >
              <IconCheck size={14} />
              <span>
                {isCorrect
                  ? `Correct — ${byCode(q.target).country} (${byCode(q.target).nationality}).`
                  : `That flag is ${byCode(q.target).country}.`}
              </span>
            </div>
          )}

          <button
            type="button"
            className="btn btn--primary btn--block"
            disabled={!picked}
            style={{ opacity: picked ? 1 : 0.45 }}
            onClick={nextQuiz}
          >
            {quizIdx < FLAG_QUIZ.length - 1
              ? 'Next Flag'
              : `Finish Unit 02 (${score}/${FLAG_QUIZ.length})`}
          </button>
        </>
      )}
    </section>
  );
};
