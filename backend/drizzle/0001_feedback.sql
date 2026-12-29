CREATE TABLE feedback (id TEXT PRIMARY KEY NOT NULL, created_at TEXT NOT NULL, category TEXT NOT NULL, message TEXT NOT NULL);
CREATE INDEX feedback_created ON feedback(created_at);
