CREATE TABLE IF NOT EXISTS appointments (
  id           INTEGER PRIMARY KEY AUTOINCREMENT,
  agent_id     INTEGER NOT NULL REFERENCES agents(id),
  therapy_id   INTEGER NOT NULL REFERENCES therapies(id),
  scheduled_at TEXT    NOT NULL,
  status       TEXT    NOT NULL DEFAULT 'pending'
               CHECK(status IN ('pending', 'confirmed', 'cancelled', 'completed')),
  notes        TEXT,
  created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
);
