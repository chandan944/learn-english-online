import React, { useEffect, useState } from 'react';
import { ALL_AVATAR_IDS, AvatarIcon, type AvatarId } from '../../../design-system/icons/AvatarSet';
import { BottomSheet } from '../../../design-system/primitives/BottomSheet';
import type { MyProfile } from '../types';

interface ProfileEditSheetProps {
  open: boolean;
  profile: MyProfile;
  onClose: () => void;
  onSave: (patch: Pick<MyProfile, 'displayName' | 'handle' | 'avatarId' | 'dailyGoal' | 'bio'>) => void;
}

export const ProfileEditSheet: React.FC<ProfileEditSheetProps> = ({
  open,
  profile,
  onClose,
  onSave,
}) => {
  const [displayName, setDisplayName] = useState(profile.displayName);
  const [handle, setHandle] = useState(profile.handle);
  const [avatarId, setAvatarId] = useState<AvatarId>(profile.avatarId);
  const [dailyGoal, setDailyGoal] = useState(profile.dailyGoal);
  const [bio, setBio] = useState(profile.bio);

  useEffect(() => {
    if (open) {
      setDisplayName(profile.displayName);
      setHandle(profile.handle);
      setAvatarId(profile.avatarId);
      setDailyGoal(profile.dailyGoal);
      setBio(profile.bio);
    }
  }, [open, profile]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedHandle = handle.trim().startsWith('@')
      ? handle.trim().toLowerCase()
      : `@${handle.trim().toLowerCase().replace(/\s+/g, '_')}`;
    onSave({
      displayName: displayName.trim() || 'Learner',
      handle: cleanedHandle || '@learner',
      avatarId,
      dailyGoal,
      bio: bio.trim(),
    });
    onClose();
  };

  return (
    <BottomSheet
      open={open}
      onClose={onClose}
      titleId="edit-profile-title"
      headerLeft={
        <h2 id="edit-profile-title" className="sheet-title">
          Edit Profile
        </h2>
      }
    >
      <form className="form-stack" onSubmit={handleSubmit}>
        <div className="field">
          <label>Choose avatar (SVG, offline)</label>
          <div className="avatar-picker">
            {ALL_AVATAR_IDS.map((id) => (
              <button
                key={id}
                type="button"
                className={`avatar-option ${avatarId === id ? 'avatar-option--active' : ''}`}
                onClick={() => setAvatarId(id)}
                aria-label={`Select avatar ${id}`}
              >
                <AvatarIcon id={id} size={42} />
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="profile-name">Display name</label>
          <input
            id="profile-name"
            type="text"
            maxLength={32}
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label htmlFor="profile-handle">Username handle</label>
          <input
            id="profile-handle"
            type="text"
            maxLength={24}
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            required
          />
        </div>

        <div className="field">
          <label>Daily goal (units/day)</label>
          <div className="goal-row">
            {[1, 3, 5].map((g) => (
              <button
                key={g}
                type="button"
                className={`btn btn--xs ${dailyGoal === g ? 'btn--primary' : 'btn--secondary'}`}
                onClick={() => setDailyGoal(g)}
              >
                {g} {g === 1 ? 'unit' : 'units'}
              </button>
            ))}
          </div>
        </div>

        <div className="field">
          <label htmlFor="profile-bio">Short bio</label>
          <textarea
            id="profile-bio"
            rows={2}
            maxLength={100}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>

        <button type="submit" className="btn btn--primary btn--block">
          Save to phone
        </button>
      </form>
    </BottomSheet>
  );
};
