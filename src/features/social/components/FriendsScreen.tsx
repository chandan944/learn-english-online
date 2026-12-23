import React, { useMemo, useState } from 'react';
import { AvatarIcon } from '../../../design-system/icons/AvatarSet';
import {
  IconCheck,
  IconClose,
  IconDownload,
  IconLogOut,
  IconMessage,
  IconPlus,
  IconSearch,
  IconShield,
} from '../../../design-system/icons/Icons';
import type { MyProfile, PeerProfile } from '../types';
import './social.css';

interface FriendsScreenProps {
  profile: MyProfile;
  peers: PeerProfile[];
  completedCount: number;
  onEditProfile: () => void;
  onOpenAuth: () => void;
  onSignOut: () => void;
  onExportBackup: () => void;
  onAcceptRequest: (peerId: string) => void;
  onDeclineRequest: (peerId: string) => void;
  onAddFriend: (peerId: string) => void;
  onOpenChat: (peerId: string) => void;
}

export const FriendsScreen: React.FC<FriendsScreenProps> = ({
  profile,
  peers,
  completedCount,
  onEditProfile,
  onOpenAuth,
  onSignOut,
  onExportBackup,
  onAcceptRequest,
  onDeclineRequest,
  onAddFriend,
  onOpenChat,
}) => {
  const [query, setQuery] = useState('');

  const friends = useMemo(() => peers.filter((p) => p.relation === 'friend'), [peers]);
  const incoming = useMemo(() => peers.filter((p) => p.relation === 'incoming'), [peers]);
  const discover = useMemo(() => {
    const q = query.trim().toLowerCase();
    return peers
      .filter((p) => p.relation === 'suggested' || p.relation === 'outgoing')
      .filter(
        (p) =>
          !q ||
          p.displayName.toLowerCase().includes(q) ||
          p.handle.toLowerCase().includes(q) ||
          p.focus.toLowerCase().includes(q)
      );
  }, [peers, query]);

  return (
    <div className="screen social-stack">
      {/* My Profile Card */}
      <section className="my-profile-card">
        <div className="my-profile-card__top">
          <AvatarIcon id={profile.avatarId} size={54} />
          <div className="my-profile-card__info">
            <h1 className="my-profile-card__name">{profile.displayName}</h1>
            <p className="my-profile-card__handle mono">{profile.handle}</p>
          </div>
          <button type="button" className="btn btn--secondary btn--xs" onClick={onEditProfile}>
            Edit
          </button>
        </div>

        <p className="my-profile-card__bio">{profile.bio}</p>

        <span className="sync-note">
          <IconShield size={13} />
          <span>
            {profile.isSignedIn
              ? `Signed in · ${profile.email || 'Firebase Auth'}`
              : 'Saved on phone · $0 offline mode'}
          </span>
        </span>

        <div className="my-profile-card__stats">
          <div className="mini-stat">
            <span className="mini-stat__v mono">{completedCount}</span>
            <span className="mini-stat__k">Units done</span>
          </div>
          <div className="mini-stat">
            <span className="mini-stat__v mono">{friends.length}</span>
            <span className="mini-stat__k">Friends</span>
          </div>
          <div className="mini-stat">
            <span className="mini-stat__v mono">{profile.dailyGoal}/d</span>
            <span className="mini-stat__k">Goal</span>
          </div>
        </div>

        <div className="my-profile-card__actions">
          {profile.isSignedIn ? (
            <button type="button" className="btn btn--secondary btn--xs" onClick={onSignOut}>
              <IconLogOut size={14} />
              <span>Sign out</span>
            </button>
          ) : (
            <button type="button" className="btn btn--primary btn--xs" onClick={onOpenAuth}>
              Sign in / Sync
            </button>
          )}
          <button type="button" className="btn btn--secondary btn--xs" onClick={onExportBackup}>
            <IconDownload size={14} />
            <span>Backup JSON</span>
          </button>
        </div>
      </section>

      {/* Incoming Friend Requests */}
      {incoming.length > 0 && (
        <section className="social-stack" style={{ gap: 8 }}>
          <div className="section-bar">
            <h2 className="section-bar__title">Requests ({incoming.length})</h2>
          </div>
          <div className="peer-list">
            {incoming.map((peer) => (
              <div key={peer.id} className="peer-card">
                <AvatarIcon id={peer.avatarId} size={42} />
                <div className="peer-card__body">
                  <div className="peer-card__name-row">
                    <span className="peer-card__name">{peer.displayName}</span>
                    <span className="peer-card__unit mono">U{peer.unitCode}</span>
                  </div>
                  <p className="peer-card__sub">{peer.focus}</p>
                </div>
                <div className="peer-actions">
                  <button
                    type="button"
                    className="btn btn--primary btn--xs"
                    onClick={() => onAcceptRequest(peer.id)}
                    aria-label={`Accept ${peer.displayName}`}
                  >
                    <IconCheck size={14} />
                  </button>
                  <button
                    type="button"
                    className="btn btn--secondary btn--xs"
                    onClick={() => onDeclineRequest(peer.id)}
                    aria-label={`Decline ${peer.displayName}`}
                  >
                    <IconClose size={14} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Friends List */}
      <section className="social-stack" style={{ gap: 8 }}>
        <div className="section-bar">
          <h2 className="section-bar__title">Friends ({friends.length})</h2>
          <span style={{ fontSize: 11, color: 'var(--ink-muted)' }}>Starter practice peers</span>
        </div>
        {friends.length === 0 ? (
          <div className="empty-card">Add a learner below to start chatting.</div>
        ) : (
          <div className="peer-list">
            {friends.map((peer) => (
              <div key={peer.id} className="peer-card">
                <AvatarIcon id={peer.avatarId} size={42} />
                <div className="peer-card__body">
                  <div className="peer-card__name-row">
                    <span className="peer-card__name">{peer.displayName}</span>
                    <span className="peer-card__unit mono">U{peer.unitCode}</span>
                  </div>
                  <p className="peer-card__sub">
                    {peer.handle} · {peer.focus}
                  </p>
                </div>
                <button
                  type="button"
                  className="btn btn--secondary btn--xs"
                  onClick={() => onOpenChat(peer.id)}
                >
                  <IconMessage size={14} />
                  <span>Chat</span>
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Discover Learners */}
      <section className="social-stack" style={{ gap: 8 }}>
        <div className="section-bar">
          <h2 className="section-bar__title">Find Learners</h2>
        </div>

        <div className="search-field">
          <IconSearch size={15} />
          <input
            type="search"
            placeholder="Search by name, handle, or topic"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </div>

        <div className="peer-list">
          {discover.map((peer) => (
            <div key={peer.id} className="peer-card">
              <AvatarIcon id={peer.avatarId} size={42} />
              <div className="peer-card__body">
                <div className="peer-card__name-row">
                  <span className="peer-card__name">{peer.displayName}</span>
                  <span className="peer-card__unit mono">U{peer.unitCode}</span>
                </div>
                <p className="peer-card__sub">{peer.focus}</p>
              </div>
              {peer.relation === 'outgoing' ? (
                <span className="status-chip">Requested</span>
              ) : (
                <button
                  type="button"
                  className="btn btn--primary btn--xs"
                  onClick={() => onAddFriend(peer.id)}
                >
                  <IconPlus size={13} />
                  <span>Add</span>
                </button>
              )}
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
