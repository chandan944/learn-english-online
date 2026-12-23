import React from 'react';
import { IconArrowRight, IconCheck } from '../../../design-system/icons/Icons';
import {
  ChatSchematic,
  FriendsSchematic,
  GameLabSchematic,
} from '../../../design-system/icons/Illustrations';

export type PreviewTab = 'games' | 'friends' | 'chat';

interface FeaturePreviewScreenProps {
  tab: PreviewTab;
  onGoToPath: () => void;
  onInspectUnitOne: () => void;
}

const PREVIEW_DATA: Record<
  PreviewTab,
  {
    kicker: string;
    title: string;
    sub: string;
    stackNote: string;
    bullets: string[];
    cta: string;
  }
> = {
  games: {
    kicker: 'Step 2 · Next Up',
    title: 'Visual Game Lab',
    sub: 'Interactive puzzle blocks, contraction morphs, listen-and-order portraits, and branching flowcharts running 100% client-side with free device voice.',
    stackNote: 'Offline-first · Zero backend cost',
    bullets: [
      'Snap-Lock Blocks with tactile haptic tap feedback',
      'Contraction Morph sliders ("I am" to "I\'m")',
      'Listen & Order audio cards using free device speech',
      'Pluggable game engine registry inside features/games/',
    ],
    cta: 'Inspect Unit 01',
  },
  friends: {
    kicker: 'Step 4 · Social Graph',
    title: 'Profiles & Friends',
    sub: 'Create your learner card, discover peers studying the same chapter, and send friend requests backed by Firebase Auth and Spring Boot validation.',
    stackNote: 'Firebase Auth + Spring Boot (Render)',
    bullets: [
      'Fast local cache so profile screen opens instantaneously',
      'Geometric SVG avatars with zero image hosting cost',
      'Spring Boot handles rate limits and friend graph rules',
      'Zero toxic leaderboards — calm shared chapter progress',
    ],
    cta: 'Back to Learning Path',
  },
  chat: {
    kicker: 'Step 5 · Conversation',
    title: 'Contextual Chat',
    sub: 'Real-time 1-on-1 conversations linked directly to unit prompt cards, so every lesson turns immediately into real English chat with friends.',
    stackNote: 'Firestore Spark Realtime + Prompt Cards',
    bullets: [
      'Instant messaging via Firebase Firestore Spark tier',
      'Built-in unit prompt cards kill awkward blank chats',
      'Optional grammar hint chips pulled from finished units',
      'Offline message queue with smooth reconnect sync',
    ],
    cta: 'Back to Learning Path',
  },
};

export const FeaturePreviewScreen: React.FC<FeaturePreviewScreenProps> = ({
  tab,
  onGoToPath,
  onInspectUnitOne,
}) => {
  const data = PREVIEW_DATA[tab];

  return (
    <div className="screen">
      <header className="screen-intro">
        <span className="screen-intro__kicker">{data.kicker}</span>
        <h1 className="screen-intro__title">{data.title}</h1>
        <p className="screen-intro__sub">{data.sub}</p>
      </header>

      <section className="app-card preview-block">
        <span className="status-chip status-chip--ready">{data.stackNote}</span>
        <div className="preview-block__visual">
          {tab === 'games' && <GameLabSchematic />}
          {tab === 'friends' && <FriendsSchematic />}
          {tab === 'chat' && <ChatSchematic />}
        </div>

        <ul className="check-list">
          {data.bullets.map((item) => (
            <li key={item}>
              <span className="check-badge"><IconCheck size={12} /></span>
              <span>{item}</span>
            </li>
          ))}
        </ul>

        <button
          type="button"
          className="btn btn--primary btn--block"
          onClick={tab === 'games' ? onInspectUnitOne : onGoToPath}
        >
          <span>{data.cta}</span>
          <IconArrowRight size={15} />
        </button>
      </section>
    </div>
  );
};
