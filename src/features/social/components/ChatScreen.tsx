import React, { useMemo, useRef, useState } from 'react';
import { AvatarIcon } from '../../../design-system/icons/AvatarSet';
import {
  IconArrowLeft,
  IconSend,
  IconVolume,
} from '../../../design-system/icons/Icons';
import { UNIT_PHRASE_HELPERS } from '../data/starterPeers';
import type { LocalChatMessage, PeerProfile } from '../types';
import './social.css';

interface ChatScreenProps {
  peers: PeerProfile[];
  messages: LocalChatMessage[];
  unreadByPeer: Record<string, number>;
  activePeerId: string | null;
  unitPrompt: string;
  onSelectPeer: (peerId: string | null) => void;
  onSendMessage: (peerId: string, body: string) => void;
  onSpeak: (text: string) => void;
}

const formatTime = (ms: number) => {
  const d = new Date(ms);
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
};

export const ChatScreen: React.FC<ChatScreenProps> = ({
  peers,
  messages,
  unreadByPeer,
  activePeerId,
  unitPrompt,
  onSelectPeer,
  onSendMessage,
  onSpeak,
}) => {
  const [draft, setDraft] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  const friends = useMemo(() => peers.filter((p) => p.relation === 'friend'), [peers]);
  const activePeer = friends.find((p) => p.id === activePeerId) ?? null;

  const threadMessages = useMemo(() => {
    if (!activePeer) return [];
    return messages
      .filter((m) => m.peerId === activePeer.id)
      .sort((a, b) => a.createdAt - b.createdAt);
  }, [activePeer, messages]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!activePeer || !draft.trim()) return;
    onSendMessage(activePeer.id, draft.trim());
    setDraft('');
  };

  const insertHelper = (text: string) => {
    setDraft((prev) => (prev ? `${prev} ${text}` : text));
    inputRef.current?.focus();
  };

  if (activePeer) {
    return (
      <div className="chat-view">
        <div className="chat-head">
          <button
            type="button"
            className="icon-btn"
            onClick={() => onSelectPeer(null)}
            aria-label="Back to chats"
          >
            <IconArrowLeft size={18} />
          </button>
          <AvatarIcon id={activePeer.avatarId} size={36} />
          <div className="chat-head__meta">
            <div className="chat-head__name">{activePeer.displayName}</div>
            <div className="chat-head__sub">
              Unit {activePeer.unitCode} · Local practice mode ($0 reads)
            </div>
          </div>
        </div>

        {/* Pinned Unit Prompt Card */}
        <div className="chat-prompt-banner">
          <div className="chat-prompt-banner__text">
            <span className="chat-prompt-banner__kicker">Unit 01 Prompt</span>
            <span>“{unitPrompt}”</span>
          </div>
          <button
            type="button"
            className="btn btn--secondary btn--xs"
            onClick={() => insertHelper("Hi! My name's ")}
          >
            Use
          </button>
        </div>

        {/* Bubbles */}
        <div className="bubble-list">
          {threadMessages.length === 0 ? (
            <div className="empty-card">
              Start with a friendly greeting or tap a phrase helper below.
            </div>
          ) : (
            threadMessages.map((msg) => (
              <div
                key={msg.id}
                className={`bubble-row ${
                  msg.sender === 'me' ? 'bubble-row--me' : 'bubble-row--peer'
                }`}
              >
                <div
                  className={`bubble ${
                    msg.sender === 'me' ? 'bubble--me' : 'bubble--peer'
                  }`}
                >
                  {msg.body}
                </div>
                <div className="bubble-meta mono">
                  <span>{formatTime(msg.createdAt)}</span>
                  <button
                    type="button"
                    className="bubble-speak"
                    onClick={() => onSpeak(msg.body)}
                    aria-label="Hear message"
                  >
                    <IconVolume size={12} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Inline Phrase Helper Strip */}
        <div className="helper-strip no-scrollbar" aria-label="Phrase helpers">
          {UNIT_PHRASE_HELPERS.map((h) => (
            <button
              key={h.label}
              type="button"
              className="helper-pill"
              onClick={() => insertHelper(h.text)}
            >
              {h.label}
            </button>
          ))}
        </div>

        {/* Message Composer */}
        <form className="composer" onSubmit={handleSend}>
          <input
            ref={inputRef}
            type="text"
            placeholder="Write a message in English..."
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            maxLength={400}
          />
          <button
            type="submit"
            className="send-btn"
            disabled={!draft.trim()}
            aria-label="Send message"
          >
            <IconSend size={16} />
          </button>
        </form>
      </div>
    );
  }

  return (
    <div className="screen social-stack">
      <header className="screen-intro">
        <span className="screen-intro__kicker">Local-First Mailbox</span>
        <h1 className="screen-intro__title">Chats</h1>
        <p className="screen-intro__sub">
          Full message history stays on your phone (0 cloud reads when opening threads).
        </p>
      </header>

      {friends.length === 0 ? (
        <div className="empty-card">
          Accept a request or add a friend in the Friends tab to start chatting.
        </div>
      ) : (
        <div className="peer-list">
          {friends.map((peer) => {
            const peerMsgs = messages
              .filter((m) => m.peerId === peer.id)
              .sort((a, b) => b.createdAt - a.createdAt);
            const last = peerMsgs[0];
            const unread = unreadByPeer[peer.id] || 0;
            return (
              <button
                key={peer.id}
                type="button"
                className="thread-card"
                onClick={() => onSelectPeer(peer.id)}
              >
                <AvatarIcon id={peer.avatarId} size={44} />
                <div className="thread-card__body">
                  <div className="thread-card__top">
                    <span className="thread-card__name">{peer.displayName}</span>
                    <span className="thread-card__time mono">
                      {last ? formatTime(last.createdAt) : `U${peer.unitCode}`}
                    </span>
                  </div>
                  <p className="thread-card__preview">
                    {last ? last.body : `Tap to practice Unit ${peer.unitCode} together`}
                  </p>
                </div>
                {unread > 0 && <span className="unread-dot mono">{unread}</span>}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
};
