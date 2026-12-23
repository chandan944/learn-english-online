import type React from 'react';
import { BRAND } from '../core/config/brand';
import {
  IconBook,
  IconMessage,
  IconPuzzle,
  IconRoute,
  IconUsers,
} from '../design-system/icons/Icons';

export type AppTab = 'path' | 'games' | 'friends' | 'chat' | 'library';

export interface TabDefinition {
  id: AppTab;
  label: string;
  headerTitle: string;
  icon: React.FC<{ size?: number; strokeWidth?: number }>;
}

export const APP_TABS: TabDefinition[] = [
  { id: 'path', label: 'Path', headerTitle: BRAND.name, icon: IconRoute },
  { id: 'games', label: 'Games', headerTitle: 'Game Lab', icon: IconPuzzle },
  { id: 'friends', label: 'Friends', headerTitle: 'Friends', icon: IconUsers },
  { id: 'chat', label: 'Chat', headerTitle: 'Chat', icon: IconMessage },
  { id: 'library', label: 'Books', headerTitle: 'Library', icon: IconBook },
];
