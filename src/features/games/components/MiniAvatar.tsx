import React from 'react';
import { AvatarIcon, type AvatarId } from '../../../design-system/icons/AvatarSet';

export const MiniAvatar: React.FC<{ id: AvatarId; size?: number }> = ({ id, size = 44 }) => (
  <AvatarIcon id={id} size={size} />
);
