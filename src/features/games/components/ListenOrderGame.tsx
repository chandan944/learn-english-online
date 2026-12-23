import React, { useEffect, useRef, useState } from 'react';
import { IconCheck, IconPlay, IconVolume } from '../../../design-system/icons/Icons';
import type { AudioPortrait } from '../types';
import { MiniAvatar } from './MiniAvatar';

interface ListenOrderGameProps {
  portraits: AudioPortrait[];
  sequenceIds: string[];
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onComplete: () => void;
}

export const ListenOrderGame: React.FC<ListenOrderGameProps> = ({
  portraits,
  sequenceIds,
  onSpeak,
  onHaptic,
  onComplete,
}) => {
  const [pickedOrder, setPickedOrder] = useState<string[]>([]);
  const [speakingId, setSpeakingId] = useState<string | null>(null);
  const [result, setResult] = useState<'idle' | 'ok' | 'wrong'>('idle');
  const timersRef = useRef<number[]>([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id));
    timersRef.current = [];
    setSpeakingId(null);
  };

  useEffect(() => clearTimers, []);

  const portraitById = new Map(portraits.map((p) => [p.id, p]));

  const playSequence = () => {
    clearTimers();
    onHaptic('light');
    sequenceIds.forEach((id, idx) => {
      const t = window.setTimeout(() => {
        const p = portraitById.get(id);
        if (!p) return;
        setSpeakingId(id);
        onSpeak(`${idx + 1}. ${p.line}`);
      }, idx * 2100);
      timersRef.current.push(t);
    });
    const endT = window.setTimeout(() => setSpeakingId(null), sequenceIds.length * 2100);
    timersRef.current.push(endT);
  };

  const togglePick = (id: string) => {
    if (result === 'ok') return;
    setResult('idle');
    onHaptic('light');
    setPickedOrder((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const checkOrder = () => {
    const ok =
      pickedOrder.length === sequenceIds.length &&
      pickedOrder.every((id, idx) => id === sequenceIds[idx]);
    setResult(ok ? 'ok' : 'wrong');
    onHaptic(ok ? 'success' : 'light');
  };

  const previewLine = (e: React.MouseEvent, p: AudioPortrait) => {
    e.stopPropagation();
    clearTimers();
    setSpeakingId(p.id);
    onSpeak(p.line);
    const t = window.setTimeout(() => setSpeakingId(null), 1500);
    timersRef.current.push(t);
  };

  return (
    <>
      <button type="button" className="btn btn--secondary btn--block" onClick={playSequence}>
        <IconPlay size={13} />
        <span>Play speaking order (4 voices)</span>
      </button>

      <div className="portrait-grid">
        {portraits.map((p) => {
          const orderIndex = pickedOrder.indexOf(p.id);
          const picked = orderIndex !== -1;
          const isSpeaking = speakingId === p.id;
          return (
            <button
              key={p.id}
              type="button"
              className={`portrait-card ${picked ? 'portrait-card--picked' : ''} ${
                isSpeaking ? 'portrait-card--speaking' : ''
              }`}
              style={
                {
                  '--p-accent': p.accent,
                  '--p-soft': p.accentSoft,
                } as React.CSSProperties
              }
              onClick={() => togglePick(p.id)}
            >
              {picked && <span className="order-badge mono">{orderIndex + 1}</span>}
              <MiniAvatar id={p.avatarId} size={54} />
              <span className="portrait-card__name">{p.name}</span>
              <span
                className="portrait-card__preview"
                role="button"
                tabIndex={0}
                onClick={(e) => previewLine(e, p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    previewLine(e as unknown as React.MouseEvent, p);
                  }
                }}
              >
                <IconVolume size={12} />
                <span>Hear</span>
              </span>
            </button>
          );
        })}
      </div>

      {result === 'wrong' && (
        <div className="feedback-banner feedback-banner--warn">
          Close — tap "Play speaking order" again, or clear your order and retry.
        </div>
      )}

      {result === 'ok' && (
        <div className="feedback-banner feedback-banner--ok">
          <IconCheck size={14} />
          <span>Perfect order! Your ear caught every introduction.</span>
        </div>
      )}

      <div className="sheet-actions">
        {pickedOrder.length > 0 && result !== 'ok' && (
          <button
            type="button"
            className="btn btn--secondary"
            onClick={() => {
              setPickedOrder([]);
              setResult('idle');
            }}
          >
            Clear
          </button>
        )}

        {result !== 'ok' ? (
          <button
            type="button"
            className="btn btn--primary btn--grow"
            disabled={pickedOrder.length !== sequenceIds.length}
            style={{ opacity: pickedOrder.length === sequenceIds.length ? 1 : 0.45 }}
            onClick={checkOrder}
          >
            Check Order ({pickedOrder.length}/{sequenceIds.length})
          </button>
        ) : (
          <button type="button" className="btn btn--primary btn--block" onClick={onComplete}>
            Next: Sentence Flowchart
          </button>
        )}
      </div>
    </>
  );
};
