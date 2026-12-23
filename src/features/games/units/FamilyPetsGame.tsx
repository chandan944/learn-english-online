import React, { useState } from 'react';
import { IconCheck, IconVolume } from '../../../design-system/icons/Icons';
import { PetSvg, type PetId } from '../../../design-system/visuals/PetSvg';

interface FamilyNode {
  id: string;
  role: string;
  relation: string;
  color: string;
  soft: string;
}

const FAMILY_NODES: FamilyNode[] = [
  { id: 'gp', role: 'Grandparents', relation: 'Your mother or father’s parents.', color: '#6D28D9', soft: '#F2EDFD' },
  { id: 'mom', role: 'Mother', relation: 'Female parent (mom / mum).', color: '#0F766E', soft: '#E7F4F2' },
  { id: 'dad', role: 'Father', relation: 'Male parent (dad).', color: '#0F766E', soft: '#E7F4F2' },
  { id: 'aunt', role: 'Aunt', relation: 'Your parent’s sister.', color: '#C2410C', soft: '#FCF0E9' },
  { id: 'uncle', role: 'Uncle', relation: 'Your parent’s brother.', color: '#C2410C', soft: '#FCF0E9' },
  { id: 'you', role: 'You', relation: 'Center of the tree!', color: '#171714', soft: '#F2F0EA' },
  { id: 'sis', role: 'Sister', relation: 'Female sibling.', color: '#4D7C0F', soft: '#EFF6E3' },
  { id: 'bro', role: 'Brother', relation: 'Male sibling.', color: '#4D7C0F', soft: '#EFF6E3' },
  { id: 'cousin', role: 'Cousin', relation: 'Child of your aunt or uncle.', color: '#0369A1', soft: '#E8F3FA' },
];

const PETS: Array<{ id: PetId; label: string; fact: string }> = [
  { id: 'cat', label: 'Cat', fact: 'A quiet pet that purrs.' },
  { id: 'dog', label: 'Dog', fact: 'Friendly companion that loves walks.' },
  { id: 'rabbit', label: 'Rabbit', fact: 'Long ears and soft fur.' },
  { id: 'fish', label: 'Fish', fact: 'Swims in a tank at home.' },
  { id: 'parrot', label: 'Parrot', fact: 'Colorful bird that can mimic speech.' },
  { id: 'tortoise', label: 'Tortoise', fact: 'Slow walker with a hard shell.' },
  { id: 'snake', label: 'Snake', fact: 'Long reptile with no legs.' },
  { id: 'horse', label: 'Horse', fact: 'Fast farm animal people ride.' },
];

interface FamilyPetsGameProps {
  onSpeak: (text: string) => void;
  onHaptic: (style?: 'light' | 'success') => void;
  onCompleteUnit: () => void;
}

export const FamilyPetsGame: React.FC<FamilyPetsGameProps> = ({
  onSpeak,
  onHaptic,
  onCompleteUnit,
}) => {
  const [stage, setStage] = useState<0 | 1 | 2>(0);
  const [activeNode, setActiveNode] = useState<FamilyNode>(FAMILY_NODES[0]);
  const [activePet, setActivePet] = useState(PETS[0]);
  const [quizPet, setQuizPet] = useState<PetId>('parrot');
  const [pickedPet, setPickedPet] = useState<PetId | null>(null);

  const quizOptions: PetId[] = ['parrot', 'tortoise', 'rabbit', 'snake'];

  return (
    <section className="game-stage">
      <div className="game-step-pills no-scrollbar" style={{ margin: 0, padding: 0 }}>
        {['4.1 Family Tree', '4.2 Pet Gallery', '4.3 Visual Quiz'].map((label, idx) => (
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
            <div className="game-stage__eyebrow">Unit 04 · Diagram</div>
            <h1 className="game-stage__title">Interactive Family Tree</h1>
            <p className="game-stage__instruction">
              Tap any branch node to hear the word and see the relationship.
            </p>
          </div>

          <div className="tree-diagram">
            <div className="tree-row">
              {FAMILY_NODES.slice(0, 1).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`tree-node ${activeNode.id === n.id ? 'tree-node--active' : ''}`}
                  style={{ '--tn-c': n.color, '--tn-bg': n.soft } as React.CSSProperties}
                  onClick={() => {
                    setActiveNode(n);
                    onHaptic('light');
                    onSpeak(n.role);
                  }}
                >
                  {n.role}
                </button>
              ))}
            </div>
            <div className="tree-connector" aria-hidden="true" />
            <div className="tree-row tree-row--4">
              {FAMILY_NODES.slice(1, 5).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`tree-node ${activeNode.id === n.id ? 'tree-node--active' : ''}`}
                  style={{ '--tn-c': n.color, '--tn-bg': n.soft } as React.CSSProperties}
                  onClick={() => {
                    setActiveNode(n);
                    onHaptic('light');
                    onSpeak(n.role);
                  }}
                >
                  {n.role}
                </button>
              ))}
            </div>
            <div className="tree-connector" aria-hidden="true" />
            <div className="tree-row tree-row--4">
              {FAMILY_NODES.slice(5).map((n) => (
                <button
                  key={n.id}
                  type="button"
                  className={`tree-node ${activeNode.id === n.id ? 'tree-node--active' : ''}`}
                  style={{ '--tn-c': n.color, '--tn-bg': n.soft } as React.CSSProperties}
                  onClick={() => {
                    setActiveNode(n);
                    onHaptic('light');
                    onSpeak(n.role);
                  }}
                >
                  {n.role}
                </button>
              ))}
            </div>
          </div>

          <div className="feedback-banner feedback-banner--ok" style={{ justifyContent: 'space-between' }}>
            <span>
              <strong>{activeNode.role}:</strong> {activeNode.relation}
            </span>
            <button type="button" onClick={() => onSpeak(activeNode.role)} aria-label="Speak role">
              <IconVolume size={15} />
            </button>
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(1)}>
            Next: Pets & Animals
          </button>
        </>
      )}

      {stage === 1 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 04 · Visual Gallery</div>
            <h1 className="game-stage__title">Pets & Animals</h1>
            <p className="game-stage__instruction">
              Tap any illustration to inspect and hear its pronunciation.
            </p>
          </div>

          <div className="visual-hero-strip">
            <PetSvg id={activePet.id} size={74} />
            <div className="visual-hero-strip__body">
              <div className="compare-card__line">{activePet.label}</div>
              <div className="compare-card__tip">{activePet.fact}</div>
            </div>
          </div>

          <div className="pet-grid">
            {PETS.map((pet) => (
              <button
                key={pet.id}
                type="button"
                className={`pet-tile ${activePet.id === pet.id ? 'pet-tile--active' : ''}`}
                onClick={() => {
                  setActivePet(pet);
                  onHaptic('light');
                  onSpeak(pet.label);
                }}
              >
                <PetSvg id={pet.id} size={52} />
                <span className="flag-tile__name">{pet.label}</span>
              </button>
            ))}
          </div>

          <button type="button" className="btn btn--primary btn--block" onClick={() => setStage(2)}>
            Next: Pet Match Quiz
          </button>
        </>
      )}

      {stage === 2 && (
        <>
          <div>
            <div className="game-stage__eyebrow">Unit 04 · Check</div>
            <h1 className="game-stage__title">Tap the “{PETS.find((p) => p.id === quizPet)?.label}”</h1>
            <p className="game-stage__instruction">
              Listen if you want a hint, then tap the matching animal.
            </p>
          </div>

          <div className="pet-grid" style={{ gridTemplateColumns: 'repeat(2, minmax(0, 1fr))' }}>
            {quizOptions.map((id) => {
              const cls = pickedPet
                ? id === quizPet
                  ? 'pet-tile pet-tile--ok'
                  : pickedPet === id
                  ? 'pet-tile pet-tile--wrong'
                  : 'pet-tile'
                : 'pet-tile';
              return (
                <button
                  key={id}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setPickedPet(id);
                    onHaptic(id === quizPet ? 'success' : 'light');
                    onSpeak(PETS.find((p) => p.id === id)?.label || id);
                  }}
                >
                  <PetSvg id={id} size={74} />
                </button>
              );
            })}
          </div>

          {pickedPet === quizPet && quizPet === 'parrot' && (
            <button
              type="button"
              className="btn btn--secondary btn--block"
              onClick={() => {
                setQuizPet('tortoise');
                setPickedPet(null);
              }}
            >
              Try another animal
            </button>
          )}

          {pickedPet === quizPet && (
            <div className="feedback-banner feedback-banner--ok">
              <IconCheck size={14} />
              <span>Matched perfectly!</span>
            </div>
          )}

          <button
            type="button"
            className="btn btn--primary btn--block"
            disabled={pickedPet !== quizPet}
            style={{ opacity: pickedPet === quizPet ? 1 : 0.45 }}
            onClick={onCompleteUnit}
          >
            Complete Unit 04
          </button>
        </>
      )}
    </section>
  );
};
