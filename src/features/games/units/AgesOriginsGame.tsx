import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';
import { AgeCakeSvg } from '../../../design-system/visuals/ConceptSvg';
import { FlagSvg, type CountryCode } from '../../../design-system/visuals/FlagSvg';

const STRESS_PAIRS = [
  { a: 13, aSyl: ['Thir', 'TEEN'], aStress: 1, b: 30, bSyl: ['THIR', 'ty'], bStress: 0 },
  { a: 14, aSyl: ['Four', 'TEEN'], aStress: 1, b: 40, bSyl: ['FOR', 'ty'], bStress: 0 },
  { a: 15, aSyl: ['Fif', 'TEEN'], aStress: 1, b: 50, bSyl: ['FIF', 'ty'], bStress: 0 },
  { a: 16, aSyl: ['Six', 'TEEN'], aStress: 1, b: 60, bSyl: ['SIX', 'ty'], bStress: 0 },
];

const ORIGIN_ITEMS: Array<{ code: CountryCode; country: string; nationality: string }> = [
  { code: 'es', country: 'Spain', nationality: 'Spanish' },
  { code: 'it', country: 'Italy', nationality: 'Italian' },
  { code: 'in', country: 'India', nationality: 'Indian' },
  { code: 'jp', country: 'Japan', nationality: 'Japanese' },
];

interface AgesOriginsGameProps {
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onCompleteUnit: () => void;
}

export const AgesOriginsGame: React.FC<AgesOriginsGameProps> = ({
  onSpeak,
  onHaptic,
  onCompleteUnit,
}) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [age, setAge] = useState(25);
  const [subject, setSubject] = useState<'I' | 'She' | 'They'>('I');
  const [listenTarget, setListenTarget] = useState<number>(15);
  const [pickedAge, setPickedAge] = useState<number | null>(null);
  const [originMode, setOriginMode] = useState<'from' | 'nationality'>('from');
  const [originIdx, setOriginIdx] = useState(0);

  const verb = subject === 'I' ? 'am' : subject === 'She' ? 'is' : 'are';
  const sentence = `${subject} ${verb} ${age} years old.`;
  const origin = ORIGIN_ITEMS[originIdx];
  const originLine =
    originMode === 'from'
      ? `I am from ${origin.country}.`
      : `I am ${origin.nationality}.`;

  const playAgePair = (value: number) => {
    setListenTarget(value);
    onHaptic('light');
    onSpeak(`${value} years old.`);
  };

  return (
    <section className="game-stage">
      <div className="game-step-pills no-scrollbar" style={{ margin: 0, padding: 0 }}>
        {['3.1 Age Cake', '3.2 Stress Lab', '3.3 Origins'].map((label, idx) => (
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
            <div className="game-stage__eyebrow">Unit 03 · Visual Age</div>
            <h1 className="game-stage__title">Say Your Age</h1>
            <p className="game-stage__instruction">
              Slide the age and switch the subject to watch the verb "to be" adapt.
            </p>
          </div>

          <div className="cake-stage">
            <AgeCakeSvg age={age} size={118} />
            <div className="cake-stage__sentence">{sentence}</div>
            <button
              type="button"
              className="portrait-card__preview"
              onClick={() => {
                onHaptic('light');
                onSpeak(sentence);
              }}
            >
              <IconVolume size={13} />
              <span>Hear sentence</span>
            </button>
          </div>

          <div className="tray-group">
            <span className="tray-label">Subject</span>
            <div className="goal-row">
              {(['I', 'She', 'They'] as const).map((s) => (
                <button
                  key={s}
                  type="button"
                  className={`choice-btn ${subject === s ? 'choice-btn--ok' : ''}`}
                  onClick={() => {
                    setSubject(s);
                    onHaptic('light');
                  }}
                >
                  {s} {s === 'I' ? 'am' : s === 'She' ? 'is' : 'are'}
                </button>
              ))}
            </div>
          </div>

          <div className="tray-group">
            <div className="section-bar">
              <span className="tray-label">Pick age</span>
              <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>{age}</span>
            </div>
            <input
              type="range"
              min={1}
              max={100}
              value={age}
              onChange={(e) => setAge(Number(e.target.value))}
              className="age-slider"
              aria-label="Select age"
            />
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(1)}>
            Next: 13 vs 30 Stress Lab
          </button>
        </>
      )}

      {stage === 1 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 03 · Pronunciation</div>
            <h1 className="game-stage__title">Teen vs Ty Stress</h1>
            <p className="game-stage__instruction">
              Tap any number to see which syllable carries the louder stress bar.
            </p>
          </div>

          <div className="stress-list">
            {STRESS_PAIRS.map((pair) => (
              <div key={pair.a} className="stress-pair">
                <button
                  type="button"
                  className="stress-card"
                  onClick={() => onSpeak(`${pair.a}`)}
                >
                  <span className="stress-num mono">{pair.a}</span>
                  <span className="stress-bars">
                    {pair.aSyl.map((syl, i) => (
                      <span
                        key={syl}
                        className={`syl-chip ${i === pair.aStress ? 'syl-chip--strong' : ''}`}
                      >
                        {syl}
                      </span>
                    ))}
                  </span>
                </button>
                <button
                  type="button"
                  className="stress-card"
                  onClick={() => onSpeak(`${pair.b}`)}
                >
                  <span className="stress-num mono">{pair.b}</span>
                  <span className="stress-bars">
                    {pair.bSyl.map((syl, i) => (
                      <span
                        key={syl}
                        className={`syl-chip ${i === pair.bStress ? 'syl-chip--strong' : ''}`}
                      >
                        {syl}
                      </span>
                    ))}
                  </span>
                </button>
              </div>
            ))}
          </div>

          <div className="mini-quiz">
            <div className="section-bar">
              <span className="mini-quiz__q">Quick ear check: 15 or 50?</span>
              <button
                type="button"
                className="portrait-card__preview"
                onClick={() => playAgePair(listenTarget)}
              >
                <IconVolume size={12} />
                <span>Play</span>
              </button>
            </div>
            <div className="choice-row">
              {[15, 50].map((num) => (
                <button
                  key={num}
                  type="button"
                  className={`choice-btn ${
                    pickedAge === num
                      ? num === listenTarget
                        ? 'choice-btn--ok'
                        : 'choice-btn--wrong'
                      : ''
                  }`}
                  onClick={() => {
                    setPickedAge(num);
                    onHaptic(num === listenTarget ? 'success' : 'light');
                  }}
                >
                  {num}
                </button>
              ))}
            </div>
            {pickedAge === listenTarget && (
              <div className="feedback-banner feedback-banner--ok">
                <IconCheck size={14} />
                <span>Nice ear — stress on "-TEEN" makes 15 clear.</span>
              </div>
            )}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(2)}>
            Next: Where Are You From?
          </button>
        </>
      )}

      {stage === 2 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 03 · Pattern Switch</div>
            <h1 className="game-stage__title">Country vs Nationality</h1>
            <p className="game-stage__instruction">
              Use <strong>from</strong> before a country name, and drop it before a nationality.
            </p>
          </div>

          <div className="visual-hero-strip">
            <FlagSvg code={origin.code} width={84} height={56} />
            <div className="visual-hero-strip__body">
              <div className="compare-card__line">{originLine}</div>
              <button
                type="button"
                className="portrait-card__preview"
                style={{ marginTop: 6 }}
                onClick={() => onSpeak(originLine)}
              >
                <IconVolume size={12} />
                <span>Speak</span>
              </button>
            </div>
          </div>

          <div className="choice-row">
            <button
              type="button"
              className={`choice-btn ${originMode === 'from' ? 'choice-btn--ok' : ''}`}
              onClick={() => setOriginMode('from')}
            >
              I am from + Country
            </button>
            <button
              type="button"
              className={`choice-btn ${originMode === 'nationality' ? 'choice-btn--ok' : ''}`}
              onClick={() => setOriginMode('nationality')}
            >
              I am + Nationality
            </button>
          </div>

          <div className="flag-grid" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))' }}>
            {ORIGIN_ITEMS.map((item, idx) => (
              <button
                key={item.code}
                type="button"
                className={`flag-tile ${originIdx === idx ? 'flag-tile--active' : ''}`}
                onClick={() => {
                  setOriginIdx(idx);
                  onHaptic('light');
                  onSpeak(
                    originMode === 'from'
                      ? `I am from ${item.country}.`
                      : `I am ${item.nationality}.`
                  );
                }}
              >
                <FlagSvg code={item.code} width={44} height={30} />
                <span className="flag-tile__name">{item.country}</span>
              </button>
            ))}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={onCompleteUnit}>
            Complete Unit 03
          </button>
        </>
      )}
    </section>
  );
};
