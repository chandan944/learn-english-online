-- =====================================================================
-- Learn English online — Cloudflare D1 (SQLite) Schema
-- Card-free tier: 5M row reads/day, 100k row writes/day, 5 GB storage.
-- Phone stores full chat history & lesson scores; D1 holds only compact
-- learner cards, friend graph, leaderboard XP, and delta messages.
-- =====================================================================

CREATE TABLE IF NOT EXISTS learners (
  id TEXT PRIMARY KEY,                 -- Firebase Auth UID
  handle TEXT UNIQUE NOT NULL,         -- e.g. @chandan
  display_name TEXT NOT NULL,
  avatar_id TEXT NOT NULL DEFAULT 'maya',
  level INTEGER NOT NULL DEFAULT 1,
  unit_code TEXT NOT NULL DEFAULT '01',
  daily_goal INTEGER NOT NULL DEFAULT 3,
  xp INTEGER NOT NULL DEFAULT 120,
  streak_days INTEGER NOT NULL DEFAULT 1,
  progress_mask TEXT NOT NULL DEFAULT '', -- Compact bitmask (< 200 bytes for 500+ units)
  version INTEGER NOT NULL DEFAULT 1,
  updated_at INTEGER NOT NULL          -- Unix epoch ms
);

CREATE INDEX IF NOT EXISTS idx_learners_handle ON learners(handle);
CREATE INDEX IF NOT EXISTS idx_learners_level ON learners(level);
CREATE INDEX IF NOT EXISTS idx_learners_xp ON learners(xp DESC);

CREATE TABLE IF NOT EXISTS friend_requests (
  id TEXT PRIMARY KEY,
  from_id TEXT NOT NULL,
  to_id TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending', -- pending | accepted | declined
  created_at INTEGER NOT NULL,
  UNIQUE(from_id, to_id)
);

CREATE INDEX IF NOT EXISTS idx_friend_requests_to ON friend_requests(to_id, status);
CREATE INDEX IF NOT EXISTS idx_friend_requests_from ON friend_requests(from_id, status);

CREATE TABLE IF NOT EXISTS friendships (
  user_a TEXT NOT NULL,
  user_b TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  PRIMARY KEY(user_a, user_b)
);

-- Delta mailbox: phones pull only created_at > lastSyncedAt and store forever locally
CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  thread_id TEXT NOT NULL,
  sender_id TEXT NOT NULL,
  recipient_id TEXT NOT NULL,
  body TEXT NOT NULL,
  unit_prompt_code TEXT,
  created_at INTEGER NOT NULL
);

CREATE INDEX IF NOT EXISTS idx_messages_thread_time ON messages(thread_id, created_at);
CREATE INDEX IF NOT EXISTS idx_messages_recipient_time ON messages(recipient_id, created_at);
