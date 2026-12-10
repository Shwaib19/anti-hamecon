CREATE TABLE IF NOT EXISTS participants (
  id            INTEGER PRIMARY KEY AUTOINCREMENT,
  prenom_pseudo TEXT NOT NULL,
  club_fonction TEXT,
  score         INTEGER,
  total         INTEGER NOT NULL DEFAULT 9,
  created_at    TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  completed_at  TEXT
);

CREATE TABLE IF NOT EXISTS answers (
  id                     INTEGER PRIMARY KEY AUTOINCREMENT,
  participant_id         INTEGER NOT NULL REFERENCES participants(id) ON DELETE CASCADE,
  scenario_id            INTEGER NOT NULL,
  selected_option_index  INTEGER NOT NULL,
  is_correct             INTEGER NOT NULL,
  created_at             TEXT NOT NULL DEFAULT (strftime('%Y-%m-%dT%H:%M:%fZ','now')),
  UNIQUE (participant_id, scenario_id)
);

CREATE INDEX IF NOT EXISTS idx_answers_participant ON answers(participant_id);
