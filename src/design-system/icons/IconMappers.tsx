import React from 'react';
import type { ChapterId, GameMechanic } from '../../features/path/types';
import {
  IconActivity,
  IconBlocks,
  IconClock,
  IconCompass,
  IconFlow,
  IconHeadphones,
  IconHelpCircle,
  IconHome,
  IconLayers,
  IconMessage,
  IconMorph,
  IconSpark,
  IconWave,
} from './Icons';

export const ChapterIcon: React.FC<{ chapterId: ChapterId; size?: number }> = ({
  chapterId,
  size = 18,
}) => {
  switch (chapterId) {
    case 'foundations':
      return <IconWave size={size} />;
    case 'routines':
      return <IconClock size={size} />;
    case 'questions':
      return <IconHelpCircle size={size} />;
    case 'town':
      return <IconCompass size={size} />;
    case 'home':
      return <IconHome size={size} />;
    case 'hobbies':
      return <IconActivity size={size} />;
    case 'abilities':
      return <IconSpark size={size} />;
  }
};

export const MechanicIcon: React.FC<{ mechanic: GameMechanic; size?: number }> = ({
  mechanic,
  size = 13,
}) => {
  switch (mechanic) {
    case 'snap-blocks':
      return <IconBlocks size={size} />;
    case 'contraction-morph':
      return <IconMorph size={size} />;
    case 'sentence-flow':
      return <IconFlow size={size} />;
    case 'listen-order':
      return <IconHeadphones size={size} />;
    case 'visual-match':
      return <IconLayers size={size} />;
    case 'roleplay-chat':
      return <IconMessage size={size} />;
  }
};
