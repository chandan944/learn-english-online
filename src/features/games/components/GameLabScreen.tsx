import React, { Suspense, lazy, useState } from 'react';
import {
  IconArrowLeft,
  IconArrowRight,
  IconCheck,
  IconChevronRight,
  IconMessage,
} from '../../../design-system/icons/Icons';
import { UnitCoverSvg } from '../../../design-system/visuals/ConceptSvg';
import { UNIT_01_GAME_PACK } from '../data/unit01';
import type { GameStepId } from '../types';
import { ContractionMorphGame } from './ContractionMorphGame';
import { KeyCompareGame } from './KeyCompareGame';
import { ListenOrderGame } from './ListenOrderGame';
import { SentenceFlowGame } from './SentenceFlowGame';
import { SnapBlocksGame } from './SnapBlocksGame';
import './games.css';

const CountriesGame = lazy(() =>
  import('../units/CountriesGame').then((m) => ({ default: m.CountriesGame }))
);
const AgesOriginsGame = lazy(() =>
  import('../units/AgesOriginsGame').then((m) => ({ default: m.AgesOriginsGame }))
);
const FamilyPetsGame = lazy(() =>
  import('../units/FamilyPetsGame').then((m) => ({ default: m.FamilyPetsGame }))
);
const PossessivesGame = lazy(() =>
  import('../units/PossessivesGame').then((m) => ({ default: m.PossessivesGame }))
);

interface PlayableUnitMeta {
  code: string;
  title: string;
  subtitle: string;
  stages: string;
  prompt: string;
}

export const PLAYABLE_UNITS: PlayableUnitMeta[] = [
  {
    code: '01',
    title: 'Introducing yourself',
    subtitle: 'Compare, morph, snap blocks, listen & flowchart',
    stages: '5 visual games',
    prompt: UNIT_01_GAME_PACK.chatPrompt,
  },
  {
    code: '02',
    title: 'Countries & Nationalities',
    subtitle: '12 SVG flags, flip cards & matching quiz',
    stages: '3 visual games',
    prompt: "I'm from ___. Where are you from?",
  },
  {
    code: '03',
    title: 'Ages & Origins',
    subtitle: 'Birthday cake builder, 13/30 stress lab & flags',
    stages: '3 visual games',
    prompt: "I'm ___ years old and I'm from ___.",
  },
  {
    code: '04',
    title: 'Family & Pets',
    subtitle: 'Interactive family tree & 8 SVG animal cards',
    stages: '3 visual games',
    prompt: 'Do you have a pet? I have a ___.',
  },
  {
    code: '05',
    title: 'Things you have',
    subtitle: 'Possessive cards, this/that diagram & check',
    stages: '3 visual games',
    prompt: 'This is my ___. What is near you?',
  },
];

interface GameLabScreenProps {
  initialUnitCode?: string | null;
  completedUnitCodes: Set<string>;
  onClearInitialUnit?: () => void;
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onMarkUnitComplete: (unitCode: string) => void;
  onBackToPath: () => void;
  onPracticeInChat: () => void;
}

export const GameLabScreen: React.FC<GameLabScreenProps> = ({
  initialUnitCode = null,
  completedUnitCodes,
  onClearInitialUnit,
  onSpeak,
  onHaptic,
  onMarkUnitComplete,
  onBackToPath,
  onPracticeInChat,
}) => {
  const [activeCode, setActiveCode] = useState<string | null>(initialUnitCode);
  const [unit1StepIdx, setUnit1StepIdx] = useState(0);
  const [unit1DoneSteps, setUnit1DoneSteps] = useState<Set<GameStepId>>(() => new Set());
  const [finishedCode, setFinishedCode] = useState<string | null>(null);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const openUnit = (code: string) => {
    onHaptic('light');
    setFinishedCode(null);
    setUnit1StepIdx(0);
    setUnit1DoneSteps(new Set());
    setActiveCode(code);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const backToHub = () => {
    onHaptic('light');
    setFinishedCode(null);
    setActiveCode(null);
    onClearInitialUnit?.();
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const finishUnit = (code: string) => {
    onHaptic('success');
    onMarkUnitComplete(code);
    setFinishedCode(code);
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  if (finishedCode) {
    const meta = PLAYABLE_UNITS.find((u) => u.code === finishedCode) ?? PLAYABLE_UNITS[0];
    const nextUnit = PLAYABLE_UNITS.find((u) => Number(u.code) === Number(finishedCode) + 1);
    const copyPrompt = async () => {
      try {
        await navigator.clipboard.writeText(meta.prompt);
        setCopiedPrompt(true);
        onHaptic('success');
        window.setTimeout(() => setCopiedPrompt(false), 1800);
      } catch {
        setCopiedPrompt(false);
      }
    };

    return (
      <div className="screen game-lab">
        <section className="complete-card">
          <span className="complete-icon">
            <IconCheck size={24} strokeWidth={2.4} />
          </span>
          <div>
            <div className="game-stage__eyebrow">Chapter 01 · Foundations</div>
            <h1 className="complete-title" style={{ marginTop: 4 }}>
              Unit {meta.code} complete
            </h1>
          </div>
          <p className="game-stage__instruction">
            Saved on your phone ($0 backend cost). Try this line with a friend in chat:
          </p>
          <div className="complete-prompt">“{meta.prompt}”</div>
          <div className="stack-actions" style={{ width: '100%' }}>
            {nextUnit && (
              <button
                type="button"
                className="btn btn--primary btn--block"
                onClick={() => openUnit(nextUnit.code)}
              >
                <span>Play Unit {nextUnit.code}: {nextUnit.title}</span>
                <IconArrowRight size={15} />
              </button>
            )}
            <button
              type="button"
              className="btn btn--secondary btn--block"
              onClick={onPracticeInChat}
            >
              <IconMessage size={15} />
              <span>Practice in Chat</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--block"
              onClick={copyPrompt}
            >
              <span>{copiedPrompt ? 'Prompt copied' : 'Copy prompt text'}</span>
            </button>
            <button
              type="button"
              className="btn btn--secondary btn--block"
              onClick={backToHub}
            >
              All visual games
            </button>
          </div>
        </section>
      </div>
    );
  }

  /* Visual Unit Hub */
  if (!activeCode) {
    return (
      <div className="screen game-lab">
        <header className="screen-intro">
          <span className="screen-intro__kicker">Visual Game Lab · Offline</span>
          <h1 className="screen-intro__title">Play Units 01–05</h1>
          <p className="screen-intro__sub">
            Bespoke SVG flags, pets, family tree, birthday cake, and puzzle blocks — 0 external images.
          </p>
        </header>

        <div className="hub-grid">
          {PLAYABLE_UNITS.map((unit) => {
            const done = completedUnitCodes.has(unit.code);
            return (
              <button
                key={unit.code}
                type="button"
                className={`hub-card ${done ? 'hub-card--done' : ''}`}
                onClick={() => openUnit(unit.code)}
              >
                <UnitCoverSvg unitCode={unit.code} />
                <div className="hub-card__body">
                  <div className="hub-card__meta">
                    <span className="mono">UNIT {unit.code}</span>
                    <span>· {unit.stages}</span>
                    {done && (
                      <span style={{ color: 'var(--ch-foundations)' }}>· Done</span>
                    )}
                  </div>
                  <div className="hub-card__title">{unit.title}</div>
                  <div className="hub-card__sub">{unit.subtitle}</div>
                </div>
                <IconChevronRight size={16} />
              </button>
            );
          })}
        </div>

        <button type="button" className="btn btn--secondary btn--block" onClick={onBackToPath}>
          View all 48 units on Path
        </button>
      </div>
    );
  }

  /* Active Unit Runner */
  const headerBar = (
    <div className="game-top">
      <button type="button" className="icon-btn" onClick={backToHub} aria-label="Back to Game Hub">
        <IconArrowLeft size={18} />
      </button>
      <span className="mono" style={{ fontSize: 12, fontWeight: 700 }}>
        Unit {activeCode}
      </span>
      <div className="game-progress-track">
        <div
          className="game-progress-fill"
          style={{
            width:
              activeCode === '01'
                ? `${Math.max(Math.round((unit1DoneSteps.size / UNIT_01_GAME_PACK.steps.length) * 100), 10)}%`
                : '35%',
          }}
        />
      </div>
    </div>
  );

  if (activeCode === '02') {
    return (
      <div className="screen game-lab">
        {headerBar}
        <Suspense fallback={null}>
          <CountriesGame onSpeak={onSpeak} onHaptic={onHaptic} onCompleteUnit={() => finishUnit('02')} />
        </Suspense>
      </div>
    );
  }

  if (activeCode === '03') {
    return (
      <div className="screen game-lab">
        {headerBar}
        <Suspense fallback={null}>
          <AgesOriginsGame onSpeak={onSpeak} onHaptic={onHaptic} onCompleteUnit={() => finishUnit('03')} />
        </Suspense>
      </div>
    );
  }

  if (activeCode === '04') {
    return (
      <div className="screen game-lab">
        {headerBar}
        <Suspense fallback={null}>
          <FamilyPetsGame onSpeak={onSpeak} onHaptic={onHaptic} onCompleteUnit={() => finishUnit('04')} />
        </Suspense>
      </div>
    );
  }

  if (activeCode === '05') {
    return (
      <div className="screen game-lab">
        {headerBar}
        <Suspense fallback={null}>
          <PossessivesGame onSpeak={onSpeak} onHaptic={onHaptic} onCompleteUnit={() => finishUnit('05')} />
        </Suspense>
      </div>
    );
  }

  /* Unit 01 (5 stages) */
  const pack = UNIT_01_GAME_PACK;
  const currentStep = pack.steps[unit1StepIdx];
  const advanceUnit1 = () => {
    setUnit1DoneSteps((prev) => new Set(prev).add(currentStep.id));
    onHaptic('success');
    if (unit1StepIdx < pack.steps.length - 1) {
      setUnit1StepIdx((i) => i + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      finishUnit('01');
    }
  };

  return (
    <div className="screen game-lab">
      {headerBar}

      <div className="game-step-pills no-scrollbar" role="tablist" aria-label="Unit 01 games">
        {pack.steps.map((step, idx) => {
          const isActive = idx === unit1StepIdx;
          const isDone = unit1DoneSteps.has(step.id);
          return (
            <button
              key={step.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`game-pill ${isActive ? 'game-pill--active' : ''} ${
                !isActive && isDone ? 'game-pill--done' : ''
              }`}
              onClick={() => {
                onHaptic('light');
                setUnit1StepIdx(idx);
              }}
            >
              {isDone && !isActive && <IconCheck size={12} />}
              <span className="mono">{step.code}</span>
              <span>{step.shortTitle}</span>
            </button>
          );
        })}
      </div>

      <section key={currentStep.id} className="game-stage">
        <div>
          <div className="game-stage__eyebrow">
            {pack.chapterTitle} · {currentStep.code}
          </div>
          <h1 className="game-stage__title">{currentStep.title}</h1>
          <p className="game-stage__instruction" style={{ marginTop: 4 }}>
            {currentStep.instruction}
          </p>
        </div>

        {currentStep.id === 'key-compare' && (
          <KeyCompareGame
            cards={pack.compareCards}
            quizQuestion={pack.compareQuiz.question}
            correctId={pack.compareQuiz.correctId}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceUnit1}
          />
        )}
        {currentStep.id === 'contraction-morph' && (
          <ContractionMorphGame
            pairs={pack.morphPairs}
            challenges={pack.morphChallenges}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceUnit1}
          />
        )}
        {currentStep.id === 'snap-blocks' && (
          <SnapBlocksGame
            goals={pack.snapGoals}
            tray={pack.snapTray}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceUnit1}
          />
        )}
        {currentStep.id === 'listen-order' && (
          <ListenOrderGame
            portraits={pack.listenOrder.portraits}
            sequenceIds={pack.listenOrder.sequenceIds}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceUnit1}
          />
        )}
        {currentStep.id === 'sentence-flow' && (
          <SentenceFlowGame
            columns={pack.flowColumns}
            targetCount={pack.flowTargetCount}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceUnit1}
          />
        )}
      </section>
    </div>
  );
};
