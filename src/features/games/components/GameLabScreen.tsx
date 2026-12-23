import React, { useState } from 'react';
import { IconArrowRight, IconCheck, IconMessage } from '../../../design-system/icons/Icons';
import { UNIT_01_GAME_PACK } from '../data/unit01';
import type { GameStepId } from '../types';
import { ContractionMorphGame } from './ContractionMorphGame';
import { KeyCompareGame } from './KeyCompareGame';
import { ListenOrderGame } from './ListenOrderGame';
import { SentenceFlowGame } from './SentenceFlowGame';
import { SnapBlocksGame } from './SnapBlocksGame';
import './games.css';

interface GameLabScreenProps {
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onMarkUnitComplete: (unitCode: string) => void;
  onBackToPath: () => void;
  onPracticeInChat: () => void;
}

export const GameLabScreen: React.FC<GameLabScreenProps> = ({
  onSpeak,
  onHaptic,
  onMarkUnitComplete,
  onBackToPath,
  onPracticeInChat,
}) => {
  const pack = UNIT_01_GAME_PACK;
  const [stepIndex, setStepIndex] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<Set<GameStepId>>(() => new Set());
  const [finished, setFinished] = useState(false);
  const [copiedPrompt, setCopiedPrompt] = useState(false);

  const currentStep = pack.steps[stepIndex];
  const progressPct = finished
    ? 100
    : Math.round((completedSteps.size / pack.steps.length) * 100);

  const advanceStep = () => {
    const stepId = pack.steps[stepIndex].id;
    setCompletedSteps((prev) => new Set(prev).add(stepId));
    onHaptic('success');

    if (stepIndex < pack.steps.length - 1) {
      setStepIndex((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: 'auto' });
    } else {
      setFinished(true);
      onMarkUnitComplete(pack.unitCode);
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  const handleRestart = () => {
    setStepIndex(0);
    setCompletedSteps(new Set());
    setFinished(false);
    setCopiedPrompt(false);
    onHaptic('light');
  };

  const handleCopyPrompt = async () => {
    try {
      await navigator.clipboard.writeText(pack.chatPrompt);
      setCopiedPrompt(true);
      onHaptic('success');
      window.setTimeout(() => setCopiedPrompt(false), 2000);
    } catch {
      setCopiedPrompt(false);
    }
  };

  if (finished) {
    return (
      <div className="screen game-lab">
        <section className="complete-card">
          <span className="complete-icon">
            <IconCheck size={24} strokeWidth={2.4} />
          </span>
          <div>
            <div className="game-stage__eyebrow">{pack.chapterTitle}</div>
            <h1 className="complete-title" style={{ marginTop: 4 }}>
              Unit {pack.unitCode} complete
            </h1>
          </div>
          <p className="game-stage__instruction">
            Saved locally on your phone with zero server cost. Try this line with a friend in chat:
          </p>
          <div className="complete-prompt">“{pack.chatPrompt}”</div>
          <div className="stack-actions" style={{ width: '100%' }}>
            <button type="button" className="btn btn--primary btn--block" onClick={onPracticeInChat}>
              <IconMessage size={15} />
              <span>Practice in Chat</span>
            </button>
            <button type="button" className="btn btn--secondary btn--block" onClick={handleCopyPrompt}>
              <span>{copiedPrompt ? 'Prompt copied' : 'Copy prompt text'}</span>
            </button>
            <button type="button" className="btn btn--secondary btn--block" onClick={onBackToPath}>
              <span>Back to Learning Path</span>
              <IconArrowRight size={15} />
            </button>
            <button type="button" className="btn btn--secondary btn--block" onClick={handleRestart}>
              Replay Unit {pack.unitCode}
            </button>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="screen game-lab">
      {/* Progress bar */}
      <div className="game-top">
        <span className="mono" style={{ fontSize: 12, fontWeight: 600, color: 'var(--ink-primary)' }}>
          Unit {pack.unitCode}
        </span>
        <div
          className="game-progress-track"
          role="progressbar"
          aria-valuenow={progressPct}
          aria-valuemin={0}
          aria-valuemax={100}
        >
          <div className="game-progress-fill" style={{ width: `${Math.max(progressPct, 6)}%` }} />
        </div>
        <span className="mono" style={{ fontSize: 11.5, color: 'var(--ink-tertiary)' }}>
          {stepIndex + 1}/{pack.steps.length}
        </span>
      </div>

      {/* Step selector strip */}
      <div className="game-step-pills no-scrollbar" role="tablist" aria-label="Unit 01 games">
        {pack.steps.map((step, idx) => {
          const isActive = idx === stepIndex;
          const isDone = completedSteps.has(step.id);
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
                setStepIndex(idx);
              }}
            >
              {isDone && !isActive && <IconCheck size={12} />}
              <span className="mono">{step.code}</span>
              <span>{step.shortTitle}</span>
            </button>
          );
        })}
      </div>

      {/* Active mini-game stage */}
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
            onComplete={advanceStep}
          />
        )}

        {currentStep.id === 'contraction-morph' && (
          <ContractionMorphGame
            pairs={pack.morphPairs}
            challenges={pack.morphChallenges}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceStep}
          />
        )}

        {currentStep.id === 'snap-blocks' && (
          <SnapBlocksGame
            goals={pack.snapGoals}
            tray={pack.snapTray}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceStep}
          />
        )}

        {currentStep.id === 'listen-order' && (
          <ListenOrderGame
            portraits={pack.listenOrder.portraits}
            sequenceIds={pack.listenOrder.sequenceIds}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceStep}
          />
        )}

        {currentStep.id === 'sentence-flow' && (
          <SentenceFlowGame
            columns={pack.flowColumns}
            targetCount={pack.flowTargetCount}
            onSpeak={onSpeak}
            onHaptic={onHaptic}
            onComplete={advanceStep}
          />
        )}
      </section>
    </div>
  );
};
